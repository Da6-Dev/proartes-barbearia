import { MapPin, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "../data/site.ts";

function NewTabHint() {
  return <span className="sr-only"> (abre em nova aba)</span>;
}

type RouteButtonProps = { placement: string; tone?: "gold" | "dark"; compact?: boolean };

/** Ação principal: o atendimento é por ordem de chegada, então o cliente precisa chegar lá. */
export function RouteButton({ placement, tone = "gold", compact }: RouteButtonProps) {
  return (
    <a
      className={`button button-${tone} ${compact ? "button-compact" : ""}`}
      href={site.mapsUrl}
      target="_blank"
      rel="noopener"
      data-event="rota_click"
      data-placement={placement}
    >
      <MapPin size={compact ? 18 : 22} aria-hidden="true" />
      Traçar rota
      <NewTabHint />
    </a>
  );
}

export function WhatsAppButton({ placement }: { placement: string }) {
  return (
    <a
      className="button button-outline"
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener"
      data-event="whatsapp_click"
      data-placement={placement}
    >
      <MessageCircle size={22} aria-hidden="true" />
      Chamar no WhatsApp
      <NewTabHint />
    </a>
  );
}

type TextLinkProps = {
  href: string;
  event: string;
  placement: string;
  external?: boolean;
  children: ReactNode;
};

export function TextLink({ href, event, placement, external, children }: TextLinkProps) {
  return (
    <a
      className="text-link"
      href={href}
      data-event={event}
      data-placement={placement}
      {...(external && { target: "_blank", rel: "noopener" })}
    >
      {children}
      {external && <NewTabHint />}
    </a>
  );
}

export function PhoneLink({ placement, children }: { placement: string; children?: ReactNode }) {
  return (
    <TextLink href={`tel:${site.phone.e164}`} event="ligar_click" placement={placement}>
      {children ?? site.phone.display}
    </TextLink>
  );
}
