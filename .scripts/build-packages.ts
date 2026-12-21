import path from "path";
import { globSync } from "glob";
import * as dotenv from "dotenv";
import { PackageBuilder } from "@nimbus-ds/scripts/src";

dotenv.config({
  path: path.join(__dirname, "../.env")
});

try {
  const args = process.argv.slice(2);
  const buildAll = args.includes("--all") || args.includes("--all-packages");
  const paths = globSync(path.join(".yarn/versions/*.yml"), {
    windowsPathsNoEscape: true
  }).sort((a: string, b: string): number => a.localeCompare(b));
  const packageBuilder = new PackageBuilder();
  const packagesToBuild = buildAll
    ? ["@nimbus-ds/styles", "@nimbus-ds/components"]
    : packageBuilder.getPackagesToBuild(paths);
  packageBuilder.build(packagesToBuild, [
    "nimbus-design-system",
    "nimbus-helper",
    "@nimbus-ds/webpack"
  ]);
} catch (err) {
  process.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
  process.exit(1);
}
