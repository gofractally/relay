# Networks browser development

Open the repository in PsiDE and use **Build**. The browser source entry is `ui/src/main.tsx`. In **Tests**, run all 22 browser cases or rerun any individual check. These checks exercise network cards, network details, connection requests and communication with the other window. They use the browser DOM and local fixtures. Deployments and live network transactions require separate integration checks.

For a strict check from a shell, set `PSIDE_SDK` to the directory containing PsiDE's `host.mjs`, `typecheck.mjs` and `sdk/` directory.

```sh
node tools/typecheck.mjs "$PSIDE_SDK"
```

## Updating UI packages

The optional maintenance tools under `tools/ui` lock the dependencies for the vendored browser modules, TypeScript declarations, stylesheet and license notices. PsiDE builds the committed outputs directly and does not install or run npm packages.

```sh
cd tools/ui
npm ci --ignore-scripts
node prepare.mjs --check
```

Omit `--check` to regenerate the outputs after changing imports, dependencies or Tailwind classes. Commit the lockfile and generated files together.
