"use client";

import { Check } from "lucide-react";
import { useBusinessInquiry } from "@/components/providers/business-inquiry-provider";
import { TalentPricing } from "./talent-pricing";
import styles from "./pricing.module.css";

const questions = [
  { title: "What do these prices cover?", answer: "These are monthly talent payment rates for the listed roles and hours. Share your requirements and we’ll confirm the scope, pricing, and terms in your quote." },
  { title: "Are these subscription plans?", answer: "These are talent payment rates, rather than software subscriptions. Your hiring arrangement and payment terms will be confirmed before you proceed." },
  { title: "What if I need a different role or scope?", answer: "Tell us what you’re building and who you need. We’ll discuss relevant talent and confirm pricing for your requirements." },
];

export function PricingPage() {
  const { openRequestModal } = useBusinessInquiry();
  return <div className={styles.page}>
    <section className={`${styles.hero} ${styles.container}`} aria-labelledby="pricing-title">
      <p className={styles.eyebrow}>People for your next chapter</p>
      <h1 id="pricing-title">The right talent.<br /><em>A clear starting point.</em></h1>
      <p className={styles.intro}>Build around the work you need to do. Explore skilled African talent, choose your monthly capacity, and find the right fit for your team.</p>
      <div className={styles.heroNotes}><span><Check aria-hidden="true" />Seven roles to grow with</span><span><Check aria-hidden="true" />40, 80, or 160 hours a month</span><span><Check aria-hidden="true" />Human-led matching</span></div>
    </section>
    <section className={`${styles.container} ${styles.rates}`} aria-label="Compare talent rates"><TalentPricing onRequest={openRequestModal} /></section>
    <section className={`${styles.faq} ${styles.container}`} aria-labelledby="pricing-faq"><div><p className={styles.eyebrow}>Before you get started</p><h2 id="pricing-faq">A few things<br /><em>worth knowing.</em></h2></div><div>{questions.map((question) => <details key={question.title}><summary>{question.title}<span aria-hidden="true">+</span></summary><p>{question.answer}</p></details>)}</div></section>
    <section className={styles.final}><div className={styles.container}><div><p className={styles.eyebrow}>Let’s find your fit</p><h2>Start with the role.<br /><em>We’ll help with the rest.</em></h2><p>Tell us about your priorities and the people you need.</p></div><button type="button" className={styles.primary} onClick={openRequestModal}>Find your next hire</button></div></section>
  </div>;
}
