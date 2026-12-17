import { fileURLToPath } from "node:url";

export function managerEntries(entry = []) {
  return [...entry, fileURLToPath(new URL("./dist/esm/manager.js", import.meta.url))];
}
