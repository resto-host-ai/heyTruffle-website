import type { Metadata } from "next";
import AssociationLandingPage from "@/components/associations/AssociationLandingPage";

// Dedicated MRLA event (was the shared discover-heytruffle event before).
const CALENDLY_URL =
  "https://calendly.com/d/dtt4-78h-m83/discover-heytruffle-mrla?utm_source=MRLA&utm_medium=partner&utm_campaign=discover_heytruffle";

const DESCRIPTION =
  "Michigan Restaurant & Lodging Association members get 50% off the heytruffle setup fee and a free call review. An AI host that answers every call, 24/7.";

export const metadata: Metadata = {
  title: "MRLA Members: 50% Off AI Phone Answering Setup | heytruffle",
  description: DESCRIPTION,
  alternates: { canonical: "/mrla/" },
  openGraph: {
    title: "MRLA Members: 50% Off AI Phone Answering Setup | heytruffle",
    description: DESCRIPTION,
    url: "https://heytruffle.ai/mrla/",
  },
};

export default function MrlaPage() {
  return (
    <AssociationLandingPage
      abbr="MRLA"
      calendlyUrl={CALENDLY_URL}
      fullName="Michigan Restaurant and Lodging Association"
      badgeSrc="/images/mrla-badge.png"
      badgeWidth={294}
      badgeHeight={435}
      badgeDisplayHeight={76}
      badgeAlt="Proud Member of the Michigan Restaurant and Lodging Association"
      memberBarText="heytruffle is a Proud Member of the Michigan Restaurant and Lodging Association. Michigan operators get a dedicated offering and a direct line to our founding team."
    />
  );
}
