import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";

const rootDir = path.resolve(__dirname, "..");

interface TokenLeafMap {
  [leafPath: string]: string;
}

const isRecord = (val: unknown): val is Record<string, unknown> =>
  val !== null && typeof val === "object" && !Array.isArray(val);

const flattenTokenLeaves = (
  node: Record<string, unknown>,
  prefix = "",
  out: TokenLeafMap = {}
): TokenLeafMap => {
  for (const [key, val] of Object.entries(node)) {
    const nextPath = prefix ? `${prefix}.${key}` : key;
    if (
      isRecord(val) &&
      "value" in val &&
      (typeof val.value === "string" || typeof val.value === "number")
    ) {
      out[nextPath] = String(val.value);
    } else if (isRecord(val)) {
      flattenTokenLeaves(val, nextPath, out);
    }
  }
  return out;
};

const parseCssVariables = (cssContent: string): Record<string, string> => {
  const varsMap: Record<string, string> = {};
  const declRegex = /(--[A-Za-z0-9_-]+)\s*:\s*([^;}]+)(?=[;}])/g;
  let match = declRegex.exec(cssContent);
  while (match !== null) {
    varsMap[match[1].trim()] = match[2].trim();
    match = declRegex.exec(cssContent);
  }
  return varsMap;
};

const resolveCssVarValue = (
  varName: string,
  varsMap: Record<string, string>,
  visited = new Set<string>()
): string => {
  if (visited.has(varName)) {
    throw new Error(`Circular CSS variable reference detected at ${varName}`);
  }
  const raw = varsMap[varName];
  if (raw === undefined) {
    throw new Error(`Unresolved CSS variable reference: ${varName}`);
  }
  visited.add(varName);
  return raw.replace(/var\(\s*(--[A-Za-z0-9_-]+)\s*\)/g, (_, refName) =>
    resolveCssVarValue(refName, varsMap, new Set(visited))
  );
};

export interface InvarianceException {
  file: string;
  path: string;
  from: string;
  to: string;
  reason: string;
  pr: string;
}

const exceptionsRel = ".scripts/base-invariance-exceptions.json";

/**
 * Reads the approved, path-scoped exceptions. Each entry allows one value of
 * one theme path to change from exactly `from` to exactly `to`.
 */
// Every field of InvarianceException must be listed: a missing or unknown key
// fails to compile.
const exceptionFieldSet = {
  file: true,
  path: true,
  from: true,
  to: true,
  reason: true,
  pr: true,
} as const satisfies Record<keyof InvarianceException, true>;

const exceptionFields = Object.keys(
  exceptionFieldSet
) as (keyof typeof exceptionFieldSet)[];

export const isInvarianceException = (
  entry: unknown
): entry is InvarianceException =>
  isRecord(entry) &&
  exceptionFields.every(
    (field) => typeof entry[field] === "string" && entry[field] !== ""
  );

const readInvarianceExceptions = (): InvarianceException[] => {
  const fullPath = path.join(rootDir, exceptionsRel);
  if (!fs.existsSync(fullPath)) return [];
  const parsed: unknown = JSON.parse(fs.readFileSync(fullPath, "utf8"));
  if (!Array.isArray(parsed)) {
    throw new Error(`${exceptionsRel} must hold an array.`);
  }
  return parsed.map((entry: unknown, index: number): InvarianceException => {
    if (!isInvarianceException(entry)) {
      throw new Error(
        `${exceptionsRel} entry ${index} needs non-empty ${exceptionFields.join(
          ", "
        )}.`
      );
    }
    return entry;
  });
};

/**
 * Maps every scalar assignment of a theme source file to its object path
 * (for example `components.avatar.medium.size`), following `key: {` openings
 * and brace depth. A path can repeat across objects, so it keeps every value.
 */
