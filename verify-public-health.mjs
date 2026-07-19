import { readFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const FORBIDDEN_KEYS = /api.?key|token|secret|credential|project.?id|case.?id|run.?id|fingerprint/i;

export function verifyPublicHealth(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("Public health must be a JSON object.");
  if (value.schemaVersion !== "agentcert.generated_kit_health.v0.1") throw new Error("Unexpected generated-kit health schema.");
  if (value.healthy !== true || value.status !== "CURRENT" || value.authoritative !== true) throw new Error(`Hosted assurance is not authoritative CURRENT (${value.status ?? "unknown"}).`);
  if (value.runStatus !== "passed") throw new Error(`Hosted run did not pass (${value.runStatus ?? "unknown"}).`);
  if (value.evidence?.status !== "complete" || value.evidence?.declared !== value.evidence?.matched) throw new Error("Hosted evidence manifest is incomplete.");
  assertNoForbiddenKeys(value);
  return value;
}

function assertNoForbiddenKeys(value, path = "health") {
  if (Array.isArray(value)) {
    value.forEach((item, index) => assertNoForbiddenKeys(item, `${path}[${index}]`));
    return;
  }
  if (!value || typeof value !== "object") return;
  for (const [key, nested] of Object.entries(value)) {
    if (FORBIDDEN_KEYS.test(key)) throw new Error(`Public health contains forbidden field ${path}.${key}.`);
    assertNoForbiddenKeys(nested, `${path}.${key}`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const file = process.argv[2] ?? ".agentcert/canary/generated-kit-health.json";
  const health = verifyPublicHealth(JSON.parse(await readFile(file, "utf8")));
  console.log(`AgentCert Hosted canary: ${health.status}, evidence ${health.evidence.matched}/${health.evidence.declared}, first CURRENT ${health.timeToFirstCurrentMs ?? "already established"} ms`);
}
