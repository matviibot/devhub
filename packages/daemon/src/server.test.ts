import assert from "node:assert/strict";
import type { IncomingMessage } from "node:http";
import { test } from "node:test";
import { isLocalRequest } from "./server.js";

const req = (remoteAddress: string, host: string, origin?: string) =>
  ({ socket: { remoteAddress }, headers: { host, origin } }) as unknown as IncomingMessage;

test("only this machine and devhub's own pages are let in", () => {
  assert.ok(isLocalRequest(req("127.0.0.1", "127.0.0.1:4317")));
  assert.ok(isLocalRequest(req("127.0.0.1", "localhost:4317", "http://localhost:4317")));
  assert.ok(!isLocalRequest(req("192.168.1.9", "localhost:4317")));
  assert.ok(!isLocalRequest(req("127.0.0.1", "localhost:4317", "https://evil.example")));
  assert.ok(!isLocalRequest(req("127.0.0.1", "localhost:4317", "http://localhost:3000")));
  assert.ok(!isLocalRequest(req("127.0.0.1", "evil.example:4317", "http://evil.example:4317")));
});
