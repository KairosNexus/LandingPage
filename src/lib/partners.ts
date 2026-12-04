export interface Partner {
  slug: string;
  name: string;
  shortName: string;
  discountPercent: number;
  heroImage: { src: string; alt: string };
  heroLayout?: "logos";
  community?: { name: string; description: string; url: string };
}

// Add future partners here, then render PartnerLanding from their route.
// These are marketing terms; eligibility is confirmed with each quote.
export const partners: Record<string, Partner> = {
  nextgenvp: {
    slug: "nextgenvp",
    name: "NextGen Venture Partners",
    shortName: "NextGen",
    discountPercent: 20,
    heroImage: {
      src: "/nextgen-partnership-hero-v2.png",
      alt: "Kairos Nexus Global and NextGen Venture Partners partnership. Kairos partners with NextGen to bring the future of hiring closer to companies in the partners’ network.",
    },
  },
  loyola: {
    slug: "loyola",
    name: "Loyola University Maryland",
    shortName: "Loyola",
    discountPercent: 20,
    heroLayout: "logos",
    heroImage: {
      src: "/partners/loyola-primary-centered-green.png",
      alt: "Loyola University Maryland official green university logo",
    },
    community: {
      name: "Simon Center for Innovation & Entrepreneurship",
      description: "Loyola’s Simon Center for Innovation & Entrepreneurship supports innovation on campus and across Baltimore. Through education, hands-on experiences, and creative experimentation, the Center helps entrepreneurial ideas take their next step. Kairos helps founders in the Loyola network find the skilled African talent to move their businesses forward.",
      url: "https://www.loyola.edu/department/center-innovation-entrepreneurship/about/",
    },
  },
};

export function getPartnerForPath(pathname: string): Partner | undefined {
  const slug = pathname.replace(/^\/+|\/+$/g, "");
  return Object.hasOwn(partners, slug) ? partners[slug] : undefined;
}
