/**
 * Global structured data injected in the root layout: the Organization and
 * WebSite nodes every page-level node (Service, BreadcrumbList, BlogPosting…)
 * points back to by `@id`.
 */
import { ORGANIZATION_ID, WEBSITE_ID, marketsAreaServed } from "@/app/lib/jsonld";
import { companySummary, technologies } from "@/app/lib/facts";
import { regions } from "@/app/lib/regions";
import { serviceLines } from "@/app/lib/services";
import { personFor, siteConfig, type AuthorId } from "@/app/lib/site-config";
import JsonLd from "./JsonLd";

export default function StructuredData() {
  // Placeholder links ("#") would be invalid sameAs values, so only real URLs are listed.
  // The Google Business Profile is listed too, so Google ties this site to the Maps listing.
  const sameAs = [...Object.values(siteConfig.social).filter((href) => href.startsWith("http")), siteConfig.address.mapsUrl];
  const people = (Object.keys(siteConfig.authors) as AuthorId[]).map(personFor);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": ORGANIZATION_ID,
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.png`,
        image: `${siteConfig.url}/opengraph-image.jpg`,
        description: companySummary,
        slogan: siteConfig.tagline,
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: siteConfig.address.street,
          addressLocality: siteConfig.address.city,
          addressRegion: siteConfig.address.region,
          addressCountry: siteConfig.address.countryCode,
        },
        geo: { "@type": "GeoCoordinates", ...siteConfig.address.geo },
        hasMap: siteConfig.address.mapsUrl,
        areaServed: marketsAreaServed(),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: siteConfig.contact.email,
          telephone: siteConfig.contact.phone,
          availableLanguage: "English",
          areaServed: regions.map((region) => region.countryCode),
        },
        knowsAbout: [...serviceLines.map((service) => service.serviceType), ...technologies],
        ...(sameAs.length > 0 && { sameAs }),
        founder: people.filter((person) => person.jobTitle === "Founder").map((person) => ({ "@id": person.schemaId })),
      },
      // Named people (article authors, founder): a real team behind the content is an E-E-A-T signal.
      ...people.map((person) => ({
        "@type": "Person",
        "@id": person.schemaId,
        name: person.name,
        jobTitle: person.jobTitle,
        image: `${siteConfig.url}${person.image}`,
        url: `${siteConfig.url}${person.profile}`,
        sameAs: [person.linkedin],
        worksFor: { "@id": ORGANIZATION_ID },
      })),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        // Google takes the site name shown in results from here; a short brand name is preferred.
        name: siteConfig.shortName,
        alternateName: [siteConfig.name, "kurchu.com"],
        url: siteConfig.url,
        inLanguage: "en",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };

  return <JsonLd data={graph} />;
}
