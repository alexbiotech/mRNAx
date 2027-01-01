import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import assert from "node:assert/strict";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const CHROME = process.env.CHROME_PATH || "/usr/bin/google-chrome";

function contentType(filePath) {
  return {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
  }[extname(filePath)] || "application/octet-stream";
}

async function withStaticServer(run) {
  const server = createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://127.0.0.1");
    const rel = url.pathname === "/" ? "/index.html" : url.pathname;
    try {
      const body = await readFile(join(ROOT, rel));
      res.writeHead(200, { "content-type": contentType(rel) });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("not found");
    }
  });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  try {
    return await run(`http://127.0.0.1:${port}/`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

class CdpPage {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.nextId = 1;
    this.pending = new Map();
    this.eventWaiters = [];
  }

  async connect() {
    this.ws = new WebSocket(this.wsUrl);
    await new Promise((resolve, reject) => {
      this.ws.addEventListener("open", resolve, { once: true });
      this.ws.addEventListener("error", reject, { once: true });
    });
    this.ws.addEventListener("message", (ev) => {
      const msg = JSON.parse(String(ev.data));
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message || JSON.stringify(msg.error)));
        else resolve(msg.result);
        return;
      }
      this.eventWaiters = this.eventWaiters.filter((waiter) => {
        if (waiter.method === msg.method) {
          waiter.resolve(msg.params || {});
          return false;
        }
        return true;
      });
    });
    await this.send("Page.enable");
    await this.send("Runtime.enable");
  }

  send(method, params = {}) {
    const id = this.nextId++;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
    });
  }

  waitEvent(method, timeoutMs = 10000) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error(`timeout waiting for ${method}`)), timeoutMs);
      this.eventWaiters.push({
        method,
        resolve: (params) => {
          clearTimeout(timer);
          resolve(params);
        },
      });
    });
  }

  async goto(url) {
    const loaded = this.waitEvent("Page.loadEventFired");
    await this.send("Page.navigate", { url });
    await loaded;
    await this.evaluate("document.readyState");
  }

  async evaluate(expression) {
    const result = await this.send("Runtime.evaluate", {
      expression,
      awaitPromise: true,
      returnByValue: true,
    });
    if (result.exceptionDetails) {
      throw new Error(result.exceptionDetails.text || "evaluate failed");
    }
    return result.result?.value;
  }

  close() {
    this.ws?.close();
  }
}

async function withChrome(run) {
  const port = 9200 + Math.floor(Math.random() * 500);
  const chrome = spawn(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      `--remote-debugging-port=${port}`,
      "--user-data-dir=/tmp/mrnax-chrome-test-" + port,
      "about:blank",
    ],
    { stdio: "ignore" }
  );
  try {
    let version;
    for (let i = 0; i < 40; i += 1) {
      try {
        version = await fetch(`http://127.0.0.1:${port}/json/version`).then((r) => r.json());
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 100));
      }
    }
    if (!version?.webSocketDebuggerUrl) throw new Error("Chrome DevTools did not start");
    const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
    const pageTarget = targets.find((t) => t.type === "page") || targets[0];
    const page = new CdpPage(pageTarget.webSocketDebuggerUrl);
    await page.connect();
    try {
      return await run(page);
    } finally {
      page.close();
    }
  } finally {
    chrome.kill("SIGKILL");
  }
}

async function measurePicker(page, width) {
  await page.send("Emulation.setDeviceMetricsOverride", {
    width,
    height: 800,
    deviceScaleFactor: 1,
    mobile: width < 500,
  });
  await page.evaluate(`document.getElementById("btn-model-picker").click()`);
  await new Promise((r) => setTimeout(r, 150));
  return page.evaluate(`(() => {
    const pop = document.getElementById("model-picker-popover");
    const pr = pop.getBoundingClientRect();
    return {
      hidden: pop.hidden,
      left: pr.left,
      right: pr.right,
      width: pr.width,
      vw: window.innerWidth,
      clippedRight: pr.right > window.innerWidth + 0.5,
      clippedLeft: pr.left < -0.5,
    };
  })()`);
}

