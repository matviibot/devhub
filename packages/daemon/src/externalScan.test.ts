import assert from "node:assert/strict";
import { test } from "node:test";
import { agentProcessIds } from "./externalScan.js";

test("agents and their direct helpers are hidden, servers under their shells are not", () => {
  const ps = `  10   1 claude
  11  10 /Applications/RobloxStudio.app/Contents/MacOS/StudioMCP
  12  10 /bin/zsh
  13  12 node
  14   1 /Users/x/.local/bin/claude
  15   1 node`;
  assert.deepEqual([...agentProcessIds(ps)].sort(), [10, 11, 12, 14]);
});
