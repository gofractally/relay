// Use the same strict, in-memory compiler and declarations as PsiDE.
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const sdk = process.argv[2] || process.env.PSIDE_SDK;
if (!sdk) throw Error("Supply the directory containing PsiDE's typecheck.mjs as argument one or set PSIDE_SDK.");
const load = name => import(pathToFileURL(resolve(sdk, name)).href);
const { readTree } = await load("host.mjs");
const { checkTypes } = await load("typecheck.mjs");
const files = await readTree(root);
const app = JSON.parse(new TextDecoder().decode(files.get("pside.json")));
for (const entry of [app.entry, ...Object.values(app.web?.workers ?? {})]) {
    if (!files.has(entry) || !/\.tsx?$/.test(entry)) throw Error("Missing TypeScript entry " + entry);
}
const result = await checkTypes(files);
console.log(result.message);
if (!result.ok || !result.checked) process.exitCode = 1;

