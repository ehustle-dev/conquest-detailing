import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../dist/404.html", import.meta.url);
let html = readFileSync(file, "utf8");
html = html.replaceAll("./", "/conquest-detailing/");
writeFileSync(file, html);
console.log("404 paths rewritten to /conquest-detailing/");
