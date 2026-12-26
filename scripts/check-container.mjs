import { readFileSync } from "node:fs";

const revision = readFileSync(new URL("./revision", import.meta.url), "utf8");
const port = process.env.PORT ?? "3000";
if (!/^[0-9a-f]{40}$/.test(revision)) throw new Error("Missing build identity");
if (!/^\d{1,5}$/.test(port) || Number(port) < 1 || Number(port) > 65535) {
  throw new Error("Invalid listening port");
}

const response = await fetch(`http://127.0.0.1:${port}/healthz`, {
  redirect: "error",
  signal: AbortSignal.timeout(4000),
});
if (response.status !== 200) throw new Error("Nutrition Shake is unreachable");
const health = await response.json();
if (health.status !== "ok" || health.service !== "nutrishake" || health.commit !== revision) {
  throw new Error("Unexpected Nutrition Shake release");
}
