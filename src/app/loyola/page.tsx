import type { Metadata } from "next";
import { PartnerLanding } from "@/components/partners/partner-landing";
import { partners } from "@/lib/partners";

export const metadata: Metadata = {
  title: "Kairos × Loyola University Maryland | Your next hire",
  description: "Build your team with skilled African talent. Founders in the Loyola University Maryland network receive 20% off eligible talent payments through Kairos.",
  alternates: { canonical: "https://kairosng.com/loyola" },
  openGraph: {
    title: "Kairos × Loyola University Maryland",
    description: "The right people for your next stage of growth. Exclusive 20% partner benefit for founders in the Loyola network.",
    url: "https://kairosng.com/loyola",
  },
};

export default function LoyolaPage() {
  return <PartnerLanding partner={partners.loyola} />;
}
