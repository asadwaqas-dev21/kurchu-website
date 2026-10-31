import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import JsonLd from "@/app/components/shared/JsonLd";
import { breadcrumbJsonLd, webPageJsonLd, type PageType } from "@/app/lib/jsonld";
import { breadcrumbTrail, getRoute } from "@/app/lib/routes";
import { Arr, inquiry } from "./ui";

type Props = {
  /** URL path of this page; its breadcrumb trail comes from lib/routes.ts. */
  path: string;
  eyebrow: string;
  /** One entry per heading line; the last usually holds the italic accent. */
  lines: ReactNode[];
  lede: ReactNode;
  meta: string[];
  cta: { label: string; preset?: Record<string, string | string[]> };
  secondary?: { href: string; label: string };
  /** schema.org page type, e.g. "AboutPage" or "CollectionPage" for hubs. */
  pageType?: PageType;
  lang?: string;
};

/**
 * Decorative backdrop for inner-page heroes: drifting aurora light, a dot grid and a perspective
 * floor that echoes the homepage stage. CSS only (transforms), paused under reduced motion.
 */
export function PageHeroFx() {
  return (
    <div className="hero-bg ph-fx" aria-hidden="true">
      <span className="ph-aurora a1"></span>
      <span className="ph-aurora a2"></span>
      <span className="ph-aurora a3"></span>
      <span className="ph-dots"></span>
      <span className="ph-floor"></span>
    </div>
  );
}

/** Top-of-page hero for the inner pages — the page's only <h1>. */
export function PageHero({ path, eyebrow, lines, lede, meta, cta, secondary, pageType, lang }: Props) {
  const trail = breadcrumbTrail(path);
  const updated = getRoute(path)?.lastModified;

  return (
    <section className="ph" aria-labelledby="page-title">
      <JsonLd data={breadcrumbJsonLd(path)} />
      <JsonLd data={webPageJsonLd({ path, name: trail.at(-1)?.name ?? "", type: pageType, lang, dateModified: updated })} />
      <PageHeroFx />
      <div className="wrap">
        <nav className="ph-crumb hero-fade" aria-label="Breadcrumb">
          {trail.map((crumb, i) =>
            i === trail.length - 1 ? (
              <span aria-current="page" key={crumb.path}>
                {crumb.name}
              </span>
            ) : (
              <Fragment key={crumb.path}>
                <Link href={crumb.path}>{crumb.name}</Link>
                <span aria-hidden="true">/</span>
              </Fragment>
            ),
          )}
          {updated && (
            <span className="ph-updated">
              Updated{" "}
              <time dateTime={updated}>
                {new Date(`${updated}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}
              </time>
            </span>
          )}
        </nav>
        <div className="ph-grid">
          <div>
            <span className="pill-tag hero-fade">
              <span className="dot"></span>
              {eyebrow}
            </span>
            <h1 className="h1" id="page-title">
              {/* The space between lines keeps words apart in the text Google and screen readers read;
                  the lines are display:block, so it doesn't change the layout. */}
              {lines.map((line, i) => (
                <Fragment key={i}>
                  {i > 0 && " "}
                  <span className="ln">
                    <span>{line}</span>
                  </span>
                </Fragment>
              ))}
            </h1>
          </div>
          <div className="ph-side ph-card hero-fade d2">
            <p className="lede">{lede}</p>
            <div className="hero-ctas">
              <a href="/contact" className="btn btn-primary" data-magnetic="" {...inquiry(cta.preset)}>
                {cta.label} <Arr />
              </a>
              {secondary && (
                <Link className="btn btn-ghost" href={secondary.href}>
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </div>
        <div className="hero-meta ph-meta hero-fade d3">
          {meta.map((item) => (
            <div key={item}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m5 12 5 5 9-10" />
              </svg>
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
