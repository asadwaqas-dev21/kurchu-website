import Link from "next/link";
import { siteConfig } from "@/app/lib/site-config";
import { email, footerColumns } from "../data";
import { Arr, ExternalArrow, LogoMark, WhatsAppButton, inquiry } from "./ui";

/** `stickyCta` is off on /contact, where the page itself is the call to action. */
export function Footer({ stickyCta = true }: { stickyCta?: boolean }) {
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="foot-grid">
            <div className="foot-brand">
              <Link href="/" className="logo" aria-label="Kurchu — home">
                <LogoMark />
                Kurchu
              </Link>
              <p>An independent software company designing and engineering iOS, Android and cross-platform apps for founders and operating teams.</p>
              <a className="tlink" href={`mailto:${email}`}>
                {email} <ExternalArrow />
              </a>
              <address className="foot-addr">
                <a href={siteConfig.address.mapsUrl} target="_blank" rel="noopener">
                  {siteConfig.address.street}, {siteConfig.address.city}, {siteConfig.address.country}
                </a>
              </address>
            </div>
            {footerColumns.map((column) => (
              <div className="foot-col" key={column.title}>
                <h2>{column.title}</h2>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/") ? (
                        <Link href={link.href}>{link.label}</Link>
                      ) : (
                        <a href={link.href} {...(link.external ? { target: "_blank", rel: "noopener" } : {})}>
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="wordmark" aria-hidden="true">
            kurchu
          </div>
          <div className="foot-bar">
            <span>© {new Date().getFullYear()} Kurchu Software Solutions. Concept work shown is illustrative.</span>
            <nav aria-label="Legal">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
            </nav>
          </div>
        </div>
      </footer>

      {stickyCta && (
        <div className="mcta" id="mcta">
          <span>Have an app in mind?</span>
          <span className="mcta-acts">
            <WhatsAppButton iconOnly small label="WhatsApp Kurchu" />
            <a href="/contact" className="btn btn-primary btn-sm" {...inquiry()}>
              Free quote <Arr />
            </a>
          </span>
        </div>
      )}
    </>
  );
}
