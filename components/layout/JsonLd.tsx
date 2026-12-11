/**
 * Site-wide structured data (JSON-LD). Rendered once from the root layout.
 *
 * A single @graph with Organization, WebSite and SoftwareApplication nodes
 * cross-referenced by @id. Page-specific schema (the home page's WebPage,
 * Service and FAQPage; FAQPage on /faq/) lives with its own page and points
 * back here by @id rather than repeating these nodes.
 */
const SITE_URL = "https://heytruffle.ai";
const ORG_NAME = "heytruffle";
const ORG_LOGO = `${SITE_URL}/images/heytruffle-logo.svg`;

/** The three monthly plans ($299 / $399 / $499). Shared with the home page's
 *  Service node so the two price ranges can't disagree. */
export const PLAN_OFFERS = {
  "@type": "AggregateOffer",
  priceCurrency: "USD",
  lowPrice: "299",
  highPrice: "499",
  offerCount: "3",
  url: `${SITE_URL}/pricing/`,
};

export default function SiteJsonLd() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: ORG_NAME,
        url: `${SITE_URL}/`,
        description:
          "heytruffle is an AI voice agent for restaurants. Its AI host answers every call, books reservations, takes phone orders into the POS and routes catering leads, in English and Spanish, built and tuned weekly by the heytruffle team.",
        slogan: "Grow sales from the calls you already get.",
        logo: {
          "@type": "ImageObject",
          "@id": `${SITE_URL}/#logo`,
          url: ORG_LOGO,
          contentUrl: ORG_LOGO,
        },
        email: "info@heytruffle.ai",
        contactPoint: [
          {
            "@type": "ContactPoint",
            email: "info@heytruffle.ai",
            contactType: "sales",
            areaServed: "US",
            availableLanguage: ["English", "Spanish"],
          },
        ],
        areaServed: { "@type": "Country", name: "United States" },
        knowsAbout: [
          "AI voice agent for restaurants",
          "AI phone answering for restaurants",
          "Restaurant reservations",
          "Restaurant phone ordering",
          "Restaurant catering inquiries",
        ],
        memberOf: [
          { "@type": "Organization", name: "Illinois Restaurant Association" },
          { "@type": "Organization", name: "Florida Restaurant & Lodging Association" },
          { "@type": "Organization", name: "Michigan Restaurant & Lodging Association" },
        ],
        parentOrganization: {
          "@type": "Organization",
          name: "Resto Experience",
          url: "https://restoexperience.com",
        },
        sameAs: [
          "https://www.linkedin.com/company/heytruffle.ai/",
          "https://www.instagram.com/heytruffle.ai",
          "https://www.youtube.com/@heytruffle",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: ORG_NAME,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en-US",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: ORG_NAME,
        url: `${SITE_URL}/`,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "AI voice agent for restaurants",
        operatingSystem: "Web",
        description:
          "AI voice agent for restaurants that answers every call, books reservations in Resy, OpenTable and SevenRooms, sends phone orders to Toast, Square and Clover, and routes catering leads, in English and Spanish.",
        featureList: [
          "24/7 AI phone answering",
          "Reservations booked, changed and cancelled in Resy, OpenTable and SevenRooms",
          "Pickup and delivery orders sent to the POS with modifiers and allergies",
          "Payment links by text",
          "Catering and private event lead routing",
          "English and Spanish on every call",
          "Transfer to staff on request",
        ],
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: PLAN_OFFERS,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }}
    />
  );
}
