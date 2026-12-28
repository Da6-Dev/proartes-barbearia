// Confere o que o build entrega: HTML pronto, sem pendências vazando e sem link interno quebrado.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const dist = new URL("../dist/", import.meta.url);
const errors = [];
// Subpasta em que o site é servido ("/" em domínio próprio).
const [, base] = readFileSync(new URL("index.html", dist), "utf8").match(
  /href="([^"]*)favicon\.ico"/,
);

for (const page of ["index.html", "privacidade/index.html", "404.html"]) {
  const html = readFileSync(new URL(page, dist), "utf8");
  const check = (ok, message) => ok || errors.push(`${page}: ${message}`);

  check(html.match(/<h1[ >]/g)?.length === 1, "precisa de exatamente um <h1>");
  check(!/<!--(head|body)-->/.test(html), "prerender não rodou");
  check(!/PENDING|pendente|lorem ipsum|undefined|\{\{/i.test(html), "texto pendente no HTML");
  check(!/ style="/.test(html), "style inline é bloqueado pela CSP");

  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const [fullPath, hash] = url.split("#");
    if (!fullPath.startsWith(base)) {
      check(false, `link fora de ${base}: ${url}`);
      continue;
    }
    const path = `/${fullPath.slice(base.length)}`;
    const file = path.endsWith("/") ? `${path}index.html` : path;
    const target = new URL(`.${file}`, dist);
    if (!existsSync(target)) check(false, `link quebrado ${url}`);
    else if (hash) check(readFileSync(target, "utf8").includes(`id="${hash}"`), `âncora ${url}`);
  }
}

const home = readFileSync(new URL("index.html", dist), "utf8");
if (home.includes("data-demo-photos") && !home.includes("noindex")) {
  errors.push("fotos ilustrativas em página indexável: troque as fotos em src/data/photos.ts");
}

for (const file of readdirSync(new URL("assets/", dist))) {
  if (
    file.endsWith(".css") &&
    /url\(["']?data:/.test(readFileSync(new URL(`assets/${file}`, dist), "utf8"))
  ) {
    errors.push(`${file}: arquivo embutido como data:, que a CSP bloqueia`);
  }
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
const indexable = !home.includes("noindex");
console.log(`dist OK${indexable ? "" : " (noindex: demonstração)"}`);
