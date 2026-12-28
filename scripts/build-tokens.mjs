// Gera src/styles/tokens.css a partir de design-tokens.json (fonte única).
import { readFileSync, writeFileSync } from "node:fs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const { colors, typography, radii, spacing, motion } = JSON.parse(read("design-tokens.json"));
const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

const lines = [
  ...Object.entries(colors).map(([name, value]) => `--color-${kebab(name)}: ${value};`),
  `--font-display: "${typography.displayFont}", "Old English Text MT", serif;`,
  `--font-label: "Sofia Sans Extra Condensed Variable", "Arial Narrow", sans-serif;`,
  `--font-body: "${typography.bodyFont}", system-ui, sans-serif;`,
  ...["sm", "md", "lg"].map((name) => `--radius-${name}: ${radii[name]};`),
  `--spacing-section: clamp(${spacing.sectionYMobile}, 9vw, ${spacing.sectionYDesktop});`,
  `--container-page: ${spacing.containerMaxWidth};`,
  `--ease-brand: ${motion.ease};`,
  `--duration-fast: ${motion.fastMs}ms;`,
  `--duration-slow: ${motion.slowMs}ms;`,
];

writeFileSync(
  new URL("../src/styles/tokens.css", import.meta.url),
  `/* Gerado por scripts/build-tokens.mjs. Edite design-tokens.json. */\n@theme static {\n${lines.map((line) => `  ${line}`).join("\n")}\n}\n`,
);
