import Link from "next/link";

/**
 * Home FAQ — one source for both the visible accordion (OperatorFaq) and the
 * FAQPage JSON-LD on the home page, so the two can't drift apart. `text` is
 * the plain-text answer used in the schema; `a` is the rendered answer (same
 * words, plus links) and falls back to `text` when absent.
 */
export type HomeFaqItem = { q: string; text: string; a?: React.ReactNode };

const link = "text-brand-orange hover:underline";

export const HOME_FAQ: HomeFaqItem[] = [
  {
    q: "What is an AI voice agent for restaurants?",
    text: "It's an AI that answers your restaurant's phone in a natural voice. heytruffle's AI host books reservations, takes pickup and delivery orders into your POS, qualifies catering leads and answers questions about hours and menu, 24/7.",
  },
  {
    q: "Will it sound like a robot?",
    text: "No. You choose the voice and personality, and you can hear one yourself: call +1 (470) 200-7963. Nothing goes live on your number until you've tested it and approved it.",
    a: (
      <>
        No. You choose the voice and personality, and you can hear one
        yourself: call{" "}
        <a href="tel:+14702007963" className={link}>
          +1 (470) 200-7963
        </a>
        . Nothing goes live on your number until you&apos;ve tested it and
        approved it.
      </>
    ),
  },
  {
    q: "Will it reflect our brand?",
    text: "Yes. It's trained on your live menu, hours, policies and tone, and it reads every order and booking back to the guest before confirming.",
  },
  {
    q: "Do we have to manage it?",
    text: "No. Our customer success team updates menus and hours, reviews real calls every week and sends you a monthly report. You're never handed a dashboard to manage.",
  },
  {
    q: "How much does heytruffle cost?",
    text: "Plans are $299, $399 and $499 per month, depending on integrations and whether you need orders, reservations and catering on one line. Each plan starts with a 90-day pilot, and multi-location groups get volume pricing.",
    a: (
      <>
        Plans are $299, $399 and $499 per month, depending on integrations and
        whether you need orders, reservations and catering on one line. Each
        plan starts with a 90-day pilot, and multi-location groups get volume
        pricing.{" "}
        <Link href="/pricing/" className={link}>
          See pricing
        </Link>
        .
      </>
    ),
  },
  {
    q: "Which POS and reservation systems does it work with?",
    text: "Toast, Clover, Square, SpotOn, Aloha and Stream for orders; Resy, OpenTable and SevenRooms for reservations; plus DoorDash, Uber Eats, Grubhub, Olo, ChowNow and Flipdish.",
    a: (
      <>
        Toast, Clover, Square, SpotOn, Aloha and Stream for orders; Resy,
        OpenTable and SevenRooms for reservations; plus DoorDash, Uber Eats,
        Grubhub, Olo, ChowNow and Flipdish.{" "}
        <Link href="/integrations/" className={link}>
          See all integrations
        </Link>
        .
      </>
    ),
  },
  {
    q: "Does it answer calls in Spanish?",
    text: "Yes. Every call is bilingual, in English and Spanish, and other languages are available on request.",
  },
  {
    q: "What happens when a guest wants a person?",
    text: "The AI transfers the call to your team, and it does the same whenever it isn't sure of an answer, instead of guessing.",
  },
];