export const collectAssignmentsByPath = (
  content: string
): Record<string, string[]> => {
  const byPath: Record<string, string[]> = {};
  const stack: { key: string; depth: number }[] = [];
  let depth = 0;
  const keyPattern = /^\s*([A-Za-z0-9_]+|"[^"]+")\s*:\s*(.*?)\s*$/;
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.replace(/\/\/.*$/, "");
    const match = keyPattern.exec(line);
    if (match) {
      const key = match[1].replace(/"/g, "");
      const rhs = match[2].replace(/,$/, "").trim();
      if (rhs === "{") {
        stack.push({ key, depth: depth + 1 });
      } else if (rhs && !rhs.endsWith("{") && !rhs.endsWith("(")) {
        const fullPath = [...stack.map((entry) => entry.key), key].join(".");
        (byPath[fullPath] ??= []).push(rhs);
      }
    }
    depth += (line.match(/\{/g) ?? []).length;
    depth -= (line.match(/\}/g) ?? []).length;
    while (stack.length > 0 && stack[stack.length - 1].depth > depth) {
      stack.pop();
    }
  }
  return byPath;
};

const resolveDefaultBaseRef = (): string => {
  try {
    execFileSync("git", ["rev-parse", "--verify", "origin/master^{commit}"], {
      cwd: rootDir,
      stdio: ["ignore", "pipe", "ignore"],
    });
    return "origin/master";
  } catch {
    return "HEAD";
  }
};

const validateGitRef = (ref: string): string => {
  if (!ref || ref.startsWith("-")) {
    throw new Error(`Invalid git ref argument: "${ref}"`);
  }
  try {
    execFileSync("git", ["rev-parse", "--verify", `${ref}^{commit}`], {
      cwd: rootDir,
      stdio: ["ignore", "pipe", "ignore"],
    });
    return ref;
  } catch {
    throw new Error(`Unable to resolve git commit for ref "${ref}"`);
  }
};

