'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Loader2, Mail, MessageCircle, Send, X } from 'lucide-react';
import { emailDraft, hiringWhatsappDraft, WHATSAPP_URL } from '@/lib/contact';
import { USER_DATA } from '@/lib/data';
import { trackPortfolioEvent } from '@/lib/telemetry';

const ease = [0.16, 1, 0.3, 1];
const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

function looksLikeContact(value) {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  const digits = trimmed.replace(/[^0-9]/g, '');
  return digits.length >= 7;
}

export function QuickMessageModal({
  open,
  onClose,
  initialSource = 'Direct Message',
  inquiryType = 'hiring',
  title = 'Send a message to Razim',
  description = 'Tell me about your project, team, or role. Your message goes straight to my inbox.',
  reduced = false,
}) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const firstFieldRef = useRef(null);

  const handleClose = useCallback(() => {
    setStatus('idle');
    setErrorMessage('');
    setCopiedEmail(false);
    onClose();
  }, [onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(USER_DATA.contact.email);
      setCopiedEmail(true);
      trackPortfolioEvent('contact_fallback_click', { channel: 'copy_email', source: initialSource });
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  useEffect(() => {
    if (!open) return;
    previousFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const focusTimer = window.setTimeout(() => {
      if (firstFieldRef.current) {
        firstFieldRef.current.focus();
      } else {
        dialogRef.current?.focus();
      }
    }, 10);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(dialogRef.current.querySelectorAll(FOCUSABLE_SELECTOR));
        if (focusables.length === 0) {
          e.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [open, handleClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!looksLikeContact(contact)) {
      setErrorMessage('Please enter a valid email address or phone number (at least 7 digits) so I can reply.');
      setStatus('error');
      trackPortfolioEvent('contact_submit_error', { reason: 'validation_contact', source: initialSource });
      return;
    }
    if (!message.trim()) {
      setErrorMessage('Please include a brief note about your role or project.');
      setStatus('error');
      trackPortfolioEvent('contact_submit_error', { reason: 'validation_message', source: initialSource });
      return;
    }

    setStatus('sending');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          notes: message.trim(),
          source: initialSource,
          inquiryType,
          hp: honeypot,
        }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMessage(data.error || 'Could not send message. Please use WhatsApp or your local email app.');
        setStatus('error');
        trackPortfolioEvent('contact_submit_error', { reason: `http_${res.status}`, source: initialSource });
        return;
      }

      setStatus('success');
      trackPortfolioEvent('quick_message_sent', { source: initialSource, inquiryType });
    } catch {
      setErrorMessage('Network connection error. Please try WhatsApp or your local email app.');
      setStatus('error');
      trackPortfolioEvent('contact_submit_error', { reason: 'network', source: initialSource });
    }
  };

  const mailtoSubject =
    inquiryType === 'hiring'
      ? `Dubai Hiring Inquiry${name ? ` — ${name}` : ''}`
      : `Inquiry from ${name || 'Portfolio Visitor'}`;
  const mailtoFallback = emailDraft(message, mailtoSubject);
  const whatsappFallback = inquiryType === 'hiring' ? hiringWhatsappDraft() : WHATSAPP_URL;

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={reduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: reduced ? 0 : 0.22, ease }}
            className="relative z-10 max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close message dialog"
              className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface-hover)] hover:text-[var(--foreground)]"
            >
              <X size={18} aria-hidden="true" />
            </button>

            {status === 'success' ? (
              <div className="py-4 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                  <Check size={24} aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-medium tracking-tight">Message delivered!</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                  Thank you{name ? `, ${name}` : ''}. Your note has been delivered directly to my inbox at{' '}
                  <span className="font-medium text-[var(--foreground)]">{USER_DATA.contact.email}</span>. I’ll reply within 24 hours.
                </p>
                <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="action-primary min-h-11 px-6 text-sm font-semibold"
                  >
                    Done
                  </button>
                  <a
                    href={whatsappFallback}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackPortfolioEvent('contact_fallback_click', { channel: 'whatsapp_success', source: initialSource })}
                    className="action-secondary min-h-11 px-6 text-sm font-semibold"
                  >
                    <MessageCircle size={16} aria-hidden="true" /> Continue on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <div>
                <h3 id="quick-modal-title" className="pr-10 text-2xl font-medium tracking-tight">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{description}</p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <input
                    type="text"
                    name="website_hp"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    aria-hidden="true"
                  />

                  <div>
                    <label htmlFor="quick-name" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Your name or company
                    </label>
                    <input
                      ref={firstFieldRef}
                      id="quick-name"
                      type="text"
                      autoComplete="name"
                      maxLength={160}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Nadia / Company"
                      className="w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3.5 py-2.5 text-base"
                    />
                  </div>

                  <div>
                    <label htmlFor="quick-contact" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Email or phone <span className="text-[var(--accent)]">*</span>
                    </label>
                    <input
                      id="quick-contact"
                      type="text"
                      required
                      autoComplete="email"
                      maxLength={160}
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="you@company.com or +971..."
                      className="w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3.5 py-2.5 text-base"
                    />
                  </div>

                  <div>
                    <label htmlFor="quick-message" className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Message <span className="text-[var(--accent)]">*</span>
                    </label>
                    <textarea
                      id="quick-message"
                      required
                      rows={4}
                      maxLength={2000}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about the role, team, or what needs to be built..."
                      className="w-full resize-y rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3.5 py-2.5 text-base leading-relaxed"
                    />
                  </div>

                  {status === 'error' && (
                    <p role="alert" className="text-xs font-medium text-rose-700 dark:text-rose-400">
                      {errorMessage}
                    </p>
                  )}

                  <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="action-primary flex min-h-12 flex-1 items-center justify-center gap-2 text-sm font-semibold transition-transform active:scale-[0.98] disabled:opacity-60"
                    >
                      {status === 'sending' ? (
                        <>
                          <Loader2 size={17} className="animate-spin" aria-hidden="true" /> Sending...
                        </>
                      ) : (
                        <>
                          <Send size={17} aria-hidden="true" /> Send message
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={handleClose}
                      className="action-secondary min-h-12 px-5 text-sm font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </form>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                  <div className="flex flex-wrap items-center gap-1">
                    <a
                      href={whatsappFallback}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackPortfolioEvent('contact_fallback_click', { channel: 'whatsapp', source: initialSource })}
                      className="inline-flex min-h-11 items-center gap-1.5 px-2 transition-colors hover:text-[var(--foreground)]"
                    >
                      <MessageCircle size={14} aria-hidden="true" /> WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-11 items-center gap-1.5 px-2 transition-colors hover:text-[var(--foreground)]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check size={14} className="text-[var(--accent)]" aria-hidden="true" /> Copied email
                        </>
                      ) : (
                        <>
                          <Copy size={14} aria-hidden="true" /> Copy email
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={mailtoFallback}
                    onClick={() => trackPortfolioEvent('contact_fallback_click', { channel: 'mailto', source: initialSource })}
                    className="inline-flex min-h-11 items-center gap-1.5 px-2 transition-colors hover:text-[var(--foreground)]"
                  >
                    <Mail size={14} aria-hidden="true" /> Open email app
                  </a>
                  <span className="sr-only" aria-live="polite">
                    {copiedEmail ? 'Email address copied to clipboard.' : ''}
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
