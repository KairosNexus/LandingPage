import type { Metadata } from "next";
import { PricingPage } from "@/components/pricing/pricing-page";

export const metadata: Metadata = {
  title: "Talent Pricing | Kairos Nexus Global",
  description: "Compare monthly talent rates for virtual assistants, sales, marketing, project coordination, and software engineering. Choose 40, 80, or 160 hours per month.",
  alternates: { canonical: "https://kairosng.com/pricing" },
  openGraph: { title: "The right talent. A clear starting point. | Kairos", url: "https://kairosng.com/pricing" },
};

export default function Page() { return <PricingPage />; }