const readGitFileAtRef = (ref: string, relPath: string): string | null => {
  try {
    return execFileSync("git", ["show", `${ref}:${relPath}`], {
      cwd: rootDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
  } catch {
    return null;
  }
};

export interface ThemeFileComparison {
  errors: string[];
  warnings: string[];
  allowed: string[];
}

/**
 * Compares one protected theme file with its baseline, applying the
 * exceptions declared for that file. Pure: it returns the errors, the stale
 * exception warnings and the applied exception messages instead of logging.
 */
const normalizeLine = (line: string): string => line.trim().replace(/,$/, "");

export const compareThemeFile = (
  relFile: string,
  baselineContent: string,
  currentContent: string,
  fileExceptions: InvarianceException[]
): ThemeFileComparison => {
  const errors: string[] = [];
  const warnings: string[] = [];
  const allowed: string[] = [];
  const currentNormalizedLines = new Set(
    currentContent.split(/\r?\n/).map(normalizeLine).filter(Boolean)
  );
  const baselineByPath = collectAssignmentsByPath(baselineContent);
  const currentByPath = collectAssignmentsByPath(currentContent);

  // An exception applies only when its path held exactly `from` in the
  // baseline and holds exactly `to` now.
  const appliedExceptions = fileExceptions.filter((exception) => {
    const before = baselineByPath[exception.path] ?? [];
    const after = currentByPath[exception.path] ?? [];
    if (before.length === 1 && before[0] === exception.to) {
      warnings.push(
        `⚠️  Stale exception in ${exceptionsRel}: ${relFile} ${exception.path} is already "${exception.to}" at the baseline. Remove it.`
      );
      return false;
    }
    const matches =
      before.length === 1 &&
      before[0] === exception.from &&
      after.length === 1 &&
      after[0] === exception.to;
    if (!matches) {
      errors.push(
        `${exceptionsRel}: ${relFile} ${exception.path} does not change from "${
          exception.from
        }" to "${exception.to}" (baseline: ${JSON.stringify(
          before
        )}, current: ${JSON.stringify(after)}).`
      );
    }
    return matches;
  });
  const exceptedPaths = new Set(
    appliedExceptions.map((exception) => exception.path)
  );
  for (const exception of appliedExceptions) {
    allowed.push(
      `ℹ️  Allowed by ${exceptionsRel}: ${relFile} ${exception.path} "${exception.from}" → "${exception.to}" (${exception.pr}).`
    );
  }

  // Path-aware comparison: every baseline path keeps its values, unless an
  // applied exception covers it. This also catches a changed line whose old
  // text still appears elsewhere in the file.
  for (const [assignmentPath, beforeValues] of Object.entries(baselineByPath)) {
    if (exceptedPaths.has(assignmentPath)) continue;
    const afterValues = currentByPath[assignmentPath] ?? [];
    if (JSON.stringify(beforeValues) !== JSON.stringify(afterValues)) {
      errors.push(
        `Existing theme invariance violation in ${relFile}: ${assignmentPath} changed from ${JSON.stringify(
          beforeValues
        )} to ${JSON.stringify(afterValues)}.`
      );
    }
  }

  const exceptedLines = new Set(
    appliedExceptions.map(
      (exception) => `${exception.path.split(".").pop()}: ${exception.from}`
    )
  );
  const assignmentRegex = /^\s*([A-Za-z0-9_"]+)\s*:\s*(.+?),?\s*$/gm;
  let match = assignmentRegex.exec(baselineContent);
  while (match !== null) {
    const fullLine = normalizeLine(match[0]);
    const rhs = match[2].trim();
    if (
      !rhs.endsWith("{") &&
      !currentNormalizedLines.has(fullLine) &&
      !exceptedLines.has(fullLine)
    ) {
      errors.push(
        `Existing theme invariance violation in ${relFile}: baseline assignment "${fullLine}" was modified or removed.`
      );
    }
    match = assignmentRegex.exec(baselineContent);
  }
  return { errors, warnings, allowed };
};

const verifyTokenAndThemeSourceInvariance = (baseRef: string): string[] => {
  const errors: string[] = [];

  // 1. Verify built tokens (if present) and compare git-tracked token source dictionaries against baseRef
  const tokensDistRel = "packages/core/tokens/dist/js/tokens.js";
  const tokensDistFull = path.join(rootDir, tokensDistRel);
  if (fs.existsSync(tokensDistFull)) {
    // eslint-disable-next-line global-require, import/no-dynamic-require, @typescript-eslint/no-var-requires
    const loadedTokens = require(tokensDistFull);
    const currentTokens: Record<string, unknown> = isRecord(
      loadedTokens?.default
    )
      ? loadedTokens.default
      : loadedTokens;
    const colorNode = isRecord(currentTokens.color) ? currentTokens.color : {};
    const shadowNode = isRecord(currentTokens.shadow)
      ? currentTokens.shadow
      : {};
    const baseColorLeaves = flattenTokenLeaves(
      isRecord(colorNode.light) ? colorNode.light : {},
      "color.light"
    );
    const darkColorLeaves = flattenTokenLeaves(
      isRecord(colorNode.dark) ? colorNode.dark : {},
      "color.dark"
    );
    const nextColorLeaves = flattenTokenLeaves(
      isRecord(colorNode.next) ? colorNode.next : {},
      "color.next"
    );
    const nextDarkColorLeaves = flattenTokenLeaves(
      isRecord(colorNode["next-dark"]) ? colorNode["next-dark"] : {},
      "color.next-dark"
    );
    const shadowLightLeaves = flattenTokenLeaves(
      isRecord(shadowNode.light) ? shadowNode.light : {},
      "shadow.light"
    );
    const shadowDarkLeaves = flattenTokenLeaves(
      isRecord(shadowNode.dark) ? shadowNode.dark : {},
      "shadow.dark"
    );

    if (Object.keys(baseColorLeaves).length === 0) {
      errors.push("Missing color.light tokens in @nimbus-ds/tokens.");
    }
    if (Object.keys(darkColorLeaves).length === 0) {
      errors.push("Missing color.dark tokens in @nimbus-ds/tokens.");
    }
    if (Object.keys(nextColorLeaves).length === 0) {
      errors.push("Missing color.next tokens in @nimbus-ds/tokens.");
    }
    if (Object.keys(nextDarkColorLeaves).length === 0) {
      errors.push("Missing color.next-dark tokens in @nimbus-ds/tokens.");
    }
    if (
      Object.keys(shadowLightLeaves).length === 0 ||
      Object.keys(shadowDarkLeaves).length === 0
    ) {
      errors.push(
        "Missing shadow.light or shadow.dark tokens in @nimbus-ds/tokens."
      );
    }
  }

  const protectedTokenJsonFiles = [
    "packages/core/tokens/src/color/sys.json",
    "packages/core/tokens/src/color/ref.json",
    "packages/core/tokens/src/shadow/sys.json",
    "packages/core/tokens/src/shadow/ref.json",
  ];

  for (const relTokenFile of protectedTokenJsonFiles) {
    const baselineJson = readGitFileAtRef(baseRef, relTokenFile);
    const currentTokenPath = path.join(rootDir, relTokenFile);
    if (baselineJson === null) {
      errors.push(
        `Failed to read baseline token file ${relTokenFile} at ref ${baseRef}.`
      );
      continue;
    }
    if (!fs.existsSync(currentTokenPath)) {
      errors.push(`Missing current token file ${relTokenFile}.`);
      continue;
    }
    const baselineTree = JSON.parse(baselineJson) as Record<string, unknown>;
    const currentTree = JSON.parse(
      fs.readFileSync(currentTokenPath, "utf8")
    ) as Record<string, unknown>;
    const baselineLeaves = flattenTokenLeaves(baselineTree);
    const currentLeaves = flattenTokenLeaves(currentTree);
    for (const [leafKey, baselineVal] of Object.entries(baselineLeaves)) {
      if (
        leafKey.startsWith("color.light.") ||
        leafKey.startsWith("color.dark.") ||
        leafKey.startsWith("color.next.") ||
        leafKey.startsWith("color.next-dark.") ||
        leafKey.startsWith("shadow.light.") ||
        leafKey.startsWith("shadow.dark.")
      ) {
        if (currentLeaves[leafKey] !== baselineVal) {
          errors.push(
            `Token invariance violation in ${relTokenFile}: "${leafKey}" changed from "${baselineVal}" to "${
              currentLeaves[leafKey] ?? "<removed>"
            }".`
          );
        }
      }
    }
  }

  // 2. Verify all 6 theme files exist and compare existing 4 themes (base, dark, next, next-dark) against baseRef
  const allThemeFiles = [
    "packages/core/styles/src/themes/globals.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-dark.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-next.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-nextDark.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-nextNorteui.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-nextNorteuiDark.css.ts",
  ];
  for (const relTheme of allThemeFiles) {
    if (!fs.existsSync(path.join(rootDir, relTheme))) {
      errors.push(`Missing required theme file: ${relTheme}`);
    }
  }

  const protectedThemeFiles = [
    "packages/core/styles/src/themes/globals.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-dark.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-next.css.ts",
    "packages/core/styles/src/themes/nimbus-theme-nextDark.css.ts",
  ];

  let exceptions: InvarianceException[] = [];
  try {
    exceptions = readInvarianceExceptions();
  } catch (err) {
    errors.push(err instanceof Error ? err.message : String(err));
  }
  for (const exception of exceptions) {
    if (!protectedThemeFiles.includes(exception.file)) {
      errors.push(
        `${exceptionsRel}: ${exception.file} is not a protected theme file.`
      );
    }
  }

  for (const relFile of protectedThemeFiles) {
    const baselineContent = readGitFileAtRef(baseRef, relFile);
    const currentPath = path.join(rootDir, relFile);
    if (baselineContent === null) {
      errors.push(
        `Failed to read baseline theme file ${relFile} at ref ${baseRef}.`
      );
      continue;
    }
    if (!fs.existsSync(currentPath)) {
      errors.push(`Missing protected theme file ${relFile}.`);
      continue;
    }
    const currentContent = fs.readFileSync(currentPath, "utf8");
    const fileExceptions = exceptions.filter(
      (exception) => exception.file === relFile
    );
    const result = compareThemeFile(
      relFile,
      baselineContent,
      currentContent,
      fileExceptions
    );
    for (const warning of result.warnings) {
      // eslint-disable-next-line no-console
      console.warn(warning);
    }
    for (const allowed of result.allowed) {
      // eslint-disable-next-line no-console
      console.log(allowed);
    }
    errors.push(...result.errors);
  }

  // 3. If compiled CSS exists in packages/core/styles/dist, validate recursive CSS var resolution
  const baseCssPath = path.join(rootDir, "packages/core/styles/dist/index.css");
  const requiredThemeCssPaths = [
    "packages/core/styles/dist/themes/dark.css",
    "packages/core/styles/dist/themes/next.css",
    "packages/core/styles/dist/themes/next-dark.css",
    "packages/core/styles/dist/themes/next-norteui.css",
    "packages/core/styles/dist/themes/next-norteui-dark.css",
  ];
  const optionalThemeCssPaths = [
    "packages/core/styles/dist/themes/nextDark.css",
    "packages/core/styles/dist/themes/nextNorteui.css",
    "packages/core/styles/dist/themes/nextNorteuiDark.css",
  ];
  if (fs.existsSync(baseCssPath)) {
    const baseCss = fs.readFileSync(baseCssPath, "utf8");
    const baseVars = parseCssVariables(baseCss);
    for (const varName of Object.keys(baseVars)) {
      try {
        resolveCssVarValue(varName, baseVars);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        errors.push(`CSS variable error in styles/dist/index.css: ${message}`);
      }
    }

    for (const relCssPath of requiredThemeCssPaths) {
      if (!fs.existsSync(path.join(rootDir, relCssPath))) {
        errors.push(`Missing required compiled theme CSS file: ${relCssPath}`);
      }
    }

    for (const relCssPath of [
      ...requiredThemeCssPaths,
      ...optionalThemeCssPaths,
    ]) {
      const fullCssPath = path.join(rootDir, relCssPath);
      if (fs.existsSync(fullCssPath)) {
        const themeCss = fs.readFileSync(fullCssPath, "utf8");
        const mergedVars = { ...baseVars, ...parseCssVariables(themeCss) };
        for (const varName of Object.keys(mergedVars)) {
          try {
            resolveCssVarValue(varName, mergedVars);
          } catch (err: unknown) {
            const message = err instanceof Error ? err.message : String(err);
            errors.push(`CSS variable error in ${relCssPath}: ${message}`);
          }
        }
      }
    }
  }

  return errors;
};

const run = () => {
  const args = process.argv.slice(2);
  const baseRefArgIndex = args.indexOf("--base-ref");
  const rawBaseRef =
    baseRefArgIndex !== -1 && args[baseRefArgIndex + 1]
      ? args[baseRefArgIndex + 1]
      : resolveDefaultBaseRef();
  const baseRef = validateGitRef(rawBaseRef);
  const skipJest = args.includes("--skip-jest");

  // eslint-disable-next-line no-console
  console.log(
    `🛡️  Running Base & Dark Invariance Gate (baseline ref: ${baseRef})...`
  );

  // Layer 1: Token & CSS Theme Contract Invariance
  const contractErrors = verifyTokenAndThemeSourceInvariance(baseRef);
  if (contractErrors.length > 0) {
    // eslint-disable-next-line no-console
    console.error("❌ Layer 1 (Token & CSS Theme Invariance) failed:");
    for (const err of contractErrors) {
      // eslint-disable-next-line no-console
      console.error(`   - ${err}`);
    }
    process.exit(1);
  }
  // eslint-disable-next-line no-console
  console.log("✅ Layer 1: Token & CSS Theme contract invariance verified.");

  // Layer 2: Structural & DOM/Attribute Invariance under base and dark in Jest
  if (!skipJest) {
    // eslint-disable-next-line no-console
    console.log(
      "🧪 Layer 2: Running structural DOM & attribute invariance suite (base & dark)..."
    );
    execFileSync(
      "yarn",
      [
        "jest",
        "packages/react/src/__tests__/base-invariance.spec.tsx",
        "--no-cache",
        "--runInBand",
      ],
      {
        cwd: rootDir,
        stdio: "inherit",
      }
    );
    // eslint-disable-next-line no-console
    console.log("✅ Layer 2: Structural DOM & attribute invariance verified.");
  }

  // eslint-disable-next-line no-console
  console.log("🎉 Base & Dark invariance gate passed with 0 regressions.");
};

if (require.main === module) {
  run();
}
