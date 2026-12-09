"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, MotionConfig, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowLeft,
  BookOpenCheck,
  BrainCircuit,
  ChartSpline,
  Check,
  ChevronRight,
  Globe,
  KeyRound,
  Plus,
  ShieldCheck,
  Workflow,
  Wrench,
  X,
} from "lucide-react";
import NavBar from "@/components/NavBar";
import { Disclosure } from "@/components/Disclosure";
import { ContactFooter } from "@/components/ContactFooter";
import { TurnkeyStudio } from "@/components/composite/TurnkeyStudio";
import { HANDOVER_GUARANTEES, SERVICES_CATALOG } from "@/lib/services";
import { selectServiceForPlanner } from "@/lib/project-planner";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const scopes = SERVICES_CATALOG.flatMap((category) => category.items);

const categoryIcons: Record<string, typeof Globe> = {
  launch: Globe,
  operations: Workflow,
  ai: BrainCircuit,
  data: ChartSpline,
  improve: Wrench,
};

const guaranteeIcons: Record<string, typeof ShieldCheck> = {
  KeyRound,
  BookOpenCheck,
  ShieldCheck,
};

const emptySubscribe = () => () => {};
function subscribeReducedMotion(cb: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", cb);
  return () => media.removeEventListener("change", cb);
}

export function ServicesPageView() {
  const motionReduced = useReducedMotion();
  const osReduced = useSyncExternalStore(
    typeof window !== "undefined" ? subscribeReducedMotion : emptySubscribe,
    () => (typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false),
    () => false
  );
  const reduced = Boolean(motionReduced || osReduced);

  const [selected, setSelected] = useState<string[]>([]);
  const [active, setActive] = useState(SERVICES_CATALOG[0].id);
  const [feedback, setFeedback] = useState("");

  const category = SERVICES_CATALOG.find((item) => item.id === active);
  const chosen = scopes.filter((item) => selected.includes(item.id));

  const toggle = (item: (typeof scopes)[number]) => {
    const removing = selected.includes(item.id);
    if (removing) setSelected((previous) => previous.filter((id) => id !== item.id));
    else {
      setSelected((previous) => (previous.includes(item.id) ? previous : [...previous, item.id]));
      selectServiceForPlanner(item.id);
    }
    setFeedback(`${item.title} ${removing ? "removed from" : "added to"} your brief.`);
  };

  return (
    <MotionConfig reducedMotion={reduced ? "always" : "user"} transition={{ duration: 0.2, ease }}>
      <div id="top" className="portfolio-editorial" data-reduced={String(reduced)}>
        <a className="portfolio-skip" href="#services-main">
          Skip to content
        </a>
        <NavBar activeSection="/services" />

        <main id="services-main" tabIndex={-1} className="pt-28 sm:pt-32">
          <div className="site-wrap border-b border-[var(--border)] pb-8">
            <Link href="/" className="editorial-link">
              <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
            </Link>
            <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] md:items-end">
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Client services &amp; scope planner.
              </h1>
              <p className="max-w-[50ch] text-pretty text-base leading-relaxed text-[var(--muted)]">
                Power BI reporting, practical AI search, workflow automation, and web portals. Pick an area below or jump straight to the brief form.
              </p>
            </div>
          </div>

          <section id="services" tabIndex={-1} className="portfolio-section editorial-services">
            <h2 className="sr-only">Service categories and scopes</h2>
            <div className="site-wrap">
              <div className="editorial-catalogue">
                <div className="editorial-categories" role="group" aria-label="Service categories">
                  {SERVICES_CATALOG.map((item) => {
                    const Icon = categoryIcons[item.id] || Globe;
                    const isActive = active === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActive(item.id)}
                      >
                        {isActive && (
                          <motion.span
                            className="category-rule"
                            layoutId="category-rule"
                            aria-hidden="true"
                            transition={{ duration: reduced ? 0 : 0.2, ease }}
                          />
                        )}
                        <span className="category-label">
                          <Icon size={17} aria-hidden="true" />
                          <span>{item.shortTitle}</span>
                        </span>
                        <ChevronRight size={15} aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <div>
                  <AnimatePresence mode="wait">
                    {category && (
                      <motion.div
                        key={category.id}
                        initial={reduced ? false : { opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduced ? undefined : { opacity: 0, y: -5 }}
                        transition={{ duration: reduced ? 0 : 0.16, ease }}
                      >
                        <p className="catalogue-summary">{category.summary}</p>
                        {category.items.map((item) => {
                          const on = selected.includes(item.id);
                          return (
                            <article key={item.id} className="editorial-service" data-selected={on}>
                              <div className="service-row-main">
                                <div>
                                  <h3>{item.title}</h3>
                                  <p>{item.tagline}</p>
                                </div>
                                <button
                                  type="button"
                                  className="scope-add"
                                  aria-pressed={on}
                                  onClick={() => toggle(item)}
                                >
                                  {on ? (
                                    <Check size={16} aria-hidden="true" />
                                  ) : (
                                    <Plus size={16} aria-hidden="true" />
                                  )}
                                  <span>{on ? "Added" : "Add"}</span>
                                </button>
                              </div>
                              <Disclosure
                                label="Scope & deliverables"
                                reduced={reduced}
                                id={`scope-${item.id}`}
                              >
                                <div className="scope-copy">
                                  <p>{item.description}</p>
                                  <p>{item.businessImpact}</p>
                                  <ul>
                                    {item.deliverables.map((line) => (
                                      <li key={line}>{line}</li>
                                    ))}
                                  </ul>
                                  <p className="scope-terms">
                                    {item.scopeType} · Agreed before starting.
                                  </p>
                                </div>
                              </Disclosure>
                            </article>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="selection-summary">
                    <div>
                      <h3>
                        Your brief <span className="brief-count">{chosen.length}</span>
                      </h3>
                      {chosen.length ? (
                        <ul>
                          {chosen.map((item) => (
                            <li key={item.id}>
                              <span>{item.title}</span>
                              <button
                                type="button"
                                aria-label={`Remove ${item.title} from brief`}
                                onClick={() => toggle(item)}
                              >
                                <X size={16} aria-hidden="true" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-pretty">Optional: add items above or describe your goal directly{"\u00A0"}below.</p>
                      )}
                    </div>
                    <a className="editorial-link" href="#studio">
                      Go to brief <ArrowDown size={16} aria-hidden="true" />
                    </a>
                  </div>
                  <p role="status" className="selection-status">
                    {feedback}
                  </p>
                </div>
              </div>

              <div className="handover-guarantees">
                {HANDOVER_GUARANTEES.map((item) => {
                  const Icon = guaranteeIcons[item.iconName] || ShieldCheck;
                  return (
                    <div key={item.title}>
                      <h3>
                        <Icon size={17} aria-hidden="true" />
                        <span>{item.title}</span>
                      </h3>
                      <p>{item.description}</p>
                      <p className="scope-terms">{item.scopeTerms}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          <TurnkeyStudio selected={selected} setSelected={setSelected} />
        </main>

        <ContactFooter variant="services" reduced={reduced} />
      </div>
    </MotionConfig>
  );
}
