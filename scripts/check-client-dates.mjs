// Guard (2027-01-01): a "use client" component that prints the current year differs from the
// prebuilt HTML after New Year and throws React hydration error #418 on every page that has it.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";

const files = execSync("git ls-files app components", { encoding: "utf8" })
  .split("\n")
  .filter((f) => /\.(tsx|jsx)$/.test(f));
const bad = files.filter((f) => {
  const s = readFileSync(f, "utf8");
  return /^\s*["']use client["']/.test(s) && /new Date\(\)\.getFullYear\(\)/.test(s);
});
if (bad.length) {
  console.error("Client component prints the current year; use process.env.NEXT_PUBLIC_BUILD_YEAR:\n" + bad.join("\n"));
  process.exit(1);
}
console.log("check-client-dates: ok");
