import { MessageCircle, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { site } from "../data/site.ts";

function NewTabHint() {
  return <span className="sr-only"> (abre em nova aba)</span>;
}

type WhatsAppButtonProps = {
  placement: string;
  tone?: "gold" | "dark";
  compact?: boolean;
  children?: ReactNode;
};

export function WhatsAppButton({
  placement,
  tone = "gold",
  compact,
  children = "Chamar no WhatsApp",
}: WhatsAppButtonProps) {
  return (
    <a
      className={`button button-${tone} ${compact ? "button-compact" : ""}`}
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener"
      data-event="whatsapp_click"
      data-placement={placement}
    >
      <MessageCircle size={compact ? 18 : 22} aria-hidden="true" />
      {children}
      <NewTabHint />
    </a>
  );
}

export function CallButton({ placement }: { placement: string }) {
  return (
    <a
      className="button button-outline"
      href={`tel:${site.phone.e164}`}
      data-event="ligar_click"
      data-placement={placement}
    >
      <Phone size={20} aria-hidden="true" />
      Ligar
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
