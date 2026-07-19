import assert from "node:assert/strict";
import test from "node:test";
import { verifyPublicHealth } from "./verify-public-health.mjs";

const healthy = {
  schemaVersion: "agentcert.generated_kit_health.v0.1",
  healthy: true,
  status: "CURRENT",
  checkedAt: "2026-07-18T00:00:00.000Z",
  runStatus: "passed",
  trigger: "nightly",
  authoritative: true,
  evidence: { status: "complete", declared: 6, matched: 6 },
  diagnostics: [],
};

test("accepts only redacted authoritative CURRENT health", () => {
  assert.equal(verifyPublicHealth(healthy).status, "CURRENT");
  assert.throws(() => verifyPublicHealth({ ...healthy, status: "REVALIDATION_REQUIRED" }), /not authoritative CURRENT/);
  assert.throws(() => verifyPublicHealth({ ...healthy, projectId: "private-project" }), /forbidden field/);
  assert.throws(() => verifyPublicHealth({ ...healthy, evidence: { status: "partial", declared: 6, matched: 5 } }), /incomplete/);
});
