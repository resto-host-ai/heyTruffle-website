/**
 * Per-post JSON-LD for blog posts that have hand-written structured data.
 * Keyed by post slug; app/blog/[slug]/page.tsx renders the graph when one
 * exists. FAQ answers mirror the "Questions Operators Ask" section of the
 * post's markdown: update both together.
 */
const SITE_URL = "https://heytruffle.ai";

function faqPage(id: string, items: [question: string, answer: string][]) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: items.map(([name, text]) => ({
      "@type": "Question",
      name,
      acceptedAnswer: { "@type": "Answer", text },
    })),
  };
}

const VOICE_AI_URL = `${SITE_URL}/blog/ai-voice-agent-for-restaurants-smarter-service/`;

export const BLOG_SCHEMA: Record<string, object> = {
  "ai-voice-agent-for-restaurants-smarter-service": {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${VOICE_AI_URL}#article`,
        headline:
          "Voice AI for Restaurants: How It Works, Where It Pays Off and Where It Doesn't",
        description:
          "Voice AI for restaurants explained: phone, drive-thru and in-store uses, what it does well, where it falls short and whether it fits your restaurant.",
        image: `${SITE_URL}/images/blog/ai-voice-agent-for-restaurants-smarter-service.webp`,
        author: { "@type": "Organization", name: "heytruffle", url: `${SITE_URL}/` },
        publisher: { "@type": "Organization", name: "heytruffle", url: `${SITE_URL}/` },
        datePublished: "2025-05-06T12:00:00+00:00",
        mainEntityOfPage: { "@type": "WebPage", "@id": VOICE_AI_URL },
        inLanguage: "en-US",
        keywords: [
          "voice ai for restaurants",
          "restaurant voice ai",
          "voice ai for my restaurant",
          "restaurant voice assistant",
        ],
        about: [{ "@type": "Thing", name: "Voice AI for restaurants" }],
      },
      faqPage(`${VOICE_AI_URL}#faq`, [
        [
          "Is voice AI the same as an AI voice agent?",
          "Voice AI is the technology: software that understands speech and talks back. An AI voice agent is a product built on it to do a job, like answering your restaurant's phone. When restaurants talk about voice AI, they usually mean an agent on the phone line or at the drive-thru.",
        ],
        [
          "Are restaurant AI phone agents real people or AI?",
          "They are AI. A good system says so in the greeting and transfers the call to your staff whenever the guest asks for a person. Disclosure is required in some places and is good practice everywhere.",
        ],
        [
          "How much does voice AI cost for a restaurant?",
          "Published prices in 2026 run from about $85 to $600 per location per month, depending on whether the plan only answers calls or also books tables and takes POS orders. Compare what's included, not just the monthly price.",
        ],
        [
          "Which POS systems work with restaurant voice AI?",
          "It depends on the vendor. heytruffle sends orders to Toast, Clover, Square, SpotOn, Aloha and Stream, with modifiers and allergies included.",
        ],
        [
          "Can voice AI take reservations in OpenTable, Resy or SevenRooms?",
          "Yes, when it's integrated. heytruffle books, changes and cancels reservations directly in OpenTable, Resy and SevenRooms.",
        ],
        [
          "How many calls is my restaurant missing?",
          "Most restaurants don't know, because phone systems count answered calls, not the ones that rang out. Pull 30 days of call logs and count unanswered calls by hour.",
        ],
        [
          "How do I measure the ROI of voice AI?",
          "Compare bookings, covers and phone-order revenue before and after launch, and subtract the monthly cost. Don't count every answered call as new revenue.",
        ],
        [
          "Does voice AI work for multi-location restaurant groups?",
          "Yes, and that's where it often pays off most: one brand voice on every line, with menus, hours and rules set per location and reporting across the group.",
        ],
        [
          "What can phone calls tell me about my menu?",
          "Every call is a record of what guests ask for: dishes you don't offer, allergy questions, portion and price questions. Voice AI turns those calls into data.",
        ],
        [
          "What are the best alternatives to Slang AI?",
          "It depends on what you need beyond reservations: phone orders into the POS, catering, bilingual calls or a team that runs the system for you.",
        ],
      ]),
    ],
  },
};
