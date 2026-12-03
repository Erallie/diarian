# Contributing to Diarian

Bug reports, feature ideas, documentation fixes, and pull requests are welcome.

## Report a bug or suggest a feature

Search the [existing issues](https://github.com/Erallie/diarian/issues) first. If there’s no match, [open an issue](https://github.com/Erallie/diarian/issues/new/choose) using the relevant template.

- For a bug, include steps to reproduce, what you expected, what happened, and your Obsidian and Diarian versions and platform. Include any settings needed to reproduce it.
- For a feature, describe the journaling workflow you want to improve and what you’d like Diarian to do. For larger changes, discuss the idea in an issue before starting a pull request.

Use sample notes or redact private journal content from screenshots, logs, and attachments.

## Set up a development vault

You’ll need Git, Node.js with npm, and a version of Obsidian that meets the minimum in [`manifest.json`](manifest.json). Use a separate test vault, especially when testing imports or date-format conversions that can write or rename notes.

Fork the repository on GitHub. From the root of your test vault, run the following, replacing `YOUR-USERNAME` with your GitHub username:

```sh
mkdir -p .obsidian/plugins
git clone https://github.com/YOUR-USERNAME/diarian.git .obsidian/plugins/diarian
cd .obsidian/plugins/diarian
npm ci
npm run dev
```

`npm run dev` builds `main.js` and watches for source changes. In the test vault, enable **Diarian** under **Settings → Community plugins**. After rebuilding, toggle Diarian off and back on to load the updated code.

## Test and submit a pull request

1. Create a branch for your change. Keep the diff focused and follow the surrounding code and [Obsidian’s plugin guidelines](https://docs.obsidian.md/Plugins/Releasing/Plugin%20guidelines).
2. Run `npm run build` for the TypeScript check and production build.
3. Reproduce the original problem in the test vault, then verify the fix. For UI changes, check any relevant theme or mobile behavior. For import or conversion changes, test with disposable sample notes and check the resulting files.
4. Open a pull request against the Diarian repository. Describe the change, link the related issue if there is one, and say what you tested. Include screenshots for visual changes when helpful.

Commit source and documentation changes. Leave the generated `main.js` out of the pull request.
