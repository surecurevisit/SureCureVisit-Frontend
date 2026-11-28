import type { FAQPage, Organization, ProfilePage, WebSite, WithContext } from "schema-dts";
import { LEADERS } from "@/components/public/leadership";
import { CONTACT } from "@/components/public/contact";
import { SITE_URL, localizedPath } from "@/components/public/seo";
import type { AppLocale } from "@/i18n/routing";

/**
 * schema.org JSON-LD for search engines and AI answer engines. Only facts the site really states go in
 * here: no ratings, no review counts, no prices, no coverage areas and no opening hours. Typed with
 * Google's schema-dts so a wrong property fails the typecheck.
 */
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** JSON-LD is parsed as data, but "<" is escaped so a stray "</script>" in copy can never close the tag. */
export const jsonLdString = (data: object): string => JSON.stringify(data).replace(/</g, "\\u003c");

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}

/** Other spellings of the founder's name people search for. Same person, no new facts. */
const FOUNDER_ALTERNATE_NAMES = ["Vamsi Krishna Reddy", "P. Vamsi Krishna Reddy", "Pamulapati Vamsi Krishna"];

const person = (l: (typeof LEADERS)[number]) => ({
  "@type": "Person" as const,
  "@id": `${SITE_URL}/#person-${l.id}`,
  name: l.name,
  ...(l.id === "founder" ? { alternateName: FOUNDER_ALTERNATE_NAMES } : {}),
  jobTitle: l.role,
  description: l.summary,
  image: `${SITE_URL}${l.photo}`,
  url: l.id === "founder" ? `${SITE_URL}/en/founder` : `${SITE_URL}/en/about`,
  worksFor: { "@id": ORGANIZATION_ID },
});

/** The founder's own page: a ProfilePage about the same Person node the Organization lists as founder. */
export function founderProfileSchema(locale: AppLocale): WithContext<ProfilePage> {
  const founder = LEADERS.find((l) => l.id === "founder");
  if (!founder) throw new Error("LEADERS must contain the founder");
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_URL}${localizedPath(locale, "/founder")}`,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": `${SITE_URL}/#person-founder` },
    mainEntity: person(founder),
  };
}

export function organizationSchema(description: string): WithContext<Organization> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "SureCure Visit",
    alternateName: ["SureCureVisit", "Sure Cure Visit", "SureCure Visit Healthcare", "SureCureVisit Healthcare"],
    url: SITE_URL,
    email: CONTACT.email,
    telephone: CONTACT.phoneTel,
    address: { "@type": "PostalAddress", ...CONTACT.address },
    sameAs: [CONTACT.instagramUrl],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: CONTACT.phoneTel,
        email: CONTACT.email,
        availableLanguage: ["English", "Telugu", "Hindi"],
      },
    ],
    logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/logo-full.webp`, width: "800", height: "800" },
    image: `${SITE_URL}/opengraph-image.png`,
    description,
    slogan: "Healthcare at your doorstep",
    knowsLanguage: ["en", "te", "hi"],
    founder: LEADERS.filter((l) => l.id !== "director").map(person),
    employee: LEADERS.filter((l) => l.id === "director").map(person),
  };
}

export function websiteSchema(locale: AppLocale, description: string): WithContext<WebSite> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: "SureCure Visit",
    alternateName: ["SureCureVisit", "Sure Cure Visit"],
    description,
    inLanguage: locale,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/** FAQPage. Every question and answer must also be visible on the page it is attached to. */
export function faqSchema(entries: readonly { q: string; a: string }[]): WithContext<FAQPage> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entries.map((e) => ({
      "@type": "Question" as const,
      name: e.q,
      acceptedAnswer: { "@type": "Answer" as const, text: e.a },
    })),
  };
}
