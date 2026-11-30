import test from "node:test";
import assert from "node:assert/strict";
import worker from "./worker.mjs";

const origin = "https://marchelaflamme.jopism.com";
const env = {
  ALLOWED_ORIGINS: origin,
  CHAT_LIMIT: { limit: async () => ({ success: true }) },
  AI: { run: async () => ({ response: { topic: "hours" } }) },
};

function request(body, options = {}) {
  return new Request("https://worker.example/chat", {
    method: "POST",
    headers: { Origin: origin, "Content-Type": "application/json", "CF-Connecting-IP": "192.0.2.1" },
    body: JSON.stringify(body),
    ...options,
  });
}

test("returns only the curated answer in the requested language", async () => {
  const result = await worker.fetch(request({ message: "Are you open today?", language: "en" }), env);
  const body = await result.json();
  assert.equal(result.status, 200);
  assert.match(body.answer, /8 a\.m\. to 10 p\.m\./);
  assert.match(body.answer, /Holiday hours may vary/);
  assert.equal(body.path, "contact.html");
  assert.equal(result.headers.get("Access-Control-Allow-Origin"), origin);
});

test("unknown and unrecognized model output use the fallback", async () => {
  for (const topic of ["unknown", "not-a-topic", "__proto__"]) {
    const mock = { ...env, AI: { run: async () => ({ response: JSON.stringify({ topic }) }) } };
    const result = await worker.fetch(request({ message: "Is the meat halal?", language: "fr" }), mock);
    const body = await result.json();
    assert.match(body.answer, /Je ne trouve pas/);
    assert.equal(body.path, "contact.html");
  }
});

test("rejects invalid requests and unapproved origins", async () => {
  for (const input of [
    { message: "", language: "fr" },
    { message: "x".repeat(501), language: "fr" },
    { message: "hello", language: "de" },
  ]) {
    assert.equal((await worker.fetch(request(input), env)).status, 400);
  }
  const denied = request({ message: "hello", language: "en" }, {
    headers: { Origin: "https://other.example", "Content-Type": "application/json" },
  });
  assert.equal((await worker.fetch(denied, env)).status, 403);
  assert.equal((await worker.fetch(request({ message: "x".repeat(5000), language: "en" }), env)).status, 400);
});

test("enforces rate limits and reports AI failures", async () => {
  const limited = { ...env, CHAT_LIMIT: { limit: async () => ({ success: false }) } };
  assert.equal((await worker.fetch(request({ message: "hello", language: "en" }), limited)).status, 429);
  const failed = { ...env, AI: { run: async () => { throw new Error("quota"); } } };
  assert.equal((await worker.fetch(request({ message: "hello", language: "en" }), failed)).status, 503);
});

test("handles CORS preflight", async () => {
  const result = await worker.fetch(new Request("https://worker.example/chat", {
    method: "OPTIONS", headers: { Origin: origin },
  }), env);
  assert.equal(result.status, 204);
  assert.equal(result.headers.get("Access-Control-Allow-Methods"), "POST, OPTIONS");
});
