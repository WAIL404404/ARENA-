/* =========================================================
   CDIX CODE — front-end logic
   Talks to NVIDIA (via server proxy, or directly from the
   browser as a fallback) to generate HTML/CSS/JS, then shows
   the result in a live sandboxed preview.
   ========================================================= */
(function () {
  'use strict';

  const CONFIG = window.CDIX_CONFIG || {};

  const DEFAULT_MODEL = 'nemotron-3-nano-omni-30b-a3b-reasoning';
  const DEFAULT_BASE = 'https://integrate.api.nvidia.com/v1';

  const SYSTEM_PROMPT =
    'You are CDIX CODE, an expert front-end developer agent. ' +
    'The user will describe a web page, app, or UI. Your job is to produce a complete, polished, self-contained result.\n\n' +
    'RESPONSE FORMAT (strict): respond with EXACTLY three fenced code blocks, in this order:\n' +
    '1. A block tagged ```html containing a complete standalone HTML document (it must include <!DOCTYPE html>, <html lang="en">, <head>, and <body>).\n' +
    '2. A block tagged ```css containing ALL styles (do NOT use inline <style> in the HTML).\n' +
    '3. A block tagged ```js containing ALL script logic (do NOT use inline <script> in the HTML).\n' +
    'Keep each block focused; no extra prose/commentary outside the blocks except possibly one short line before them.\n\n' +
    'DESIGN GUIDELINES: modern, responsive, and visually striking. Use good typography, spacing, color hierarchy, hover states, and CSS layout (flexbox/grid). ' +
    'Prefer system font stacks but you may import a Google Font via the HTML <link>. ' +
    'Make it genuinely usable: clickable buttons, functional controls, and meaningful content. ' +
    'The code must run in a browser without any build step.';

  /* ---------------- state ---------------- */
  const state = {
    activeLang: 'html',
    html: '',
    css: '',
    js: '',
    session: [],           // [{role:'user'|'assistant', content}]
    buildCount: 0,
    busy: false,
  };

  let settings = loadSettings();

  /* ---------------- dom refs ---------------- */
  const $ = (sel) => document.querySelector(sel);
  const chatLog = $('#chatLog');
  const promptInput = $('#promptInput');
  const sendBtn = $('#sendBtn');
  const demoBtn = $('#demoBtn');
  const clearBtn = $('#clearBtn');
  const hint = $('#hint');
  const modelPill = $('#modelPill');
  const connPill = $('#connPill');
  const connText = $('#connText');
  const settingsBtn = $('#settingsBtn');
  const modalBackdrop = $('#modalBackdrop');
  const setKey = $('#setKey');
  const setModel = $('#setModel');
  const setBase = $('#setBase');
  const setUseProxy = $('#setUseProxy');
  const statusText = $('#statusText');
  const statusRight = $('#statusRight');
  const previewFrame = $('#previewFrame');
  const previewEmpty = $('#previewEmpty');
  const previewWrap = $('#previewWrap');
  const refreshBtn = $('#refreshBtn');
  const openTabBtn = $('#openTabBtn');
  const copyBtn = $('#copyBtn');
  const runBtn = $('#runBtn');

  const editors = {
    html: $('#editor-html'),
    css: $('#editor-css'),
    js: $('#editor-js'),
  };

  /* ---------------- settings ---------------- */
  function loadSettings() {
    try {
      return JSON.parse(localStorage.getItem('cdix_settings') || '{}');
    } catch {
      return {};
    }
  }
  function saveSettings(s) {
    settings = s;
    localStorage.setItem('cdix_settings', JSON.stringify(s));
  }
  function effectiveConfig() {
    return {
      apiBase: (settings.apiBase || CONFIG.apiBase || DEFAULT_BASE).replace(/\/$/, ''),
      model: settings.model || CONFIG.model || DEFAULT_MODEL,
      apiKey: settings.apiKey || CONFIG.apiKey || '',
      useProxy: settings.useProxy === undefined ? CONFIG.keyConfigured !== false : settings.useProxy,
    };
  }

  /* ---------------- status / connection ---------------- */
  function setStatus(text, extra) {
    statusText.textContent = text;
    setStatusRight(extra || '');
  }
  function setStatusRight(extra) {
    statusRight.innerHTML = extra || '';
  }
  function setConnect(stateName, text) {
    connPill.className = 'pill ' + stateName;
    connText.textContent = text;
  }
  function setModelLabel() {
    modelPill.textContent = effectiveConfig().model;
    modelPill.title = 'Model';
  }

  async function checkHealth() {
    try {
      const r = await fetch('/api/health', { cache: 'no-store' });
      if (!r.ok) throw new Error();
      const j = await r.json();
      setModelLabel();
      if (j.keyConfigured) {
        setConnect('ok', 'server · key ready');
      } else {
        setConnect('warn', 'server · set a key');
      }
      return j;
    } catch {
      setConnect('warn', 'browser mode');
      setModelLabel();
      return { ok: false };
    }
  }

  /* ---------------- chat ui ---------------- */
  function addMsg(role, text, opts) {
    const wrap = document.createElement('div');
    wrap.className = 'msg msg-' + role;
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.textContent = text;
    const meta = document.createElement('div');
    meta.className = 'msg-meta';
    meta.textContent = (opts && opts.meta) || '';
    wrap.appendChild(bubble);
    if (meta.textContent) wrap.appendChild(meta);
    chatLog.appendChild(wrap);
    chatLog.scrollTop = chatLog.scrollHeight;
    return wrap;
  }

  function addAssistantMessage() {
    const wrap = document.createElement('div');
    wrap.className = 'msg msg-assistant';
    const think = document.createElement('div');
    think.className = 'thinking';
    think.innerHTML = '<span class="think-label">reasoning</span><span class="think-body"></span>';
    think.hidden = true;
    const bubble = document.createElement('div');
    bubble.className = 'bubble';
    bubble.innerHTML = '<span class="typing"><span></span><span></span><span></span></span>';
    wrap.appendChild(think);
    wrap.appendChild(bubble);
    chatLog.appendChild(wrap);
    chatLog.scrollTop = chatLog.scrollHeight;
    return {
      setThinking(t) {
        if (t) {
          think.hidden = false;
          think.querySelector('.think-body').textContent = t;
        } else {
          think.hidden = true;
        }
        chatLog.scrollTop = chatLog.scrollHeight;
      },
      setContent(t) {
        if (t) {
          bubble.textContent = t;
        }
        chatLog.scrollTop = chatLog.scrollHeight;
      },
      finish(metaText) {
        bubble.querySelector('.typing')?.remove();
        if (!bubble.textContent.trim()) bubble.textContent = '(no output)';
        const meta = document.createElement('div');
        meta.className = 'msg-meta';
        meta.textContent = metaText || '';
        wrap.appendChild(meta);
        chatLog.scrollTop = chatLog.scrollHeight;
      },
      fail(msg) {
        bubble.querySelector('.typing')?.remove();
        bubble.classList.add('error');
        bubble.textContent = '⚠ ' + msg;
        chatLog.scrollTop = chatLog.scrollHeight;
      },
    };
  }

  /* ---------------- SSE helpers ---------------- */
  async function consumeSSE(response, onFrame) {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buf = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += decoder.decode(value, { stream: true });
      let idx;
      while ((idx = buf.indexOf('\n\n')) !== -1) {
        const frame = buf.slice(0, idx);
        buf = buf.slice(idx + 2);
        for (const line of frame.split('\n')) {
          const t = line.trim();
          if (!t.startsWith('data:')) continue;
          const payload = t.slice(5).trim();
          if (payload === '[DONE]') { onFrame('[DONE]'); continue; }
          try { onFrame(JSON.parse(payload)); } catch { /* ignore */ }
        }
      }
    }
  }

  async function streamProxy(messages, cfg, cb, signal) {
    const resp = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, model: cfg.model, stream: true }),
      signal,
    });
    if (!resp.ok) {
      let m = resp.statusText;
      try { const j = await resp.json(); m = j.message || m; } catch {}
      throw new Error('proxy ' + resp.status + ': ' + m);
    }
    await consumeSSE(resp, (frame) => {
      if (frame === '[DONE]') return;
      if (frame.type === 'reasoning') cb.onReasoning(frame.text);
      else if (frame.type === 'content') cb.onContent(frame.text);
      else if (frame.type === 'done') cb.onDone && cb.onDone();
      else if (frame.type === 'end') cb.onDone && cb.onDone();
      else if (frame.type === 'error') throw new Error(frame.message);
    });
  }

  async function streamDirect(messages, cfg, cb, signal) {
    if (!cfg.apiKey) throw new Error('No NVIDIA API key is available in the browser.');
    const resp = await fetch(cfg.apiBase + '/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + cfg.apiKey,
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
      },
      body: JSON.stringify({
        model: cfg.model,
        messages,
        temperature: 0.6,
        top_p: 0.95,
        max_tokens: 65536,
        reasoning_budget: 16384,
        stream: true,
      }),
      signal,
    });
    if (!resp.ok) {
      let m = 'HTTP ' + resp.status;
      try { const j = await resp.json(); m = j?.error?.message || j?.message || m; } catch {}
      throw new Error(m);
    }
    await consumeSSE(resp, (frame) => {
      const d = (frame && frame.choices && frame.choices[0] && frame.choices[0].delta) || {};
      if (d.reasoning_content) cb.onReasoning(d.reasoning_content);
      if (d.content) cb.onContent(d.content);
      const fin = frame && frame.choices && frame.choices[0] && frame.choices[0].finish_reason;
      if (fin && cb.onDone) cb.onDone();
    });
  }

  /* Translate a raw error into something actionable for the user. */
  function friendlyError(err) {
    const raw = (err && err.message) || String(err);
    const msg = raw.toLowerCase();
    if (err && (err.name === 'AbortError' || /timeout|timed?\s*out|aborted/i.test(msg))) {
      return 'The request timed out after 2 minutes. Try a simpler prompt, or run CDIX CODE locally (npm start).';
    }
    if (/failed to fetch|networkerror|load failed|fetch.*failed|typeerror|could not reach|socket/i.test(msg)) {
      return 'NVIDIA could not be reached. In this live preview the server is firewalled from NVIDIA, and the browser fallback only works if NVIDIA allows browser calls. Run `npm start` on your own machine — the server proxy works reliably there.';
    }
    if (/cors/i.test(msg)) {
      return 'NVIDIA blocked the browser call (CORS). Run `npm start` locally so the server proxy handles the request instead.';
    }
    if (/401|403|unauthorized|authorization failed|invalid.?api.?key|not enough privileges/i.test(msg)) {
      return 'NVIDIA rejected the API key. Open Settings (⚙) and check the API key / that your NIM model has public API access.';
    }
    if (/404|not found|model/i.test(msg)) {
      return 'The model ID was not found. Try `nvidia/nemotron-3-nano-omni-30b-a3b-reasoning` in Settings (⚙).';
    }
    return raw;
  }

  /* ---------------- build orchestration ---------------- */
  async function runBuild(messages, cfg, cb) {
    let sawContent = false;
    const wrapContent = (t) => { if (t) sawContent = true; cb.onContent(t); };

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error('The request timed out after 2 minutes.')), 120000);
    try {
      if (cfg.useProxy) {
        try {
          await streamProxy(messages, cfg, {
            onReasoning: cb.onReasoning,
            onContent: wrapContent,
            onDone: cb.onDone,
          }, controller.signal);
          return 'proxy';
        } catch (e) {
          if (sawContent) throw e;           // partial proxy output -> surface the error
          console.warn('[CDIX] proxy failed, using direct browser call:', e.message);
          setStatus('Proxy unreachable — calling NVIDIA from the browser. Be sure this browser can reach NVIDIA (CORS).');
        }
      }
      await streamDirect(messages, cfg, {
        onReasoning: cb.onReasoning,
        onContent: wrapContent,
        onDone: cb.onDone,
      }, controller.signal);
      return 'direct';
    } finally {
      clearTimeout(timer);
    }
  }

  function buildMessages(prompt) {
    // Keep a bounded, useful history so iterations can reference prior work.
    const history = state.session.slice(-6);
    const msgs = [{ role: 'system', content: SYSTEM_PROMPT }];
    for (const m of history) {
      msgs.push(m.content ? { role: m.role, content: m.content } : { role: 'user', content: '' });
    }
    msgs.push({ role: 'user', content: prompt });
    return msgs;
  }

  async function sendBuild(promptText) {
    if (state.busy) return;
    const prompt = (promptText !== undefined ? promptText : promptInput.value).trim();
    if (!prompt) return;

    state.busy = true;
    sendBtn.disabled = true;
    sendBtn.classList.add('disabled');
    hint.textContent = 'Building…';

    addMsg('user', prompt);
    promptInput.value = '';
    const ui = addAssistantMessage();

    const cfg = effectiveConfig();
    if (!cfg.apiKey) {
      ui.fail('No API key configured. Open Settings (⚙) to add your NVIDIA Build API key.');
      finishBuild();
      return;
    }

    let reasoning = '';
    let content = '';
    state.buildCount += 1;

    const setThinking = (t) => {
      reasoning = t;
      ui.setThinking(reasoning);
      setStatus('Reasoning…', '<span class="spinner">&#8635;</span>');
    };
    const setContent = (t) => {
      content += t;
      ui.setContent(content);
      const code = extractCode(content);
      if (code) {
        setEditors(code);
        debouncedRender();
      }
      setStatus('Generating code…', '<span class="spinner">&#8635;</span>');
    };

    let mode = null;
    try {
      mode = await runBuild(buildMessages(prompt), cfg, {
        onReasoning: setThinking,
        onContent: setContent,
        onDone: () => {},
      });

      const finalCode = extractCode(content);
      if (finalCode) {
        setEditors(finalCode);
        renderPreview();
        setStatus(`Done (${mode === 'direct' ? 'browser' : 'server'} mode).`, '');
        ui.finish('via ' + (mode === 'direct' ? 'browser' : 'server proxy'));
        state.session.push({ role: 'assistant', content: content });
        state.session.push({ role: 'user', content: prompt });
        showFiles(codeFileList(finalCode));
      } else {
        if (!content.trim() && reasoning.trim()) {
          // Model only produced reasoning text. Echo it so the user sees something.
          content = '(model reasoning only — no code blocks returned)\n\n' + reasoning;
          ui.setContent(content);
        }
        ui.finish();
        setStatus('The model replied but no HTML/CSS/JS blocks were recognized.', '');
        state.session.push({ role: 'user', content: prompt });
        showFiles([]);
      }
    } catch (err) {
      console.error('[CDIX] build error:', err);
      ui.fail(friendlyError(err));
      setStatus('Build failed.', '');
      showFiles([]);
      state.session.push({ role: 'user', content: prompt });
    } finally {
      finishBuild();
    }
  }

  function finishBuild() {
    state.busy = false;
    resetInputUI();
  }

  function resetInputUI() {
    sendBtn.disabled = false;
    sendBtn.classList.remove('disabled');
    hint.textContent = 'Tip: press Enter to build, Shift+Enter for a new line.';
  }

  /* ---------------- code extraction ---------------- */
  function extractCode(fullText) {
    if (!fullText || !fullText.trim()) return null;
    const t = fullText.trim();

    // 1) Try structured JSON if the whole thing parses as JSON.
    try {
      const j = JSON.parse(t);
      if (j && (j.html || j.css || j.js)) {
        return { html: j.html || '', css: j.css || '', js: j.js || '' };
      }
    } catch {}

    // 2) Collect fenced code blocks.
    const blocks = [];
    const re = /```([\w-]*)\n([\s\S]*?)```/g;
    let m;
    while ((m = re.exec(t))) {
      blocks.push({ lang: (m[1] || '').trim().toLowerCase(), code: m[2] });
    }

    const picked = { html: '', css: '', js: '' };
    for (const b of blocks) {
      if (b.lang === 'html' || b.lang === 'xml') { if (!picked.html) picked.html = b.code; }
      else if (b.lang === 'css' || b.lang === 'scss' || b.lang === 'less') { if (!picked.css) picked.css = b.code; }
      else if (b.lang === 'javascript' || b.lang === 'js' || b.lang === 'jsx' || b.lang === 'json') { if (!picked.js) picked.js = b.code; }
      else if (b.lang === '') { // unlabeled: guess by heuristic
        const c = b.code.trim();
        if (!picked.html) {
          const startsWithTag = /^(<[a-z!]+\b|<!doctype|<html|\s*<[^>]*>\s*)/i.test(c) && /<[a-z][^>]*>/.test(c);
          if (/<!doctype|<html/i.test(c) || startsWithTag) picked.html = b.code;
        }
        if (!picked.css && /(^|\n)\s*[@#.a-zA-Z][^{}]*\{/.test(c)) picked.css = b.code;
        if (!picked.js && /\b(console\.|document\.|window\.|=>|const |let |var |function |import |export |\$\()/m.test(c)) picked.js = b.code;
      }
    }

    // 3) If the html body embeds <style>/<script>, split them out when missing.
    let html = picked.html;
    let css = picked.css;
    let js = picked.js;

    const styleMatch = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i);
    if (!css && styleMatch) css = styleMatch[1];
    const scriptMatch = html.match(/<script[^>]*>([\s\S]*?)<\/script>/i);
    if (!js && scriptMatch) js = scriptMatch[1];

    // 4) If we still have nothing, fall back to whole text.
    if (!html && !css && !js) return null;

    html = stripOuterFences(html);
    css = stripOuterFences(css);
    js = stripOuterFences(js);
    return { html, css, js };
  }

  function stripOuterFences(s) {
    return (s || '').trim().replace(/^```[\w-]*\n?/, '').replace(/\n?```$/, '').trim();
  }

  function codeFileList(code) {
    const files = [];
    if (code.html) files.push('index.html');
    if (code.css) files.push('style.css');
    if (code.js) files.push('app.js');
    return files;
  }

  /* ---------------- editors / tabs ---------------- */
  function setEditors(code) {
    const changed = state.html !== code.html || state.css !== code.css || state.js !== code.js;
    state.html = code.html || '';
    state.css = code.css || '';
    state.js = code.js || '';
    editors.html.value = state.html;
    editors.css.value = state.css;
    editors.js.value = state.js;
    if (changed) {
      highlightErrLines();
    }
  }

  function switchLang(lang) {
    state.activeLang = lang;
    document.querySelectorAll('#codeTabs .tab').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    Object.entries(editors).forEach(([l, el]) => el.classList.toggle('active', l === lang));
  }

  document.querySelectorAll('#codeTabs .tab').forEach((b) => {
    b.addEventListener('click', () => switchLang(b.dataset.lang));
  });
  Object.values(editors).forEach((el) => {
    el.addEventListener('input', () => {
      const lang = Object.keys(editors).find((k) => editors[k] === el);
      if (lang) state[lang] = el.value;
    });
  });

  /* ---------------- preview ---------------- */
  function assembleDoc() {
    const html = state.html || '';
    const css = state.css || '';
    const js = state.js || '';

    // Remove inline <style>/<script> bodies from the HTML so our extracted
    // css/js do not duplicate them. Keep external <script src=…> tags.
    const stripInline = (docStr) =>
      docStr
        .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
        .replace(/<script(?![^>]*\bsrc\s*=)[^>]*>[\s\S]*?<\/script>/gi, '');

    const isFullDoc = /<!doctype|<html/i.test(html);
    if (isFullDoc) {
      let doc = stripInline(html);
      const hadHead = /<\/head>/i.test(doc);
      const hadBody = /<\/body>/i.test(doc);
      if (css) {
        if (hadHead) doc = doc.replace(/<\/head>/i, () => `<style>\n${css}\n</style>\n</head>`);
        else doc = `<style>\n${css}\n</style>\n` + doc;
      }
      if (js) {
        if (hadBody) doc = doc.replace(/<\/body>/i, () => `<script>\n${js}\n</script>\n</body>`);
        else doc += `<script>\n${js}\n</script>`;
      }
      return doc;
    }
    // Fragment -> wrap in a full document.
    const headCss = css ? `<style>\n${css}\n</style>\n` : '';
    const bodyJs = js ? `<script>\n${js}\n</script>\n` : '';
    return `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8" />\n<meta name="viewport" content="width=device-width, initial-scale=1.0" />\n${headCss}</head>\n<body>\n${html}\n${bodyJs}</body>\n</html>`;
  }

  function renderPreview() {
    const doc = assembleDoc();
    previewFrame.srcdoc = doc;
    previewEmpty.style.display = 'none';
    previewFrame.style.display = 'block';
  }

  function refreshPreview() {
    renderPreview();
    setStatus('Preview refreshed.', '');
  }

  let renderTimer = null;
  function debouncedRender() {
    clearTimeout(renderTimer);
    renderTimer = setTimeout(renderPreview, 400);
  }

  /* device widths */
  document.querySelectorAll('#devices .dev').forEach((b) => {
    b.addEventListener('click', () => {
      document.querySelectorAll('#devices .dev').forEach((x) => x.classList.remove('active'));
      b.classList.add('active');
      const w = b.dataset.w;
      if (w === 'desktop') { previewFrame.style.maxWidth = '100%'; }
      else if (w === 'tablet') { previewFrame.style.maxWidth = '768px'; }
      else { previewFrame.style.maxWidth = '390px'; }
      setStatus('Preview width: ' + w + '.', '');
    });
  });

  /* open in new tab */
  openTabBtn.addEventListener('click', () => {
    const blob = new Blob([assembleDoc()], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  });

  /* copy active lang */
  copyBtn.addEventListener('click', () => {
    const val = editors[state.activeLang].value;
    if (!val) return setStatus('Nothing to copy in the active tab.', '');
    navigator.clipboard.writeText(val).then(
      () => setStatus('Copied ' + state.activeLang.toUpperCase() + '.', ''),
      () => setStatus('Copy failed.', '')
    );
  });

  runBtn.addEventListener('click', renderPreview);
  refreshBtn.addEventListener('click', refreshPreview);

  /* ---------------- files list side note ---------------- */
  function showFiles(files) {
    setStatusRight('files: ' + (files.length ? files.join(' · ') : 'none') + ' &nbsp;build #' + state.buildCount);
  }

  /* ---------------- demo ---------------- */
  const DEMO = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CDIX CODE • Demo</title>
</head>
<body>
  <div class="hero">
    <nav class="nav">
      <span class="logo">&lt;/&gt; CDIX CODE</span>
      <div class="nav-links"><a href="#">Docs</a><a href="#">Gallery</a><button class="cta">Get started</button></div>
    </nav>
    <main>
      <p class="eyebrow">AI-native web builder</p>
      <h1>Describe it.<br />Watch it <em>become</em> a page.</h1>
      <p class="sub">CDIX CODE turns a sentence into real HTML, CSS and JS — rendered live, right here.</p>
      <div class="fields">
        <button id="hello" class="cta">Say hello</button>
        <button id="spin" class="ghost">Spin a badge</button>
      </div>
    </main>
    <footer><span>Built by CDIX CODE</span></footer>
  </div>
</body>
</html>`;

  const DEMO_CSS = `* { box-sizing: border-box; }
body { margin: 0; font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; color: #eaf6ef; background: #04120c; }
.hero { min-height: 100vh; display: flex; flex-direction: column; background: radial-gradient(900px 500px at 50% -10%, #0b3023, #04120c 70%); }
.nav { display: flex; justify-content: space-between; align-items: center; padding: 22px 40px; font-weight: 700; }
.nav-links { display: flex; gap: 22px; align-items: center; }
.nav-links a { color: #9fd8ba; text-decoration: none; font-size: 14px; }
main { flex: 1; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; padding: 0 24px; }
.eyebrow { letter-spacing: 3px; text-transform: uppercase; color: #35c976; font-size: 12px; font-weight: 600; }
h1 { font-size: clamp(34px, 6vw, 64px); line-height: 1.05; margin: 10px 0 18px; }
h1 em { color: #35c976; font-style: normal; }
.sub { color: #a3c9b5; max-width: 520px; font-size: 17px; line-height: 1.6; }
.fields { display: flex; gap: 14px; margin-top: 26px; }
.cta, .ghost { border: none; font-weight: 700; padding: 13px 24px; border-radius: 12px; cursor: pointer; font-size: 15px; }
.cta { background: linear-gradient(180deg,#35c976,#1a5c3e); color: #052016; }
.ghost { background: transparent; color: #9fd8ba; border: 1px solid #1f4d38; }
footer { text-align: center; padding: 14px; color: #41604f; font-size: 12px; }
.badge { display: inline-block; margin-top: 20px; padding: 8px 16px; border-radius: 999px; background: rgba(53,201,118,.14); color: #35c976; border: 1px solid #1a5c3e; font-weight: 600; animation: pulse 1.6s infinite; }
@keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(53,201,118,.3); } 50% { box-shadow: 0 0 0 12px rgba(53,201,118,0); } }`;

  const DEMO_JS = `const log = document.querySelector('main');
function badge(text) {
  let b = document.querySelector('.badge');
  if (b) b.remove();
  b = document.createElement('div');
  b.className = 'badge';
  b.textContent = text;
  log.appendChild(b);
}
document.getElementById('hello').addEventListener('click', () => badge('Hello from JS 👋'));
document.getElementById('spin').addEventListener('click', () => badge('Spinning…'));
`;

  function loadDemo() {
    const code = splitDemo();
    setEditors(code);
    renderPreview();
    setStatus('Demo loaded.', '');
    switchLang('html');
    addMsg('user', '(demo) Show me a sample landing page.');
  }
  function splitDemo() {
    // Our DEMO constants have "HTML/CSS/JS" header lines; build from them directly.
    return { html: DEMO, css: DEMO_CSS, js: DEMO_JS };
  }
  demoBtn.addEventListener('click', loadDemo);

  /* ---------------- clear ---------------- */
  clearBtn.addEventListener('click', () => {
    chatLog.innerHTML = '';
    state.session = [];
    state.buildCount = 0;
    setStatus('Conversation cleared.', '');
  });

  /* ---------------- chat input ---------------- */
  sendBtn.addEventListener('click', () => sendBuild());
  promptInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendBuild();
    }
  });

  /* ---------------- settings modal ---------------- */
  function openSettings() {
    const cfg = effectiveConfig();
    setKey.value = cfg.apiKey;
    setModel.value = cfg.model;
    setBase.value = cfg.apiBase;
    setUseProxy.checked = cfg.useProxy;
    modalBackdrop.hidden = false;
  }
  function closeSettings() { modalBackdrop.hidden = true; }
  function saveSettingsModal() {
    saveSettings({
      apiKey: setKey.value.trim(),
      model: setModel.value.trim() || DEFAULT_MODEL,
      apiBase: setBase.value.trim() || DEFAULT_BASE,
      useProxy: setUseProxy.checked,
    });
    setModelLabel();
    closeSettings();
    setStatus('Settings saved.', '');
    checkHealth();
  }
  settingsBtn.addEventListener('click', openSettings);
  $('#closeSettingsBtn').addEventListener('click', closeSettings);
  $('#cancelSettingsBtn').addEventListener('click', closeSettings);
  $('#saveSettingsBtn').addEventListener('click', saveSettingsModal);
  modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeSettings(); });

  /* Test the API directly from the browser (uses current settings values). */
  const testApiBtn = $('#testApiBtn');
  const testApiResult = $('#testApiResult');
  testApiBtn.addEventListener('click', async () => {
    const base = (setBase.value.trim() || DEFAULT_BASE).replace(/\/$/, '');
    const model = setModel.value.trim() || DEFAULT_MODEL;
    const key = setKey.value.trim();
    testApiBtn.disabled = true;
    testApiResult.className = 'test-result';
    testApiResult.textContent = 'testing…';
    const start = Date.now();
    try {
      if (!key) throw new Error('No API key entered.');
      const resp = await fetch(base + '/chat/completions', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages: [{ role: 'user', content: 'Say PONG' }], max_tokens: 16, stream: false }),
      });
      if (!resp.ok) {
        let m = 'HTTP ' + resp.status;
        try { const j = await resp.json(); m = j?.error?.message || j?.message || m; } catch {}
        throw new Error(m);
      }
      const j = await resp.json();
      const reply = j?.choices?.[0]?.message?.content || '(empty)';
      testApiResult.className = 'test-result ok';
      testApiResult.textContent = `OK · ${Date.now() - start}ms · "${String(reply).slice(0, 40)}"`;
    } catch (err) {
      testApiResult.className = 'test-result bad';
      testApiResult.textContent = 'failed: ' + String(err.message).slice(0, 80);
    } finally {
      testApiBtn.disabled = false;
    }
  });

  /* ---------------- minimal fallback syntax highlight (line numbers via gutter chips) ---------------- */
  function highlightErrLines() { /* reserved; simple monochrome editor is fine */ }

  /* ---------------- init ---------------- */
  function init() {
    setModelLabel();
    checkHealth();
    // Seed with the demo so the preview area isn't empty on first load.
    loadDemo();
    setStatus('Ready. Describe a page to build it.', '');
  }
  init();
})();
