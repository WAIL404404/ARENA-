/**
 * CDIX CODE — backend
 * ---------------------------------------------------------------
 * Serves the front-end and provides:
 *   1. /config.js   — injects runtime config (model + API key) into the browser
 *                     so the front-end can fall back to direct NVIDIA calls when
 *                     the server proxy is unreachable (e.g. inside a sandboxed
 *                     preview whose egress firewall blocks NVIDIA hosts).
 *   2. /api/chat    — secure streaming server-side proxy to NVIDIA's OpenAI
 *                     compatible endpoint (recommended production path; the API
 *                     key never leaves the server).
 *
 * The .env key is intentionally gitignored; never commit it.
 */
require('dotenv').config();

const express = require('express');
const path = require('path');
const https = require('https');

const app = express();
const PORT = process.env.PORT || 3000;

const NVID_API_BASE = (process.env.NVIDIA_API_BASE || 'https://integrate.api.nvidia.com/v1').replace(/\/$/, '');
const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY || '';
const NVIDIA_MODEL = process.env.NVIDIA_MODEL || 'nemotron-3-nano-omni-30b-a3b-reasoning';

app.use(express.json({ limit: '12mb' }));
app.use(express.static(path.join(__dirname, 'public')));

/* Health check — safe, never leaks the key. */
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    name: 'CDIX CODE',
    model: NVIDIA_MODEL,
    apiBase: NVID_API_BASE,
    keyConfigured: Boolean(NVIDIA_API_KEY),
  });
});

/* Browser-facing runtime config. Exposes the key ONLY because the front-end needs
   it for the direct-browser fallback. If you disable that fallback, drop `apiKey`. */
app.get('/config.js', (_req, res) => {
  res.type('application/javascript');
  res.set('Cache-Control', 'no-store');
  res.send(
    `window.CDIX_CONFIG = ${JSON.stringify({
      apiBase: NVID_API_BASE,
      model: NVIDIA_MODEL,
      apiKey: NVIDIA_API_KEY,
      keyConfigured: Boolean(NVIDIA_API_KEY),
    })};\n`
  );
});

/* Secure server-side proxy to NVIDIA (SSE streaming). */
app.post('/api/chat', async (req, res) => {
  const { messages, model, stream } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ ok: false, error: 'bad_request', message: 'No messages provided.' });
  }
  if (!NVIDIA_API_KEY) {
    return res.status(400).json({ ok: false, error: 'no_key', message: 'Server has no NVIDIA_API_KEY configured.' });
  }

  const payload = JSON.stringify({
    model: model || NVIDIA_MODEL,
    messages,
    temperature: 0.6,
    top_p: 0.95,
    max_tokens: 65536,
    reasoning_budget: 16384,
    stream: stream !== false,
  });

  // Non-streaming path
  if (stream === false) {
    try {
      const upstream = await callNvidiaJson(payload);
      return res.json({ ok: true, ...upstream });
    } catch (err) {
      return res.status(502).json({ ok: false, error: err.code === 'network' ? 'network' : 'upstream', code: err.code || 'upstream', message: err.message });
    }
  }

  // Streaming path (SSE)
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  const write = (obj) => res.write(`data: ${JSON.stringify(obj)}\n\n`);

  const url = new URL(`${NVID_API_BASE}/chat/completions`);
  const upstreamReq = https.request(
    url,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${NVIDIA_API_KEY}`,
        'Content-Type': 'application/json',
        Accept: 'text/event-stream',
      },
    },
    (up) => {
      let buf = '';
      up.on('data', (chunk) => {
        buf += chunk.toString('utf8');
        const lines = buf.split('\n');
        buf = lines.pop() || '';
        for (const line of lines) {
          const t = line.trim();
          if (!t.startsWith('data:')) continue;
          const dataStr = t.slice(5).trim();
          if (dataStr === '[DONE]') continue;
          try {
            const j = JSON.parse(dataStr);
            const d = j.choices?.[0]?.delta || {};
            const reason = d.reasoning_content;
            const content = d.content;
            if (reason) write({ type: 'reasoning', text: reason });
            if (content) write({ type: 'content', text: content });
            if (j.choices?.[0]?.finish_reason) write({ type: 'done', finish: j.choices[0].finish_reason });
          } catch { /* ignore partial/invalid frames */ }
        }
      });
      up.on('end', () => {
        write({ type: 'end' });
        res.end();
      });
      up.on('error', (e) => {
        write({ type: 'error', message: `stream error: ${e.message}` });
        res.end();
      });
    }
  );
  upstreamReq.on('error', (e) => {
    write({ type: 'error', message: `could not reach NVIDIA API (${url.hostname}): ${e.message}` });
    res.end();
  });
  upstreamReq.setTimeout(180000, () => {
    upstreamReq.destroy(new Error('NVIDIA API timed out after 180s.'));
  });
  upstreamReq.write(payload);
  upstreamReq.end();
});

function callNvidiaJson(body) {
  return new Promise((resolve, reject) => {
    const url = new URL(`${NVID_API_BASE}/chat/completions`);
    const req = https.request(
      url,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${NVIDIA_API_KEY}`,
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (c) => (raw += c));
        res.on('end', () => {
          if (res.statusCode >= 200 && res.statusCode < 300) {
            try { resolve(JSON.parse(raw)); } catch { reject(new Error('NVIDIA returned non-JSON data.')); }
          } else {
            let msg = raw;
            try { const j = JSON.parse(raw); msg = j?.error?.message || j?.message || msg; } catch {}
            const err = new Error(`NVIDIA API ${res.statusCode}: ${String(msg).slice(0, 500)}`);
            err.code = `http_${res.statusCode}`;
            reject(err);
          }
        });
      }
    );
    req.on('error', (err) => {
      const e = new Error(`Could not reach NVIDIA API (${url.hostname}): ${err.message}`);
      e.code = 'network';
      reject(e);
    });
    req.setTimeout(120000, () => req.destroy(new Error('NVIDIA API timed out after 120s.')));
    req.write(body);
    req.end();
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`CDIX CODE running at http://0.0.0.0:${PORT}`);
  console.log(`  model      : ${NVIDIA_MODEL}`);
  console.log(`  key set    : ${Boolean(NVIDIA_API_KEY)}`);
  console.log(`  api base   : ${NVID_API_BASE}`);
});
