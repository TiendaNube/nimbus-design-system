import fs from "fs";

it("does not interpolate PR outputs into shell commands in create-github-relase.yml", () => {
  const workflow = fs.readFileSync(
    ".github/workflows/create-github-relase.yml",
    "utf8"
  );
  expect(workflow).not.toMatch(/\brun:\s*[\s\S]*steps\.PR\.outputs\./);
});
