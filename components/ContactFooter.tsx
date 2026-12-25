"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { QuickMessageModal } from "@/components/composite/QuickMessageModal";
import { hiringWhatsappDraft, WHATSAPP_URL } from "@/lib/contact";
import { USER_DATA } from "@/lib/data";
import { trackPortfolioEvent } from "@/lib/telemetry";

interface ContactFooterProps {
  variant?: "hiring" | "services";
  sourceLabel?: string;
  reduced?: boolean;
  modalOpen?: boolean;
  onModalOpenChange?: (open: boolean) => void;
}

export function ContactFooter({
  variant = "hiring",
  sourceLabel,
  reduced = false,
  modalOpen: controlledOpen,
  onModalOpenChange,
}: ContactFooterProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const modalOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setModalOpen = (next: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(next);
    onModalOpenChange?.(next);
  };

  const resolvedSource =
    sourceLabel ?? (variant === "services" ? "Services Page" : "Portfolio Contact");
  const waHref = variant === "hiring" ? hiringWhatsappDraft() : WHATSAPP_URL;

  return (
    <>
      <footer id="contact" tabIndex={-1} className="editorial-contact">
        <div className="site-wrap">
          <div className="contact-heading">
            <h2>{variant === "services" ? <>Need help<br />with a build?</> : <>Let’s talk.</>}</h2>
            <p>
              {variant === "services"
                ? "Send a short note on what needs fixing or building, and we can agree on scope cleanly."
                : "Hiring for Business Analysis, BI, or Operations in Dubai? Message me directly on WhatsApp or email."}
            </p>
          </div>
          <div className="editorial-contact-links">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPortfolioEvent("whatsapp_click", { location: "footer", source: resolvedSource })}
            >
              <span>
                WhatsApp
                <small>{USER_DATA.contact.phone}</small>
              </span>
              <ArrowUpRight size={28} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                trackPortfolioEvent("contact_modal_open", { location: "footer", source: resolvedSource });
                setModalOpen(true);
              }}
            >
              <span>
                Send a message
                <small>{USER_DATA.contact.email}</small>
              </span>
              <Mail size={26} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Footer navigation" className="contact-secondary">
            <a
              href={`tel:${USER_DATA.contact.phone.replace(/[^0-9+]/g, "")}`}
              onClick={() => trackPortfolioEvent("contact_fallback_click", { channel: "tel", source: resolvedSource })}
            >
              <Phone size={15} aria-hidden="true" /> Call
            </a>
            <a
              href={USER_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPortfolioEvent("contact_fallback_click", { channel: "linkedin", source: resolvedSource })}
            >
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <Link href="/#work">Work</Link>
            <Link href="/#dossier">Background</Link>
            <Link href="/services">Services</Link>
            <a href="#top" className="sm:ml-auto">
              Back to top
            </a>
          </nav>
          <p className="contact-colophon">
            <span>Razim Manzoor · Dubai, UAE</span>
            <span>© {new Date().getFullYear()}</span>
          </p>
        </div>
      </footer>

      <QuickMessageModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        reduced={reduced}
        inquiryType={variant === "services" ? "project" : "hiring"}
        initialSource={resolvedSource}
        title={variant === "services" ? "Discuss a project with Razim" : "Send a message to Razim"}
        description={
          variant === "services"
            ? "Tell me what you need built or automated. Your note goes straight to my inbox."
            : "Tell me about the role, team, or problem. Your note goes straight to my inbox."
        }
      />
    </>
  );
}
