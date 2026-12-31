import git from "isomorphic-git";
import { fs } from "memfs";
import { expect, test } from "vitest";

const dir = "/tutorial";

await fs.promises.mkdir(dir, { recursive: true });
await fs.promises.writeFile(`${dir}/index.js`, `console.log("Hello, World!")`);

await git.init({
  fs,
  dir,
  defaultBranch: "main",
});

await git.add({
  fs,
  dir,
  filepath: "index.js"
});

await git.commit({
  fs,
  dir,
  message: "Initial commit",
  author: {
    name: "Henry Yeary",
    email: "henry@example.com"
  }
});

await git.branch({
  fs,
  dir,
  ref: "test-branch",
});

await fs.promises.writeFile(`${dir}/index.js`, `console.log("Goodbye!")`);

await git.add({
  fs,
  dir,
  filepath: "index.js"
});

await git.commit({
  fs,
  dir,
  message: "Test conflict commit",
  author: {
    name: "Henry Yeary",
    email: "henry@example.com"
  }
});

await git.checkout({
  fs,
  dir,
  ref: "test-branch"
});

await fs.promises.writeFile(`${dir}/index.js`, `console.log("Hello, again?")`);

await git.add({
  fs,
  dir,
  filepath: "index.js"
});

await git.commit({
  fs,
  dir,
  message: "Test conflict commit",
  author: {
    name: "Henry Yeary",
    email: "henry@example.com"
  }
});

await git.checkout({
  fs,
  dir,
  ref: "main",
});

await git.merge({
  fs,
  dir,
  ours: 'main',
  theirs: 'test-branch',
  abortOnConflict: false,
}).catch(e => {
  if (e instanceof git.Errors.MergeConflictError) {
    console.log(
      'Automatic merge failed for the following files: '
      + `${e.data}. `
      + 'Resolve these conflicts and then commit your changes.'
    )
  } else throw e
})
