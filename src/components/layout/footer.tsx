import Image from "next/image";
import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  TwitterIcon,
} from "@/components/common/social-icons";

const quickLinks = [
  { label: "Featured Collection", href: "#properties" },
  { label: "Lagos Portfolio", href: "#locations" },
  { label: "Owerri Estates", href: "#locations" },
  { label: "Verification Services", href: "#trust" },
  { label: "Contact Specialist", href: "#contact" },
];

const socialLinks = [
  { label: "Facebook", href: siteConfig.social.facebook, icon: FacebookIcon },
  { label: "Instagram", href: siteConfig.social.instagram, icon: InstagramIcon },
  { label: "Twitter", href: siteConfig.social.twitter, icon: TwitterIcon },
  { label: "LinkedIn", href: siteConfig.social.linkedin, icon: LinkedinIcon },
];

export function Footer() {
  return (
    <footer className="w-full rounded-t-3xl border-t border-outline-variant/30 bg-inverse-surface px-5 py-16 text-surface md:px-8 lg:px-margin-desktop">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 pb-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-gutter">
        <div>
          <Image
            src="/images/logo-mark-dark.svg"
            alt="Peter O.U Real Estate"
            width={56}
            height={56}
            className="mb-5 h-10 w-10"
          />
          <p className="mb-6 font-body text-sm text-surface-variant/80">
            Curating Nigeria&apos;s most prestigious architectural collections in Lagos and
            Owerri.
          </p>
          <div className="flex gap-3">
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/5 transition-all hover:bg-brand-secondary hover:text-on-brand-secondary"
              >
                <Icon className="h-4.5 w-4.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-5 font-display text-lg font-semibold text-primary-fixed-dim">
            Quick Links
          </h4>
          <ul className="space-y-3.5 font-body text-sm text-surface-variant/80">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="inline-block transition-all duration-200 hover:translate-x-1 hover:text-primary-fixed-dim"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-display text-lg font-semibold text-primary-fixed-dim">
            Contact &amp; Hours
          </h4>
          <div className="space-y-3.5 font-body text-sm text-surface-variant/80">
            {siteConfig.addresses.map((address) => (
              <p key={address.label} className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand-secondary" />
                <span>
                  <span className="block font-semibold text-surface">{address.label}</span>
                  {address.line}
                </span>
              </p>
            ))}
            <a href={siteConfig.phoneHref} className="flex items-center gap-3">
              <Phone className="h-4.5 w-4.5 shrink-0 text-brand-secondary" />
              {siteConfig.phone}
            </a>
            <div className="pt-2">
              {siteConfig.workingHours.map((row) => (
                <div key={row.day} className="flex justify-between gap-4 py-0.5 text-xs">
                  <span>{row.day}</span>
                  <span className="text-surface/90">{row.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <h4 className="mb-5 font-display text-lg font-semibold text-primary-fixed-dim">
            Newsletter
          </h4>
          <p className="mb-4 font-body text-sm text-surface-variant/80">
            Receive market insights and exclusive off-plan deals.
          </p>
          <NewsletterForm variant="dark" />
        </div>
      </div>

      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 border-t border-white/10 pt-8 text-center md:flex-row md:justify-between md:text-left">
        <p className="font-body text-xs text-surface-variant/50">
          © {new Date().getFullYear()} Peter O.U Real Estate. Curating Architectural Excellence.
        </p>
        <div className="flex gap-6 text-xs font-semibold text-surface-variant/50">
          <a href="#" className="transition-colors hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="transition-colors hover:text-white">
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
}