test("model picker stays inside the viewport on desktop and narrow screens", async () => {
  await withStaticServer(async (url) => {
    await withChrome(async (page) => {
      await page.goto(url);
      for (const width of [1280, 900, 390]) {
        const metrics = await measurePicker(page, width);
        assert.equal(metrics.hidden, false, `picker should open at ${width}px`);
        assert.equal(metrics.clippedRight, false, `picker clipped on the right at ${width}px: ${JSON.stringify(metrics)}`);
        assert.equal(metrics.clippedLeft, false, `picker clipped on the left at ${width}px: ${JSON.stringify(metrics)}`);
        await page.evaluate(`document.getElementById("btn-model-picker").click()`);
      }
    });
  });
});

test("agent submit sends structured protein_sequence and keeps HKU read-only lock", async () => {
  const app = await readFile(join(ROOT, "app.js"), "utf8");
  assert.match(app, /attachStructuredProteinFields\(bodyObj\)/);
  assert.match(app, /if \(meta\.readOnlyExplanation \|\| isHkuTextProvider\(reqProvider\)\) bodyObj\.read_only = true;/);
  assert.equal((app.match(/isHkuTextProvider\(reqProvider\)\) bodyObj\.read_only = true/g) || []).length, 2);

  await withStaticServer(async (url) => {
    await withChrome(async (page) => {
      await page.goto(url);
      const captured = await page.evaluate(`(async () => {
        window.__MRNAX_AGENT_POLL_MS = 10;
        window.__MRNAX_AGENT_POLL_MAX = 2;
        const calls = [];
        const originalFetch = window.fetch.bind(window);
        window.fetch = async (input, init = {}) => {
          const href = String(input);
          calls.push({ href, method: init.method || "GET", body: init.body || null, headers: init.headers || {} });
          if (href.includes("/agent-chat")) {
            return new Response(JSON.stringify({
              assistant_reply: "structured protein received",
              tool_calls: [{ name: "design_constructs" }],
            }), { status: 200, headers: { "content-type": "application/json" } });
          }
          return originalFetch(input, init);
        };
        state.accessToken = "test-token";
        state.callerTokenAuthenticated = true;
        setExecMode("llm_agent");
        document.getElementById("input-utterance").value = "请根据当前蛋白做一次只读说明";
        await submitComposerText(document.getElementById("input-utterance"));
        const agentCall = calls.find((c) => c.href.includes("/agent-chat"));
        return { agentCall, chat: document.getElementById("chat-stream").innerText };
      })()`);
      assert.ok(captured.agentCall, "expected an agent-chat request");
      const body = JSON.parse(captured.agentCall.body);
      assert.equal(typeof body.protein_sequence, "string");
      assert.ok(body.protein_sequence.length > 20);
      assert.equal(body.message.includes("请根据当前蛋白做一次只读说明"), true);
      assert.equal(captured.agentCall.headers["X-MRNAX-Idempotency-Key"] || captured.agentCall.headers["x-mrnax-idempotency-key"], body.client_request_id);
      assert.match(captured.chat, /structured protein received/);
    });
  });
});

