"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { IntentProvider, useIntent } from "@/components/providers/intent-provider";
import { ClientIntentModal } from "@/components/ui/client-intent-modal";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { CookieConsent } from "@/components/ui/cookie-consent";
import { BusinessInquiryProvider } from "@/components/providers/business-inquiry-provider";

import { useEffect } from "react";
import { decoratePartnerContactLink, trackPartnerVisit } from "@/lib/partner-referral";
import { usePathname } from "next/navigation";
import { getPartnerForPath } from "@/lib/partners";

function LayoutContent({ children }: { children: React.ReactNode }) {
  const { intent, setIntent, showModal, setShowModal } = useIntent();
  const pathname = usePathname();
  useEffect(() => {
    if (!pathname.startsWith("/embed/")) void trackPartnerVisit();
  }, [pathname]);

  const isEmbedded = pathname.startsWith("/embed/");
  const isPartnerPage = Boolean(getPartnerForPath(pathname));
  const isHiringPage = isPartnerPage || pathname === "/pricing";
  useEffect(() => {
    if (isHiringPage && (intent !== "company" || showModal)) setIntent("company");
  }, [isHiringPage, intent, showModal, setIntent]);

  return (
    <div onClickCapture={(event) => {
      const anchor = event.target instanceof Element ? event.target.closest("a") : null;
      if (anchor instanceof HTMLAnchorElement) decoratePartnerContactLink(anchor);
    }} className={`min-h-screen flex flex-col bg-[var(--background)] dark:bg-black transition-colors duration-300${pathname === "/" ? " product-site-shell" : ""}`}>
      {!isEmbedded && <Header />}

      <main className="flex-1">
        {children}
      </main>

      {!isEmbedded && <Footer />}

      {!isEmbedded && <ScrollToTop />}

      {!isEmbedded && !isHiringPage && (
        <ClientIntentModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onSelect={setIntent}
        />
      )}

      {!isEmbedded && <CookieConsent />}
    </div>
  );
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <IntentProvider>
      <BusinessInquiryProvider>
        <LayoutContent>{children}</LayoutContent>
      </BusinessInquiryProvider>
    </IntentProvider>
  );
}
