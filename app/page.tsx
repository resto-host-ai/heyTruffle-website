import Hero from "@/components/home/Hero";
import TrustedBy from "@/components/home/TrustedBy";
import AiHostStory from "@/components/home/AiHostStory";
import RealRoi from "@/components/home/RealRoi";
import OperatorStories from "@/components/home/OperatorStories";
import OperatorFaq from "@/components/home/OperatorFaq";
import WhatIsSection from "@/components/home/WhatIsSection";
import HowItWorks from "@/components/home/HowItWorks";
import TeamSection from "@/components/home/TeamSection";
import Contact from "@/components/home/Contact";
import { HOME_FAQ } from "@/components/home/homeFaq";
import { PLAN_OFFERS } from "@/components/layout/JsonLd";
// Temporarily hidden from the home — re-enable when ready:
// (Pricing now renders inside TeamSection, mirroring the client's dev build.)
// import Features from "@/components/marketing/Features";
// import Partner from "@/components/marketing/Partner";
// import Integrations from "@/components/marketing/Integrations";
// import Testimonials from "@/components/marketing/Testimonials";

const SITE_URL = "https://heytruffle.ai";

/* Home-only structured data. Organization, WebSite and SoftwareApplication
   are rendered site-wide by SiteJsonLd (root layout); these nodes reference
   them by @id instead of repeating them. FAQ answers come from the same data
   as the visible FAQ section. */
const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: "AI Voice Agent for Restaurants: 24/7 Phone Answering",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#service` },
      inLanguage: "en-US",
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: "AI Voice Agent for Restaurants",
      serviceType: "AI phone answering for restaurants",
      category: "Restaurant phone answering software",
      description:
        "A managed AI voice agent for restaurants that answers every call 24/7, books, changes and cancels reservations in Resy, OpenTable and SevenRooms, sends pickup and delivery orders to the POS, and qualifies catering and private event leads.",
      provider: { "@id": `${SITE_URL}/#organization` },
      audience: {
        "@type": "BusinessAudience",
        audienceType: "Restaurants and multi-location restaurant groups",
      },
      areaServed: { "@type": "Country", name: "United States" },
      availableChannel: {
        "@type": "ServiceChannel",
        name: "Phone",
        availableLanguage: ["English", "Spanish"],
      },
      offers: PLAN_OFFERS,
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: HOME_FAQ.map(({ q, text }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text },
      })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(HOME_SCHEMA) }}
      />
      {/* Single dark canvas for the whole Hero→OperatorStories stretch — every
          section inside is transparent, so there's exactly one place that
          owns this color instead of each section re-painting it and drifting
          out of sync at the seams. */}
      <div className="bg-ink">
        <Hero />
        <TrustedBy />
        <AiHostStory />
        <RealRoi />
        <OperatorStories />
      </div>
      <OperatorFaq />
      <TeamSection />
      <Contact />
      {/* Temporarily hidden — re-enable when ready:
      <Features />
      <Partner />
      <Integrations />
      <Testimonials />
      */}
    </>
  );
}