test("stream disconnect recovers by polling and does not resubmit agent-chat", async () => {
  await withStaticServer(async (url) => {
    await withChrome(async (page) => {
      await page.goto(url);
      const result = await page.evaluate(`(async () => {
        window.__MRNAX_AGENT_POLL_MS = 10;
        window.__MRNAX_AGENT_POLL_MAX = 5;
        const calls = [];
        const originalFetch = window.fetch.bind(window);
        let statePolls = 0;
        window.fetch = async (input, init = {}) => {
          const href = String(input);
          calls.push({ href, method: (init.method || "GET").toUpperCase() });
          if (href.includes("/agent-chat/stream")) {
            const encoder = new TextEncoder();
            const stream = new ReadableStream({
              start(controller) {
                controller.enqueue(encoder.encode("event: phase\\ndata: {\\"type\\":\\"phase\\",\\"label\\":\\"working\\"}\\n\\n"));
                controller.close();
              },
            });
            return new Response(stream, { status: 200, headers: { "content-type": "text/event-stream" } });
          }
          if (href.includes("/agent-chat") && (init.method || "GET").toUpperCase() === "POST") {
            return new Response(JSON.stringify({ detail: "should not resubmit" }), { status: 599, headers: { "content-type": "application/json" } });
          }
          if (href.includes("/state")) {
            statePolls += 1;
            return new Response(JSON.stringify({
              project_id: state.projectId,
              intent_count: 0,
              intents: [],
              candidates: [],
              latest_report: null,
              chat_history: statePolls >= 2 ? [{
                role: "assistant",
                client_request_id: readPendingAgentJob()?.clientRequestId,
                assistant_reply: "recovered after disconnect",
                tool_calls: [{ name: "lookup" }],
              }] : [],
            }), { status: 200, headers: { "content-type": "application/json" } });
          }
          return originalFetch(input, init);
        };
        state.accessToken = "test-token";
        state.callerTokenAuthenticated = true;
        setExecMode("llm_agent");
        document.getElementById("input-utterance").value = "继续刚才的设计";
        await submitComposerText(document.getElementById("input-utterance"));
        return {
          calls,
          chat: document.getElementById("chat-stream").innerText,
          pending: readPendingAgentJob(),
        };
      })()`);
      const agentPosts = result.calls.filter((c) => c.href.includes("/agent-chat") && c.method === "POST");
      assert.equal(agentPosts.length, 1, `expected a single billed submit, got ${JSON.stringify(agentPosts)}`);
      assert.equal(agentPosts[0].href.includes("/stream"), true);
      assert.match(result.chat, /recovered after disconnect/);
      assert.equal(result.pending, null);
    });
  });
});

test("accepted async jobs are polled instead of opening a second billed request", async () => {
  await withStaticServer(async (url) => {
    await withChrome(async (page) => {
      await page.goto(url);
      const result = await page.evaluate(`(async () => {
        window.__MRNAX_AGENT_POLL_MS = 10;
        window.__MRNAX_AGENT_POLL_MAX = 4;
        const calls = [];
        const originalFetch = window.fetch.bind(window);
        window.fetch = async (input, init = {}) => {
          const href = String(input);
          const method = (init.method || "GET").toUpperCase();
          calls.push({ href, method });
          if (href.includes("/agent-chat/stream") && method === "POST") {
            return new Response(JSON.stringify({ job_id: "job_123", status: "accepted" }), {
              status: 202,
              headers: { "content-type": "application/json" },
            });
          }
          if (href.includes("/agent-jobs/job_123") && method === "GET" && !href.includes("/stream")) {
            return new Response(JSON.stringify({
              job_id: "job_123",
              status: "succeeded",
              result: { assistant_reply: "async job finished", tool_calls: [{ name: "design_constructs" }] },
            }), { status: 200, headers: { "content-type": "application/json" } });
          }
          if (href.includes("/agent-chat") && method === "POST") {
            return new Response(JSON.stringify({ detail: "should not resubmit" }), { status: 599 });
          }
          return originalFetch(input, init);
        };
        state.accessToken = "test-token";
        state.callerTokenAuthenticated = true;
        setExecMode("llm_agent");
        document.getElementById("input-utterance").value = "异步完成这次设计";
        await submitComposerText(document.getElementById("input-utterance"));
        return { calls, chat: document.getElementById("chat-stream").innerText };
      })()`);
      const billed = result.calls.filter((c) => c.method === "POST" && c.href.includes("/agent-chat"));
      assert.equal(billed.length, 1);
      assert.match(result.chat, /async job finished/);
    });
  });
});
