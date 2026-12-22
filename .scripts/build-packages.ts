import path from "path";
import { globSync } from "glob";
import * as dotenv from "dotenv";
import { PackageBuilder } from "@nimbus-ds/scripts/src";

dotenv.config({
  path: path.join(__dirname, "../.env"),
});

try {
  const args = process.argv.slice(2);
  const buildAll =
    args.includes("--all") || args.includes("--all-packages");
  const paths = globSync(path.join(".yarn/versions/*.yml"), {
    windowsPathsNoEscape: true,
  }).sort((a: string, b: string): number => a.localeCompare(b));

  if (!paths.length && !buildAll) {
    console.log(
      "No version manifest files found in .yarn/versions/*.yml. Skipping package build (pass --all to build all packages)."
    );
    process.exit(0);
  }

  const packageBuilder = new PackageBuilder();
  const packagesToBuild = buildAll
    ? ["@nimbus-ds/styles", "@nimbus-ds/components"]
    : packageBuilder.getPackagesToBuildFromPaths(paths);

  const rootPackage = "nimbus-design-system";
  const removePackages = [rootPackage, "nimbus-helper", "@nimbus-ds/webpack"];

  const buildablePackages = packagesToBuild.filter(
    (pkg) => !removePackages.includes(pkg)
  );

  if (!buildablePackages.length) {
    console.log("No eligible packages to build from version manifests.");
    process.exit(0);
  }

  // Turbo 2 fails on a filter that names the root package. It is already out of
  // buildablePackages, so it needs no filter.
  const command = packageBuilder.getCommandBuildNPM(
    buildablePackages,
    removePackages.filter((pkg) => pkg !== rootPackage)
  );
  packageBuilder.execCommand(command);
} catch (err) {
  console.error(`\x1b[33m ${err.message} \x1b[0m`);
  process.exit(1);
}
