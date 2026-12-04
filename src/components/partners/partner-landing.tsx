"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BriefcaseBusiness, Handshake, MessageCircle, Quote, Users, X } from "lucide-react";
import { TalentPricing } from "@/components/pricing/talent-pricing";
import { useBusinessInquiry } from "@/components/providers/business-inquiry-provider";
import { reviews } from "@/lib/reviews";
import { rememberPartnerReferral } from "@/lib/partner-referral";
import type { Partner } from "@/lib/partners";
import styles from "./partner-landing.module.css";

const services = [
  { icon: BriefcaseBusiness, title: "Find your next hire", copy: "Tell us what your team needs. We’ll help you find talent suited to the role and your business." },
  { icon: Users, title: "Grow your team", copy: "Bring in the people you need as your priorities evolve." },
  { icon: MessageCircle, title: "Get support along the way", copy: "Work with Kairos to understand your options, vision, and hiring goals, and move your company forward." },
];

export function PartnerLanding({ partner }: { partner: Partner }) {
  const { openRequestModal } = useBusinessInquiry();
  const [bannerVisible, setBannerVisible] = useState(true);
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => rememberPartnerReferral(partner), [partner]);

  const requestTalent = () => {
    rememberPartnerReferral(partner);
    openRequestModal();
  };

  return (
    <div className={styles.page}>
      {bannerVisible && <aside className={styles.banner} aria-label="Exclusive partnership benefit">
        <div className={styles.container}>
          <span className={styles.partnership}><Handshake aria-hidden="true" /> Kairos × {partner.name}</span>
          <p>Exclusive <strong>{partner.discountPercent}% discount</strong> on talent payments for startups in the {partner.shortName} network.</p>
          <a href="#pricing">Explore your benefit</a>
          <button
            className={styles.bannerClose}
            type="button"
            aria-label="Close partnership banner"
            onClick={() => {
              setBannerVisible(false);
              titleRef.current?.focus({ preventScroll: true });
            }}
          >
            <X aria-hidden="true" />
          </button>
        </div>
      </aside>}

      <section className={`${styles.hero} ${styles.container}`} aria-labelledby="partner-title">
        <div className={styles.heroHeading}>
          <p className={styles.eyebrow}>For the builders in the {partner.shortName} network</p>
          <h1 id="partner-title" ref={titleRef} tabIndex={-1}>Your next stage of growth starts with <em>the right people.</em></h1>
        </div>
        <div className={styles.heroVisual}>
          {partner.heroLayout === "logos" ? <div className={styles.partnerLogoCard}>
            <p className={styles.logoCardLabel}>A partnership for your next chapter</p>
            <div className={styles.kairosMark}><Image src="/logo.png" alt="" width={52} height={64} /><span>Kairos<span>Nexus Global</span></span></div>
            <span className={styles.logoCardDivider} aria-hidden="true">×</span>
            <Image className={styles.partnerLogo} src={partner.heroImage.src} alt={partner.heroImage.alt} width={646} height={451} priority sizes="(max-width: 767px) 70vw, 360px" />
            <p className={styles.logoCardNote}>Skilled people.<br />Ambitious ideas.<br /><strong>More possibilities.</strong></p>
          </div> : <div className={styles.photo}>
            <Image src={partner.heroImage.src} alt={partner.heroImage.alt} fill priority sizes="(max-width: 767px) 100vw, 45vw" />
          </div>}
        </div>
        <div className={styles.heroBody}>
          <p className={styles.lead}>Find talent to move your business forward. Kairos helps startups build their teams, so founders can focus on building their companies.</p>
          <p className={styles.heroNote}>Through our partnership with {partner.name}, your company gets exclusive access to more affordable talent pricing.</p>
          <button className={styles.primary} type="button" onClick={requestTalent}>Find your next hire</button>
          <div className={styles.heroFoot}><span aria-hidden="true" /><p>Skilled African talent. Human-led matching.</p></div>
        </div>
      </section>

      {partner.community && <section className={`${styles.community} ${styles.container}`} aria-labelledby="partner-community-title">
        <p className={styles.eyebrow}>Built for founders</p>
        <div><h2 id="partner-community-title">An entrepreneurial community.<br /><em>A new hiring advantage.</em></h2><h3>{partner.community.name}</h3><p>{partner.community.description}</p><a className={styles.textLink} href={partner.community.url} target="_blank" rel="noopener noreferrer">Explore Loyola’s entrepreneurship center</a></div>
      </section>}

      <section id="about" className={`${styles.about} ${styles.container}`} aria-labelledby="about-title">
        <p className={styles.eyebrow}>Meet Kairos</p>
        <div>
          <h2 id="about-title">You’re building something ambitious. <em>Build the team to match.</em></h2>
          <div className={styles.aboutCopy}><p>Every hire matters when you’re growing.</p><p>Kairos connects businesses with skilled African talent that fits their needs. Whether you’re filling a key role or expanding your team, we help you take the next step.</p></div>
        </div>
      </section>

      <section id="services" className={`${styles.services} ${styles.container}`} aria-labelledby="services-title">
        <div className={styles.sectionHeading}><p className={styles.eyebrow}>What we offer</p><h2 id="services-title">Talent support built around <em>your business.</em></h2></div>
        <div className={styles.serviceGrid}>{services.map(({ icon: Icon, title, copy }) => <article key={title} className={styles.service}><span className={styles.serviceIcon}><Icon aria-hidden="true" /></span><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </section>

      <section id="reviews" className={styles.reviews} aria-labelledby="reviews-title">
        <div className={styles.container}>
          <div className={styles.sectionHeading}><p className={styles.eyebrow}>Their words</p><h2 id="reviews-title">Hear from teams <em>we’ve supported.</em></h2></div>
          <div className={styles.reviewGrid}>{reviews.filter((review) => review.id !== "kairos-talent-client-success").map((review) => <figure key={review.id} className={styles.review}><Quote aria-hidden="true" /><blockquote>“{review.quote}”</blockquote><figcaption><span className={styles.avatar} aria-hidden="true">{review.initials}</span><span><strong>{review.name}</strong><span>{review.company}</span></span><span className={styles.reviewService}>{review.service}</span></figcaption></figure>)}</div>
          <Link className={styles.textLink} href="/reviews">More experiences with Kairos</Link>
        </div>
      </section>

      <section id="pricing" className={`${styles.partnerRates} ${styles.container}`} aria-labelledby="pricing-title">
        <div className={styles.partnerRatesHeading}><p className={styles.eyebrow}>Your partner advantage</p><h2 id="pricing-title">Your next hire.<br /><em>With {partner.discountPercent}% off.</em></h2><p>As part of the {partner.name} network, you receive {partner.discountPercent}% off eligible talent payments. Compare standard rates with your partner prices below.</p></div>
        <TalentPricing partner={partner} onRequest={requestTalent} />
      </section>

      <section id="how-it-works" className={`${styles.steps} ${styles.container}`} aria-labelledby="steps-title">
        <div className={styles.sectionHeading}><p className={styles.eyebrow}>How to get started</p><h2 id="steps-title">Tell us who you need.<br /><em>Let’s take it from there.</em></h2></div>
        <ol className={styles.stepGrid}>
          <li><h3>Share your hiring needs.</h3><p>Tell us about your business and the role you’re looking to fill.</p></li>
          <li><h3>Explore your options.</h3><p>We’ll walk you through relevant services and pricing.</p></li>
          <li><h3>Move forward with your partner benefit.</h3><p>We’ll confirm your {partner.shortName} discount and apply it as needed.</p></li>
        </ol>
      </section>

      <section className={styles.finalWrap} aria-labelledby="final-title"><div className={`${styles.final} ${styles.container}`}><div><p className={styles.eyebrow}>Your next chapter</p><h2 id="final-title">Ready to build<br /><em>your next chapter?</em></h2><p>Let’s find the people who can help you get there.</p></div><div className={styles.finalActions}><button className={styles.primary} type="button" onClick={requestTalent}>Talk to Kairos</button><p>Referred through {partner.name}?<br />Your partner benefit starts here.</p></div></div></section>
    </div>
  );
}
