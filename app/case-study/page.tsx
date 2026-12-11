import type { Metadata } from "next";
import CaseStudiesList from "@/components/case-study/CaseStudiesList";

export const metadata: Metadata = {
  title: "Restaurant AI Phone Answering Case Studies | heytruffle",
  description:
    "See how restaurant groups like Rreal Tacos and Mojitos use heytruffle's AI host to answer every call, book more tables and save hours at the host stand.",
  alternates: { canonical: "/case-study/" },
};

export default function CaseStudiesPage() {
  return <CaseStudiesList />;
}
