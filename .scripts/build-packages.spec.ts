import fs from "fs";
import os from "os";
import path from "path";
import { globSync } from "glob";
import { execFileSync } from "child_process";

jest.mock("glob", () => ({ globSync: jest.fn() }));
jest.mock("dotenv", () => ({ config: jest.fn() }));
jest.mock("child_process", () => ({
  execFileSync: jest.fn(),
  execSync: jest.fn()
}));
jest.mock("@nimbus-ds/scripts/src", () =>
  jest.requireActual("@nimbus-ds/scripts/src/packageBuilder")
);

it("builds packages from the second deferred file through the real CLI entrypoint", async () => {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), "build-cli-test-"));
  const first = path.join(temporary, "first.yml");
  const second = path.join(temporary, "second.yml");
  fs.writeFileSync(first, 'releases:\n  "@nimbus-ds/styles": patch\n');
  fs.writeFileSync(second, 'releases:\n  "@nimbus-ds/components": minor\n');
  jest.mocked(globSync).mockReturnValue([first, second]);
  try {
    await import("./build-packages");
    expect(execFileSync).toHaveBeenCalledWith(
      process.execPath,
      expect.arrayContaining([
        path.resolve(".yarn/releases/yarn-3.2.2.cjs"),
        "--filter=@nimbus-ds/styles...",
        "--filter=@nimbus-ds/components..."
      ]),
      { stdio: "inherit" }
    );
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
});
