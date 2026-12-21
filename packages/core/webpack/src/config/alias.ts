/**
 * Created by: Júnior Conquista (junior.conquista@nuvemshop.com.br)
 * @see https://webpack.js.org/configuration/dev-server/
 */
import dashify from "dashify";
import { globSync } from "glob";
import { basename, dirname, join } from "path";
import { rootDir } from "../utils/constants";

const paths = globSync(
  `${join(rootDir, "./packages/react/src/{atomic,composite}/*/src")}`,
  { windowsPathsNoEscape: true }
).sort((a: string, b: string): number => a.localeCompare(b));

const packages = paths.reduce((prev: { [key: string]: string }, curr) => {
  const componentDirName = basename(dirname(curr));
  const key = `@nimbus-ds/${dashify(componentDirName)}`;
  prev[key] = curr;
  return prev;
}, {});

export const aliasItems = {
  "@nimbus-ds/icons": join(rootDir, "./packages/icons"),
  "@nimbus-ds/tokens": join(rootDir, "./packages/core/tokens"),
  "@nimbus-ds/typings": join(rootDir, "./packages/core/typings/src"),
  "@nimbus-ds/styles": join(rootDir, "./packages/core/styles/src"),
  "@nimbus-ds/webpack": join(rootDir, "./packages/core/webpack/src"),
  "@nimbus-ds/components/next": join(rootDir, "./packages/react/src/next"),
  "@common": join(rootDir, "./packages/react/src/common"),
  ...packages,
};
