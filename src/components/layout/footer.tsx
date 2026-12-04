"use client";

import Image from "next/image";
import Link from "next/link";
import {
  PiArrowRight,
  PiInstagramLogo,
  PiLinkedinLogo,
  PiPhone,
  PiWhatsappLogo,
  PiXLogo,
} from "react-icons/pi";
import { useIntent } from "@/components/providers/intent-provider";
import { getAppSignupUrl } from "@/lib/app-links";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_URL,
  CONTACT_WHATSAPP_URL,
  WHATSAPP_GROUP_URL,
} from "@/lib/contact-links";

export function Footer() {
  const { intent } = useIntent();
  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/kairosnexus?igsh=ZDh3NTYyazgycXJ2",
      icon: PiInstagramLogo,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/kairosnexus/",
      icon: PiLinkedinLogo,
    },
    {
      name: "X",
      href: "https://x.com/kairos_nexus?s=21",
      icon: PiXLogo,
    },
  ];

  const sections = [
    {
      title: "Platform",
      links:
        intent === "talent"
          ? [
              {
                name: "Talent early access",
                href: getAppSignupUrl("talent"),
                external: true,
              },
              {
                name: "Platform preview",
                href: getAppSignupUrl("talent"),
                external: true,
              },
            ]
          : [
              { name: "How it works", href: "/#how-it-works" },
              {
                name: "Platform preview",
                href: getAppSignupUrl("company"),
                external: true,
              },
            ],
    },
    {
      title: "Company",
      links: [
        { name: "About us", href: "/about" },
        { name: "Pricing", href: "/pricing" },
        { name: "Reviews", href: "/reviews" },
        { name: "Security", href: "/security" },
        { name: "Contact", href: "/contact" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy notice", href: "/privacy-policy" },
        { name: "Website terms of use", href: "/terms-of-service" },
        { name: "Security & compliance", href: "/security" },
        { name: "Cookie notice", href: "/privacy-policy#section-11" },
      ],
    },
  ];

  return (
    <footer className="border-t border-black/10 bg-[#EFEFEC] dark:border-white/10 dark:bg-[#141414]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image src="/logo.png" alt="" width={40} height={40} className="h-10 w-10 object-contain" />
              <span className="text-lg font-semibold tracking-[-0.02em] text-[#171717] dark:text-[#F5F5F2]">
                Kairos Nexus Global
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#5F5F5B] dark:text-[#B7B7B2]">
              Human-led matching with skilled African professionals, building a trusted path between ambitious companies and skilled African professionals.
            </p>
            <div className="mt-5 flex flex-col items-start gap-2">
              <a
                href="mailto:info@kairosnexusglobal.com"
                className="text-sm font-semibold text-[#C00079] hover:underline dark:text-[#FEC2E8]"
              >
                info@kairosnexusglobal.com
              </a>
              <a
                href={CONTACT_PHONE_URL}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#171717] transition-colors hover:text-[#C00079] dark:text-[#F5F5F2] dark:hover:text-[#FEC2E8]"
              >
                <PiPhone aria-hidden="true" className="h-4 w-4 text-[#C00079] dark:text-[#FEC2E8]" />
                {CONTACT_PHONE_DISPLAY}
              </a>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-black/10 bg-white px-4 text-sm font-semibold text-[#171717] transition-[border-color,color,box-shadow] hover:border-[#DE028E]/40 hover:text-[#C00079] hover:shadow-md dark:border-white/10 dark:bg-[#1D1D1D] dark:text-[#F5F5F2] dark:hover:border-[#FEC2E8]/50 dark:hover:text-[#FEC2E8]"
              >
                <PiWhatsappLogo aria-hidden="true" className="h-5 w-5" />
                WhatsApp us
              </a>
              <a
                href={WHATSAPP_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#DE028E] bg-[#DE028E] px-4 text-sm font-semibold text-white transition-[background-color,box-shadow] hover:bg-[#C00079] hover:shadow-md"
              >
                <PiWhatsappLogo aria-hidden="true" className="h-5 w-5" />
                Join WhatsApp group
              </a>
            </div>
            <div className="mt-7 flex gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-[#5F5F5B] transition-[border-color,color,box-shadow] hover:border-[#DE028E]/40 hover:text-[#C00079] hover:shadow-md dark:border-white/10 dark:bg-[#1D1D1D] dark:text-[#B7B7B2] dark:hover:border-[#FEC2E8]/50 dark:hover:text-[#FEC2E8]"
                >
                  <social.icon aria-hidden="true" className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#666661] dark:text-[#B7B7B2]">
                  {section.title}
                </h3>
                <ul className="mt-6 space-y-4">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      {"external" in link && link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-[#5F5F5B] transition-colors hover:text-[#171717] dark:text-[#B7B7B2] dark:hover:text-[#F5F5F2]"
                        >
                          {link.name}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-sm text-[#5F5F5B] transition-colors hover:text-[#171717] dark:text-[#B7B7B2] dark:hover:text-[#F5F5F2]"
                        >
                          {link.name}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="kairos-glass-card mt-16 flex flex-col gap-7 rounded-[28px] border border-black/10 p-7 sm:p-9 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#DE028E]/10 text-[#C00079] dark:text-[#FEC2E8]">
              <PiLinkedinLogo aria-hidden="true" className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C00079] dark:text-[#FEC2E8]">
                LinkedIn newsletter
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em] text-[#171717] dark:text-[#F5F5F2]">
                Kairos Nexus Global Insights
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-6 text-[#5F5F5B] dark:text-[#B7B7B2]">
                {intent === "talent"
                  ? "Practical ideas on remote work, career growth, and succeeding in global opportunities."
                  : "Practical ideas on global hiring, remote work, and building high-performing teams."}
              </p>
            </div>
          </div>
          <a
            href="https://www.linkedin.com/newsletters/kairos-nexus-global-insights-7409364426522411008"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#DE028E] px-6 text-sm font-semibold text-white transition-[background-color,box-shadow] hover:bg-[#C00079] hover:shadow-lg"
          >
            Subscribe
            <PiArrowRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        <p className="mt-10 text-xs text-[#666661] dark:text-[#B7B7B2]">
          © {new Date().getFullYear()} Kairos Nexus Global. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
