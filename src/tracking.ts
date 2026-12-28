// Ganchos neutros: só empilham eventos em window.dataLayer. Nenhuma ferramenta de
// análise está instalada. Ao instalar uma, revise a política de privacidade e a CSP.
declare global {
  interface Window {
    dataLayer?: Record<string, string>[];
  }
}

function track(event: string, placement: string) {
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, placement });
}

document.addEventListener("click", (click) => {
  if (!(click.target instanceof Element)) return;
  const link = click.target.closest<HTMLElement>("[data-event]");
  if (link?.dataset.event) track(link.dataset.event, link.dataset.placement ?? "");
});

for (const item of document.querySelectorAll<HTMLDetailsElement>("details[id]")) {
  item.addEventListener("toggle", () => {
    if (item.open) track("faq_open", item.id);
  });
}

export {};
