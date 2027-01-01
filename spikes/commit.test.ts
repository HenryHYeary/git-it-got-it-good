import git from "isomorphic-git";
import { fs } from "memfs";
import { expect, test } from "vitest";

const dir = "/tutorial";
await fs.promises.mkdir(dir, { recursive: true });
await fs.promises.writeFile(`${dir}/index.js`, `console.log("Hello, World!")`);

await git.init({ fs, dir });

await git.add({
  fs,
  dir,
  filepath: "index.js"
});

const sha = await git.commit({
  fs,
  dir,
  message: "Initial commit",
  author: {
    name: "Henry Yeary",
    email: "henry@example.com"
  }
});

const commits = await git.log({
  fs,
  dir,
  depth: 5,
});

test("Only one total commit", () => {
  expect(commits.length).toBe(1);
});

test("The first entry's oid is equal to the original sha", () => {
  expect(commits[0].oid).toBe(sha);
});

test("The first entry's commit message is 'Initial commit'", () => {
  expect(commits[0].commit.message).toBe("Initial commit\n");
});
