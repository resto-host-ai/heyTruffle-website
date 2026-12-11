import type { Metadata } from "next";
import BlogIndex from "./BlogIndex";

const DESCRIPTION =
  "Guides for restaurant operators on voice AI, missed calls, phone orders, reservations and POS integrations, with data from real restaurant phone lines.";

export const metadata: Metadata = {
  title: "Restaurant Voice AI & Phone Answering Blog | heytruffle",
  description: DESCRIPTION,
  alternates: { canonical: "/blog/" },
};

export default function BlogPage() {
  return <BlogIndex />;
}
