import fs from "fs";
import path from "path";
import { execSync, execFileSync } from "child_process";

/* eslint no-console: "off" */
export class PackageBuilder {
  /**
   * Parses one or more `.yarn/versions/*.yml` manifest files and returns the
   * deduplicated union of planned package names.
   */
  public getPackagesToBuild(paths: string | string[]): string[] {
    const files = typeof paths === "string" ? [paths] : paths;
    return [
      ...new Set(
        files.flatMap((file) =>
          this.processVersions(this.getContentVersions(file))
        )
      ),
    ];
  }

  /**
   * Collects the deduplicated union of package names across multiple `.yarn/versions/*.yml` files.
   */
  public getPackagesToBuildFromPaths(paths: string[]): string[] {
    return this.getPackagesToBuild(paths);
  }

  // Yarn writes a small YAML subset. Reject unsupported release syntax rather
  // than silently losing a package; no transitive YAML dependency is required.
  private processVersions(content: string): string[] {
    let inReleases = false;
    const packages: string[] = [];
    for (const line of content.split(/\r?\n/)) {
      if (line.startsWith("releases:")) {
        inReleases = this.isReleaseBlock(line);
        continue;
      }
      if (line.startsWith("declined:") || line.startsWith("undecided:")) {
        inReleases = false;
        continue;
      }
      if (!inReleases || !line.trim() || line.trimStart().startsWith("#"))
        continue;
      const packageName = this.parseReleaseLine(line);
      if (packageName) packages.push(packageName);
    }
    return packages;
  }

  private isReleaseBlock(line: string): boolean {
    if (/^releases:\s*(?:#.*)?$/.test(line)) return true;
    if (/^releases:\s*\{\}\s*(?:#.*)?$/.test(line)) return false;
    throw new Error(`Unsupported deferred release record: ${line}`);
  }

  private parseReleaseLine(line: string): string | null {
    const release =
      /^ {2}("[^"\n]+"|'[^'\n]+'|[^\s:]+):\s*(\S+)\s*(?:#.*)?$/.exec(line);
    if (!release)
      throw new Error(`Unsupported deferred release record: ${line}`);
    const decision = release[2];
    const supported =
      ["major", "minor", "patch", "prerelease", "decline"].includes(decision) ||
      /^\d+\.\d+\.\d+(?:-[\dA-Za-z.-]+)?$/.test(decision);
    if (!supported)
      throw new Error(`Unsupported deferred release record: ${line}`);
    if (decision === "decline") return null;
    return release[1].replace(/^["']|["']$/g, "");
  }

  /**
   * Build selected workspaces and their dependencies from the repository root,
   * which contains the pinned Yarn CLI under `.yarn/releases`.
   * @param packages Workspace names to build; an empty selection is a no-op.
   * @param removePackages Names excluded from selection and passed to Turbo's exclusion filters.
   * @param force Whether to bypass Turbo's build cache.
   */
  public build(
    packages: string[],
    removePackages: string[] = [],
    force = false
  ): void {
    const selected = [...new Set(packages)].filter(
      (name) => !removePackages.includes(name)
    );
    if (!selected.length) {
      console.log("No packages selected; skipping build.");
      return;
    }
    // Invoke this repository's pinned Yarn with the running Node executable.
    // Neither executable is looked up through PATH.
    execFileSync(
      process.execPath,
      [
        path.resolve(".yarn/releases/yarn-3.2.2.cjs"),
        "turbo",
        "run",
        "build",
        ...(force ? ["--force"] : []),
        ...selected.map((name) => `--filter=${name}...`),
        ...this.getTurboExclusionFilters(removePackages),
      ],
      { stdio: "inherit" }
    );
  }

  public getCommandBuildNPM(
    packages: string[],
    removePackages: string[] = []
  ): string {
    const filteredPackages = packages.filter(
      (pack) => !removePackages.includes(pack)
    );

    if (!filteredPackages.length) return "";

    const removeFilters = this.getTurboExclusionFilters(removePackages);
    const selectedFilters = filteredPackages.map(
      (pack) => `--filter=${pack}...`
    );

    return ["turbo", "run", "build", ...removeFilters, ...selectedFilters].join(
      " "
    );
  }

  private isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
  }

  private getRootPackageName(): string | null {
    const manifestPath = path.resolve("package.json");
    if (!fs.existsSync(manifestPath)) return null;
    const manifest: unknown = JSON.parse(
      fs.readFileSync(manifestPath, "utf8")
    );
    if (this.isRecord(manifest) && typeof manifest.name === "string") {
      return manifest.name;
    }
    return null;
  }

  private getTurboExclusionFilters(removePackages: string[]): string[] {
    // Turbo v2 identifies the repository root as `//` and rejects `--filter=!<root-name>`.
    // Root packages are already excluded from `selected` and are never workspace dependencies.
    const rootPackageName = this.getRootPackageName();
    return removePackages
      .filter((name) => name !== rootPackageName)
      .map((name) => `--filter=!${name}`);
  }

  public execCommand(command: string): void {
    if (!command.trim()) return;
    console.log(`\x1b[32m 🏃‍♂️ Running building packages...  \x1b[0m`);
    execSync(command, { stdio: "inherit" });
  }

  private getContentVersions(path: string): string {
    try {
      return fs.readFileSync(path, "utf8");
    } catch (error) {
      throw new Error(
        "The versions file was not found so it was not possible to perform the build..."
      );
    }
  }
}
