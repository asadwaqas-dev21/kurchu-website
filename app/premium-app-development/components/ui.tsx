import Image from "next/image";
import { useId, type CSSProperties, type ReactNode } from "react";
import { enquiryWhatsApp } from "@/app/lib/enquiry";
import { renderDevice, type ScreenName } from "../screens";

/** Typed helper for inline CSS custom properties. */
export const vars = (values: Record<string, string | number>) => values as CSSProperties;

/** Props for the scroll-reveal observer (see interactions.ts). */
export function rv(delay?: string, kind?: "fade" | "mask") {
  return {
    "data-reveal": kind ?? "",
    style: delay ? vars({ "--d": delay }) : undefined,
  };
}

/** WhatsApp chat with the team, with a short opening message filled in. */
export const WHATSAPP_HREF = enquiryWhatsApp();

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2.2A9.7 9.7 0 0 0 3.6 16.8L2.3 21.7l5-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.6.3 2.7 2.7 0 0 0-.9 2c0 1.2.9 2.4 1 2.5.1.2 1.7 2.7 4.2 3.8 1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3Z" />
    </svg>
  );
}

/** Outlined "WhatsApp us" button; `iconOnly` for tight spaces (keeps an accessible name). */
export function WhatsAppButton({ label = "WhatsApp us", iconOnly = false, small = false }: { label?: string; iconOnly?: boolean; small?: boolean }) {
  return (
    <a
      className={`btn btn-ghost btn-wa${small ? " btn-sm" : ""}`}
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener"
      aria-label={iconOnly ? label : undefined}
      data-track="whatsapp"
    >
      <WhatsAppIcon />
      {!iconOnly && label}
    </a>
  );
}

/**
 * Props that make an element open the project-inquiry dialog, optionally pre-filled.
 * Put them on `<a href="/contact">`: until the page's script has loaded (or without
 * JavaScript, or opened in a new tab) the link still takes the visitor to the contact
 * form — and a preset's project type and stage travel in the URL, so the form opens pre-filled.
 */
export function inquiry(preset?: Partial<Record<string, string | string[]>>) {
  const params = new URLSearchParams();
  for (const key of ["type", "stage"]) {
    const value = preset?.[key];
    if (typeof value === "string") params.set(key, value);
  }
  return {
    ...(params.size > 0 && { href: `/contact?${params}` }),
    "data-open-inquiry": "",
    "data-preset": preset ? JSON.stringify(preset) : undefined,
  };
}

const arrowPath = <path d="M3 8h10M9 4l4 4-4 4" />;

/** Button arrow with the two-glyph slide-through hover. */
export function Arr() {
  return (
    <span className="arr" aria-hidden="true">
      <i>
        <svg viewBox="0 0 16 16">{arrowPath}</svg>
      </i>
      <i>
        <svg viewBox="0 0 16 16">{arrowPath}</svg>
      </i>
    </span>
  );
}

export function ExternalArrow() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export function LogoMark() {
  return <Image src="/logo.png" alt="Kurchu logo" width={28} height={28} priority />;
}

/**
 * A 3D phone showing one of the screen mockups. `data-nosnippet` keeps the mock-up's sample text
 * ("Bloom Coffee", balances, names) out of Google's search snippets.
 */
export function Device({ screen }: { screen: ScreenName }) {
  const gradientId = "g" + useId().replace(/\W/g, "");
  return <div className="device" data-nosnippet="" dangerouslySetInnerHTML={{ __html: renderDevice(screen, gradientId) }} />;
}

/** Shared eyebrow / heading / lede block used by most sections. */
export function SectionHead({
  eyebrow,
  titleId,
  title,
  lede,
  tight,
}: {
  eyebrow: string;
  titleId: string;
  title: ReactNode;
  lede?: ReactNode;
  tight?: boolean;
}) {
  return (
    <div className="sec-head" style={tight ? { marginBottom: "clamp(40px,5vw,72px)" } : undefined}>
      <div>
        <span className="eyebrow" {...rv()}>
          {eyebrow}
        </span>
        <h2 className="h2" id={titleId} {...rv(".05s")}>
          {title}
        </h2>
      </div>
      {lede && (
        <p className="lede" {...rv(".1s")}>
          {lede}
        </p>
      )}
    </div>
  );
}
