"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Copy, Loader2, Mail, MessageCircle, RotateCcw, Send } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { SERVICES_CATALOG } from "@/lib/services";
import { emailDraft, whatsappDraft, WHATSAPP_URL } from "@/lib/contact";
import { estimateAutomation } from "@/lib/estimate";
import { projectSelectionEvent } from "@/lib/project-planner";
import { spatialSpring } from "@/lib/motion";
import { Disclosure } from "@/components/Disclosure";
import { trackPortfolioEvent } from "@/lib/telemetry";
import type { Dispatch, SetStateAction } from "react";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const tracks = SERVICES_CATALOG.flatMap((pillar) => pillar.items.map((item) => ({ ...item, category: pillar.shortTitle, needId: pillar.id })));
const timelines = ["Help me decide", "A new build", "An improvement to an existing system", "Ongoing development or support"];
const number = new Intl.NumberFormat("en-AE", { maximumFractionDigits: 0 });

function RangeField({ id, label, value, max, step = 1, display, onChange }: {
  id: string; label: string; value: number; max: number; step?: number; display: string; onChange: (value: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium">{label}</label>
        <output htmlFor={id} className="text-sm font-semibold tabular-nums text-[var(--accent)]">{display}</output>
      </div>
      <input id={id} name={id} type="range" min={0} max={max} step={step} value={value} aria-valuetext={display} onChange={(event) => onChange(Number(event.target.value))} className="min-h-11 w-full accent-[var(--primary)]" />
    </div>
  );
}

export function TurnkeyStudio({ selected, setSelected }: { selected: string[]; setSelected: Dispatch<SetStateAction<string[]>> }) {
  const reduced = useReducedMotion() ?? false;
  const [activeTab, setActiveTab] = useState<"scope" | "estimate">("scope");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [briefOpen, setBriefOpen] = useState(false);
  const [timeline, setTimeline] = useState(timelines[0]);
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [notes, setNotes] = useState("");
  const [existingTools, setExistingTools] = useState("");
  const [deadline, setDeadline] = useState("");
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [submitError, setSubmitError] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [copyStatus, setCopyStatus] = useState<"idle" | "copying" | "success" | "error">("idle");
  const [copiedText, setCopiedText] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [currency, setCurrency] = useState("AED");
  const [hours, setHours] = useState(14);
  const [hourlyValue, setHourlyValue] = useState(100);
  const [automationPercent, setAutomationPercent] = useState(60);
  const [upfrontCost, setUpfrontCost] = useState(7500);
  const [runningCost, setRunningCost] = useState(200);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  useEffect(() => {
    const handleSelection = (event: Event) => {
      const id = (event as CustomEvent<string>).detail;
      if (!tracks.some((track) => track.id === id)) return;
      setSelected((previous) => previous.includes(id) ? previous : [...previous, id]);
      setActiveTab("scope");
      setBriefOpen(false);
    };
    window.addEventListener(projectSelectionEvent, handleSelection);
    return () => window.removeEventListener(projectSelectionEvent, handleSelection);
  }, [setSelected]);

  const chosen = tracks.filter((track) => selected.includes(track.id));
  const needs = SERVICES_CATALOG.filter((need) => selectedNeeds.includes(need.id) || chosen.some((track) => track.needId === need.id));
  const message = [
    "Hi Razim, I'd like to discuss a project.",
    company.trim() ? `Name / company: ${company.trim()}` : "",
    contact.trim() ? `Contact: ${contact.trim()}` : "",
    needs.length ? `What I want to achieve:\n${needs.map((need) => `- ${need.shortTitle}`).join("\n")}` : "I'd like help defining the scope.",
    chosen.length ? `Services I'd like to discuss:\n${chosen.map((track) => `- ${track.title}`).join("\n")}` : "",
    `Starting point: ${timeline}`,
    existingTools.trim() ? `Current tools / setup: ${existingTools.trim()}` : "",
    deadline.trim() ? `Target date: ${deadline.trim()}` : "",
    notes.trim() ? `What I need:\n${notes.trim()}` : "",
  ].filter(Boolean).join("\n\n");
  const hasProjectContext = chosen.length > 0 || needs.length > 0 || [company, contact, notes, existingTools, deadline].some((value) => value.trim()) || timeline !== timelines[0];

  const clearBrief = () => {
    setSelected([]);
    setSelectedNeeds([]);
    setTimeline(timelines[0]);
    setCompany("");
    setContact("");
    setNotes("");
    setExistingTools("");
    setDeadline("");
    setSubmitStatus("idle");
    setSubmitError("");
    setCopyStatus("idle");
  };

  const copy = async () => {
    setCopyStatus("copying");
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(message);
      setCopiedText(message);
      setCopyStatus("success");
      timer.current = setTimeout(() => setCopyStatus("idle"), 3000);
    } catch {
      setCopyStatus("error");
    }
  };

  const submitInquiry = async () => {
    if (!contact.trim() && !notes.trim() && chosen.length === 0) {
      setSubmitError("Please share an email/phone number, a brief note, or select at least one service.");
      setSubmitStatus("error");
      return;
    }
    setSubmitStatus("submitting");
    setSubmitError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: company,
          contact,
          notes,
          needs: needs.map((n) => n.shortTitle),
          services: chosen.map((c) => c.title),
          timeline,
          tools: existingTools,
          deadline,
          source: "Project Planner",
          hp: honeypot,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError(data.error || "Unable to send inquiry. Please reach out via WhatsApp or email directly.");
        setSubmitStatus("error");
        return;
      }
      setSubmitStatus("success");
      trackPortfolioEvent("brief_submitted", { servicesCount: chosen.length });
    } catch {
      setSubmitError("Network connection error. Please use WhatsApp or your local email app.");
      setSubmitStatus("error");
    }
  };

  const result = estimateAutomation({ weeklyHours: hours, hourlyValue, automationPercent, upfrontCost, monthlyRunningCost: runningCost });
  const money = (value: number) => new Intl.NumberFormat("en-AE", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
  const payback = result.paybackMonths === null ? "No modeled payback" : result.paybackMonths === 0 ? "No upfront cost" : result.paybackMonths < 0.1 ? "Under 0.1 months" : `${result.paybackMonths.toFixed(1)} months`;
  const copied = copyStatus === "success" && copiedText === message;

  return (
    <section id="studio" aria-labelledby="studio-title" tabIndex={-1} className="portfolio-section">
      <div className={`site-wrap planner-layout ${activeTab === "estimate" ? "planner-estimating" : ""}`}>
        <div className="planner-intro">
          <div className="max-w-2xl">
            <h2 id="studio-title" className="section-title">Start with the problem or the idea.</h2>
            <p className="mt-4 text-pretty text-base leading-relaxed text-[var(--muted)]">{chosen.length ? "Your service selection is ready. Add a short note below, or jump straight to WhatsApp." : "Describe what needs to change. Share a brief note here, or open optional scoping tools if you already have details\u00A0in\u00A0mind."}</p>
          </div>
          <a href={hasProjectContext ? whatsappDraft(message) : WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="text-action mt-6 text-[var(--accent)]"><MessageCircle size={18} aria-hidden="true" /> {hasProjectContext ? "Discuss on WhatsApp" : "Just chat on WhatsApp"} <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
        <div className="planner-panel">
        {chosen.length > 0 && (
          <div className="mb-7 border-y border-[var(--border)] py-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base font-semibold">Services to discuss ({chosen.length})</h3>
              <button type="button" onClick={clearBrief} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
                <RotateCcw size={13} aria-hidden="true" /> Clear brief
              </button>
            </div>
            <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
              {chosen.map((track) => (
                <li key={track.id} className="flex min-w-0 items-center gap-3 text-sm">
                  <span>{track.title}</span>
                  <button type="button" onClick={() => setSelected((previous) => previous.filter((id) => id !== track.id))} aria-label={`Remove ${track.title}`} className="min-h-11 shrink-0 px-2 font-semibold text-[var(--accent)]">Remove</button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div role="group" aria-label="Project planning tools" className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
          <div className="flex flex-wrap gap-2">
            {([{ id: "scope", label: "Project planner" }, { id: "estimate", label: "Time-value estimate" }] as const).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls={`tool-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    trackPortfolioEvent("studio_tab", { tab: tab.id });
                  }}
                  className={`relative min-h-12 rounded-lg px-4 text-sm font-semibold transition-colors ${
                    isActive ? "text-[var(--on-primary)]" : "bg-[var(--surface-hover)] text-[var(--muted)] hover:text-[var(--foreground)]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="studio-active-tab"
                      className="absolute inset-0 rounded-lg bg-[var(--primary)]"
                      transition={reduced ? { duration: 0 } : spatialSpring}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
          {hasProjectContext && chosen.length === 0 && (
            <button type="button" onClick={clearBrief} className="inline-flex min-h-11 items-center gap-1.5 px-2 text-xs font-medium text-[var(--muted)] transition-colors hover:text-[var(--foreground)]">
              <RotateCcw size={13} aria-hidden="true" /> Reset draft
            </button>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {activeTab === "scope" ? (
            <motion.div
              key="tool-scope"
              id="tool-scope"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.2, ease }}
              className="planner-scope"
            >
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">Your project note</h3>
                <p className="mt-2 text-sm text-[var(--muted)]">Add your contact info or a short note below. All scoping choices stay optional.</p>
                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <div><label htmlFor="project-name" className="mb-2 block text-sm font-medium">Your name or company</label><input id="project-name" name="name" autoComplete="name" maxLength={160} value={company} onChange={(event) => setCompany(event.target.value)} placeholder="For example, Tariq / Company" className="w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3 py-3 text-base" /></div>
                  <div><label htmlFor="project-contact" className="mb-2 block text-sm font-medium">Email or phone</label><input id="project-contact" name="contact" autoComplete="off" spellCheck={false} maxLength={160} value={contact} onChange={(event) => setContact(event.target.value)} placeholder="you@company.com or +971..." className="w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3 py-3 text-base" /></div>
                  <div className="sm:col-span-2"><label htmlFor="project-notes" className="mb-2 block text-sm font-medium">The problem, idea, or result you want</label><textarea id="project-notes" name="notes" autoComplete="off" maxLength={2000} rows={4} value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Who is this for? What should they be able to do? What is difficult or missing today?" className="w-full resize-y rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3 py-3 text-base leading-relaxed" /><p className="mt-1 text-right text-xs tabular-nums text-[var(--muted)]">{notes.length}/2,000</p></div>

                  <Disclosure
                    label="Adjust goals, services & starting point (optional)"
                    id="planner-goals"
                    isOpen={briefOpen}
                    onToggle={setBriefOpen}
                    reduced={reduced}
                    className="sm:col-span-2 border-t border-[var(--border)] pt-2"
                    triggerClassName="flex min-h-11 w-full items-center justify-between gap-3 py-1 text-left text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                    iconSize={17}
                  >
                    <div className="mt-4 space-y-7 pb-2">
                      <fieldset>
                        <legend className="mb-3 text-base font-semibold">What would you like to achieve?</legend>
                        <div className="space-y-2">
                          {SERVICES_CATALOG.map((need) => {
                            const implied = chosen.some((track) => track.needId === need.id);
                            return (
                              <label
                                key={need.id}
                                className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-[var(--border)] p-3 text-sm transition-all duration-150 active:scale-[0.985] hover:border-[var(--muted)]"
                              >
                                <input
                                  type="checkbox"
                                  name="project-need"
                                  value={need.id}
                                  checked={selectedNeeds.includes(need.id) || implied}
                                  onChange={() => {
                                    if (selectedNeeds.includes(need.id) || implied) {
                                      setSelectedNeeds((previous) => previous.filter((id) => id !== need.id));
                                      setSelected((previous) => previous.filter((id) => !need.items.some((item) => item.id === id)));
                                    } else setSelectedNeeds((previous) => [...previous, need.id]);
                                  }}
                                  className="h-4 w-4 shrink-0 accent-[var(--primary)]"
                                />
                                <span>{need.shortTitle}</span>
                              </label>
                            );
                          })}
                        </div>
                        <Disclosure
                          label="Choose specific services (optional)"
                          id="planner-services"
                          className="mt-5 border-t border-[var(--border)] pt-3"
                          triggerClassName="flex min-h-11 w-full items-center justify-between gap-3 py-1 text-left text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                          reduced={reduced}
                          iconSize={17}
                        >
                          <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">Only choose these if you already have a solution in mind. Services can be combined into one scope.</p>
                          <div className="mt-4 space-y-5">
                            {SERVICES_CATALOG.map((need) => (
                              <fieldset key={need.id}>
                                <legend className="mb-2 text-sm font-semibold">{need.shortTitle}</legend>
                                <div className="space-y-1">
                                  {need.items.map((track) => (
                                    <label
                                      key={track.id}
                                      className="flex min-h-11 cursor-pointer items-center gap-3 text-sm transition-transform active:scale-[0.99]"
                                    >
                                      <input
                                        type="checkbox"
                                        name="project-area"
                                        value={track.id}
                                        checked={selected.includes(track.id)}
                                        onChange={() => setSelected((previous) => previous.includes(track.id) ? previous.filter((id) => id !== track.id) : [...previous, track.id])}
                                        className="h-4 w-4 shrink-0 accent-[var(--primary)]"
                                      />
                                      <span>{track.title}</span>
                                    </label>
                                  ))}
                                </div>
                              </fieldset>
                            ))}
                          </div>
                        </Disclosure>
                      </fieldset>
                      <fieldset>
                        <legend className="mb-3 text-base font-semibold">Where are you starting?</legend>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {timelines.map((item) => (
                            <label
                              key={item}
                              className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition-all duration-150 active:scale-[0.985] ${
                                timeline === item ? "border-[var(--primary)] bg-[var(--surface-hover)] shadow-sm" : "border-[var(--border)] hover:bg-[var(--surface-hover)]"
                              }`}
                            >
                              <input
                                type="radio"
                                name="project-plan"
                                value={item}
                                checked={timeline === item}
                                onChange={() => setTimeline(item)}
                                className="h-4 w-4 shrink-0 accent-[var(--primary)]"
                              />
                              <span>{item}</span>
                            </label>
                          ))}
                        </div>
                        <p className="mt-3 text-xs leading-relaxed text-[var(--muted)]">We work out the scope, approach, budget, and timing together before work starts.</p>
                      </fieldset>
                    </div>
                  </Disclosure>

                  <Disclosure
                    label="Add tools or timing (optional)"
                    id="planner-tools"
                    className="sm:col-span-2 border-t border-[var(--border)] pt-2"
                    triggerClassName="flex min-h-11 w-full items-center justify-between gap-3 py-1 text-left text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                    reduced={reduced}
                    iconSize={17}
                  >
                    <div className="mt-3 grid gap-5 pb-2 sm:grid-cols-2">
                      <div><label htmlFor="project-tools" className="mb-2 block text-sm font-medium">Current tools or website</label><input id="project-tools" name="tools" maxLength={300} value={existingTools} onChange={(event) => setExistingTools(event.target.value)} placeholder="For example, Excel, Power BI, a CRM, or starting fresh" className="w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3 py-3 text-base" /></div>
                      <div><label htmlFor="project-deadline" className="mb-2 block text-sm font-medium">Target date or timing</label><input id="project-deadline" name="deadline" maxLength={160} value={deadline} onChange={(event) => setDeadline(event.target.value)} placeholder="For example, this month, or flexible" className="w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3 py-3 text-base" /></div>
                    </div>
                  </Disclosure>
                </div>

                <Disclosure
                  label="Preview your message"
                  id="planner-preview"
                  className="mt-4 border-t border-[var(--border)] pt-2"
                  triggerClassName="flex min-h-11 w-full items-center justify-between gap-3 py-1 text-left text-sm font-semibold text-[var(--accent)] transition-opacity hover:opacity-80"
                  reduced={reduced}
                  iconSize={17}
                >
                  <p className="mt-2 whitespace-pre-wrap break-words rounded-lg bg-[var(--surface-hover)] p-4 text-sm leading-relaxed">{message}</p>
                </Disclosure>

                {submitStatus === "success" ? (
                  <div className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-left">
                    <div className="flex items-center gap-2 text-base font-semibold text-emerald-600 dark:text-emerald-400">
                      <Check size={20} aria-hidden="true" /> Brief delivered directly to Razim
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      Thank you{company ? `, ${company}` : ""}! Your brief has been sent to Razim&apos;s inbox. You can expect a response within 24 hours.
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button type="button" onClick={() => setSubmitStatus("idle")} className="action-secondary min-h-11 px-4 text-sm font-semibold">
                        Send another note
                      </button>
                      <a href={whatsappDraft(message)} target="_blank" rel="noopener noreferrer" className="editorial-link text-sm">
                        Follow up on WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <>
                    <input type="text" name="hp_planner" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={submitInquiry}
                        disabled={submitStatus === "submitting"}
                        className="action-primary col-span-2 flex min-h-12 items-center justify-center gap-2 text-sm font-semibold transition-transform active:scale-[0.985] disabled:opacity-60"
                      >
                        {submitStatus === "submitting" ? (
                          <>
                            <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Delivering to Razim...
                          </>
                        ) : (
                          <>
                            <Send size={18} aria-hidden="true" /> Send brief directly to Razim
                          </>
                        )}
                      </button>
                      <a href={whatsappDraft(message)} target="_blank" rel="noopener noreferrer" className="action-secondary flex min-h-11 items-center justify-center gap-2 text-sm transition-transform active:scale-[0.985]">
                        <MessageCircle size={17} aria-hidden="true" /> Review in WhatsApp
                      </a>
                      <button type="button" onClick={copy} disabled={copyStatus === "copying"} className="action-secondary flex min-h-11 items-center justify-center gap-2 text-sm transition-transform active:scale-[0.985] disabled:opacity-60">
                        {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
                        {copyStatus === "copying" ? "Copying..." : copied ? "Copied" : "Copy brief"}
                      </button>
                    </div>
                    {submitStatus === "error" && (
                      <p role="alert" className="mt-2 text-xs font-medium text-rose-500">
                        {submitError}
                      </p>
                    )}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--muted)]">
                      <span>Sends straight to Razim’s inbox.</span>
                      <a href={emailDraft(message)} className="inline-flex min-h-11 items-center gap-1.5 underline underline-offset-4 hover:text-[var(--foreground)]">
                        <Mail size={13} aria-hidden="true" /> Open in email app
                      </a>
                    </div>
                  </>
                )}
                <p role="status" aria-live="polite" className="mt-2 text-xs text-[var(--muted)]">{copied ? "Brief copied to clipboard." : copyStatus === "error" ? "Copy did not work. Select the message below and copy it manually." : ""}</p>
                {copyStatus === "error" && <div className="mt-3"><label htmlFor="manual-copy" className="mb-2 block text-sm font-medium">Message to copy</label><textarea id="manual-copy" readOnly value={message} rows={6} className="w-full rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] p-3 text-base" /></div>}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="tool-estimate"
              id="tool-estimate"
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: reduced ? 0 : 0.2, ease }}
              className="grid gap-6 lg:grid-cols-2"
            >
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
                <h3 className="text-xl font-semibold">Explore the value of time released</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">An illustrative model using your assumptions. Changing currency changes the unit; it does not convert amounts.</p>
                <div className="mt-6 space-y-4">
                  <div><label htmlFor="estimate-currency" className="mb-2 block text-sm font-medium">Currency</label><select id="estimate-currency" name="currency" value={currency} onChange={(event) => setCurrency(event.target.value)} className="min-h-12 rounded-lg border border-[var(--control-border)] bg-[var(--surface-hover)] px-3 text-base text-[var(--foreground)]"><option value="AED">AED</option><option value="USD">USD</option></select></div>
                  <RangeField id="manual-hours" label="Manual hours per week" value={hours} max={80} display={`${hours} hours`} onChange={setHours} />
                  <RangeField id="hourly-rate" label="Value per work hour" value={hourlyValue} max={500} step={5} display={money(hourlyValue)} onChange={setHourlyValue} />
                  <RangeField id="automation-rate" label="Share of work automated" value={automationPercent} max={100} step={5} display={`${automationPercent}%`} onChange={setAutomationPercent} />
                  <RangeField id="implementation-cost" label="Upfront build cost" value={upfrontCost} max={50000} step={500} display={money(upfrontCost)} onChange={setUpfrontCost} />
                  <RangeField id="running-cost" label="Monthly running & upkeep cost" value={runningCost} max={5000} step={50} display={money(runningCost)} onChange={setRunningCost} />
                </div>
              </div>
              <div className="min-w-0 rounded-xl bg-[var(--surface-hover)] p-5 md:p-6">
                <h3 className="text-xl font-semibold">Estimated annual time value</h3>
                <dl className="mt-6 divide-y divide-[var(--border)]">
                  {[
                    ["Hours released per year", `${number.format(result.annualHours)} hours`],
                    ["Value of that time", money(result.annualTimeValue)],
                    ["Annual running costs", money(runningCost * 12)],
                    ["Value after running costs", money(result.annualNetValue)],
                    ["Modeled payback", payback],
                  ].map(([label, value]) => <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-4"><dt className="text-sm text-[var(--muted)]">{label}</dt><dd className="break-words text-lg font-semibold tabular-nums">{value}</dd></div>)}
                </dl>
                <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">Assumes 52 working weeks and a constant automation rate. Time released is capacity, not guaranteed cash savings. Payback uses that time value after running costs; it is not a revenue forecast or a quote.</p>
                {result.annualNetValue <= 0 && <p className="mt-4 text-sm font-medium">At these assumptions, running costs meet or exceed the value of time released.</p>}
                <button type="button" onClick={() => setActiveTab("scope")} className="action-secondary mt-6 w-full transition-transform active:scale-[0.985]">Discuss a real scope <ArrowRight size={16} aria-hidden="true" /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
