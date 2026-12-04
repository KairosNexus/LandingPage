"use client";

import { useState } from "react";
import { Check, Clock3 } from "lucide-react";
import { hiringCapacities, talentRates, formatTalentPrice, partnerTalentPrice } from "@/lib/pricing";
import type { Partner } from "@/lib/partners";
import styles from "./pricing.module.css";

export function TalentPricing({ partner, onRequest }: { partner?: Partner; onRequest: () => void }) {
  const [selected, setSelected] = useState(1);
  return <div className={styles.comparison}>
    <div className={styles.capacityChoices} role="group" aria-label="Monthly hiring capacity">
      {hiringCapacities.map((capacity, index) => <button key={capacity.hours} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={`${styles.capacity} ${selected === index ? styles.capacitySelected : ""}`}>
        <span className={styles.capacityTop}><Clock3 aria-hidden="true" />{capacity.hours === 160 ? "Full-time · " : ""}{capacity.label}<span className={styles.selectionMark}>{selected === index && <Check aria-hidden="true" />}</span></span>
        <strong>{capacity.name}</strong><span className={styles.capacityDescription}>{capacity.description}</span>
      </button>)}
    </div>
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.srOnly}>{partner ? `${partner.shortName} prices after ${partner.discountPercent}% discount, alongside regular rates` : "Monthly talent pricing by role and capacity"}. All prices in US dollars.</caption>
        <thead><tr><th scope="col">Find your next hire<span>Choose a role. Compare your options.</span></th>{hiringCapacities.map((capacity, index) => <th key={capacity.hours} scope="col" className={`${selected === index ? styles.selectedColumn : ""} ${selected !== index ? styles.mobileHidden : ""}`}>{capacity.label}<span>{capacity.hours === 160 ? "Full-time" : "Monthly capacity"}</span></th>)}</tr></thead>
        <tbody>{talentRates.map((rate) => <tr key={rate.role}>
          <th scope="row"><strong>{rate.role}</strong><span>{rate.description}</span></th>
          {rate.prices.map((price, index) => <td key={index} className={`${selected === index ? styles.selectedColumn : ""} ${selected !== index ? styles.mobileHidden : ""}`}>
            {partner && <s className={styles.original}><span className={styles.srOnly}>Regular price </span>{formatTalentPrice(price)}</s>}
            <strong className={styles.amount}>{partner && <span className={styles.srOnly}>Partner price </span>}{formatTalentPrice(partner ? partnerTalentPrice(price, partner.discountPercent) : price)}</strong>
            <span className={styles.priceBasis}>USD / month</span>
          </td>)}
        </tr>)}</tbody>
      </table>
      <div className={styles.tableFooter}><p>{partner ? `${partner.discountPercent}% partner discount shown on eligible talent payments. Eligibility and final terms confirmed with your quote.` : "Monthly talent payments for the hours shown. Final scope and terms confirmed with your quote."}</p><button type="button" className={styles.primary} onClick={onRequest}>Discuss your hiring needs</button></div>
    </div>
    <p className={styles.tableNote}>All rates in USD. Looking for another role or a different scope? Let’s talk through what you need.</p>
  </div>;
}
