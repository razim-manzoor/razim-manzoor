'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenCheck,
  BrainCircuit,
  ChartSpline,
  Check,
  ChevronRight,
  Download,
  Github,
  Globe,
  KeyRound,
  Mail,
  Phone,
  Plus,
  ShieldCheck,
  Workflow,
  Wrench,
  X,
} from 'lucide-react';
import NavBar from '@/components/NavBar';
import SkillsGrid from '@/components/SkillsGrid';
import { Disclosure } from '@/components/Disclosure';
import { OlistArtifact } from '@/components/OlistArtifact';
import { DirectMailArtifact } from '@/components/DirectMailArtifact';
import { trackPortfolioEvent } from '@/lib/telemetry';
import { AudienceToggle } from '@/components/composite/AudienceToggle';
import { navigateToSection, setAudienceMode, useAudienceMode } from '@/lib/audience';
import { USER_DATA } from '@/lib/data';
import { HANDOVER_GUARANTEES, SERVICES_CATALOG } from '@/lib/services';
import { RESUME_URL, WHATSAPP_URL } from '@/lib/contact';
import { selectServiceForPlanner } from '@/lib/project-planner';
import { TurnkeyStudio } from './TurnkeyStudio';
import { QuickMessageModal } from './QuickMessageModal';
import portrait from '../../public/profilepic.jpeg';

const ease = [0.16, 1, 0.3, 1];
const scopes = SERVICES_CATALOG.flatMap(category => category.items);
const categoryIcons = {
  launch: Globe,
  operations: Workflow,
  ai: BrainCircuit,
  data: ChartSpline,
  improve: Wrench,
};
const guaranteeIcons = {
  KeyRound,
  BookOpenCheck,
  ShieldCheck,
};

const clientDeliverySteps = [
  { title: 'The agreed brief', detail: 'Understand the business goal, the people using the system, and the tools already in place. Agree the scope and what successful delivery looks like.', result: 'A clear scope' },
  { title: 'Build & review', detail: 'Review a working version early, test the important journeys, and agree the next changes together.', result: 'A reviewable build' },
  { title: 'Launch & hand over', detail: 'Deploy the agreed build, document how to use and maintain it, and walk your team through the result.', result: 'Code, access & setup notes' },
];

const hiringWorkSteps = [
  { title: 'Frame the question', detail: 'Map stakeholder processes, reconcile commercial numbers, and pinpoint the operational bottleneck before touching code or dashboards.', result: 'Clear requirements & data contract' },
  { title: 'Model, build & automate', detail: 'Structure Power BI star schemas, SQL/Python validation checks, workflow automations, or client portals around clean, auditable rules.', result: 'Verified model or working tool' },
  { title: 'Validate & hand over', detail: 'Verify DAX against SQL, pair automations with human review where needed, and document SOPs so teams operate confidently.', result: 'Audited checks & SOP documentation' },
];

const emptySubscribe = () => () => {};
function subscribeReducedMotion(cb) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', cb);
  return () => media.removeEventListener('change', cb);
}

function Opening({ mode, reduced, onClientSwitch }) {
  const hiring = mode === 'recruiter';
  return (
    <section id="home" tabIndex={-1} className="editorial-opening site-wrap" aria-labelledby="name">
      <div className="identity-line">
        <motion.h1 id="name" initial={reduced ? false : { x: -10, opacity: 0.85 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.32, ease }}>
          Razim <span>Manzoor</span><span className="identity-dot" aria-hidden="true">.</span>
        </motion.h1>
        <p className="editorial-location">
          Dubai, UAE<br />
          <span>{hiring ? 'Visit Visa · Immediate Joiner' : 'Open to roles & projects'}</span>
        </p>
      </div>
      <div className="opening-body">
        <div className="opening-copy">
          <h2>
            {hiring ? (
              <>Business analysis, BI<br /><span>&amp; operational systems.</span></>
            ) : (
              <>From business problem<br />to <span>working system.</span></>
            )}
          </h2>
          <p>
            {hiring
              ? 'MBA in Data Science & Analytics and B.Com graduate in Dubai combining commercial cost reconciliation, Power BI (DAX/SQL) reporting, and workflow automation.'
              : 'I build business systems, Power BI reporting, workflow automations, and web portals around what your operation needs.'}
          </p>
          <div className="opening-actions">
            {hiring ? (
              <>
                <a
                  className="action-primary"
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackPortfolioEvent('resume_download', { location: 'hero' })}
                >
                  <Download size={17} aria-hidden="true" /> Résumé PDF
                </a>
                <a className="editorial-link" href="#work">
                  Selected work <ArrowDown size={16} aria-hidden="true" />
                </a>
                <button type="button" onClick={onClientSwitch} className="editorial-link">
                  Need a project built? <ArrowRight size={16} aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <a className="action-primary" href="#services">
                  Explore services <ArrowDown size={17} aria-hidden="true" />
                </a>
                <a className="editorial-link" href="#work">
                  Selected work <ArrowDown size={16} aria-hidden="true" />
                </a>
                <a className="editorial-link" href="#dossier">
                  Hiring? View background <ArrowRight size={16} aria-hidden="true" />
                </a>
              </>
            )}
            {mode === 'all' && (
              <a className="editorial-link" href={RESUME_URL} target="_blank" rel="noopener noreferrer">
                Résumé PDF <Download size={16} aria-hidden="true" />
              </a>
            )}
          </div>
          <p className="opening-qualification">
            MBA in Data Science &amp; Analytics · B.Com.<br />
            {hiring ? 'Available immediately in Dubai for BA, BI & Operations roles.' : 'Business analysis, Power BI reporting & workflow automation.'}
          </p>
        </div>
        <motion.figure
          className="editorial-portrait"
          initial={reduced ? false : { y: 10, opacity: 0.9 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.36, ease }}
        >
          <div className="portrait-matte">
            <div className="ring-1 ring-inset ring-black/10">
              <Image src={portrait} alt="Razim Manzoor" priority sizes="(max-width: 700px) 280px, 336px" />
            </div>
          </div>
          <figcaption><span>Business analysis, BI &amp; automation</span></figcaption>
        </motion.figure>
      </div>
      <div className="opening-signature" aria-hidden="true">
        <motion.span className="signature-word" initial={reduced ? false : { x: -6, opacity: 0.7 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.28, ease }}>Understand.</motion.span>
        <motion.span className="signature-word" initial={reduced ? false : { x: -6, opacity: 0.7 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.28, delay: reduced ? 0 : 0.04, ease }}>Build.</motion.span>
        <motion.span className="signature-word" initial={reduced ? false : { x: -6, opacity: 0.7 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: reduced ? 0 : 0.28, delay: reduced ? 0 : 0.08, ease }}>Hand over.</motion.span>
        <motion.span className="signature-rule" initial={reduced ? false : { scaleX: 0.2 }} animate={{ scaleX: 1 }} transition={{ duration: reduced ? 0 : 0.42, ease }} />
      </div>
      <motion.div className="opening-frame-rule" aria-hidden="true" initial={reduced ? false : { scaleX: 0.2 }} animate={{ scaleX: 1 }} transition={{ duration: reduced ? 0 : 0.42, ease }} />
    </section>
  );
}

const secondaryPipelines = {
  'liquidity-ai': ['Overdue AR', 'VIP / Risk Split', 'Human Sign-Off'],
  'local-rag': ['Internal PDFs', 'BM25 + Chroma', 'Offline Q&A'],
};

function SelectedWork({ reduced }) {
  const featured = USER_DATA.projects.slice(0, 4);
  const additional = USER_DATA.projects.slice(4);

  return (
    <section id="work" tabIndex={-1} className="portfolio-section editorial-work" aria-labelledby="work-heading">
      <div className="site-wrap">
        <div className="section-heading">
          <h2 id="work-heading" className="section-title">
            Selected work<br /><span>&amp; verified systems.</span>
          </h2>
          <p className="section-description">
            Interactive BI audits, live client portals, and applied automation systems. Open interactive case studies, inspect source repositories, or launch live sites directly.
          </p>
        </div>

        <div className="work-grid">
          {featured.map(project => {
            const isInteractiveSpecimen = project.id === 'olist-bi' || project.id === 'campaign-ops';
            return (
              <article key={project.id} className="work-card">
                <div className={`work-media ${isInteractiveSpecimen ? 'is-interactive' : ''}`}>
                  {project.id === 'olist-bi' ? (
                    <OlistArtifact />
                  ) : project.id === 'campaign-ops' ? (
                    <DirectMailArtifact />
                  ) : project.previewImage ? (
                    <Image
                      src={project.previewImage}
                      alt={project.previewAlt || project.title}
                      fill
                      sizes="(max-width: 700px) 100vw, 584px"
                      className="object-cover object-top"
                    />
                  ) : null}
                </div>
                <div className="work-meta">
                  <span className="work-kind">{project.kind}</span>
                  <span className="tabular-nums">{project.metric}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="work-tech">
                  {project.tech.slice(0, 4).map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                {project.problem && (
                  <Disclosure label="Problem, build & outcome" reduced={reduced} id={`case-${project.id}`}>
                    <div className="work-case-notes">
                      <p><strong>Problem:</strong> {project.problem}</p>
                      <p><strong>Build:</strong> {project.solution}</p>
                      <p><strong>Outcome:</strong> {project.impact}</p>
                    </div>
                  </Disclosure>
                )}
                <div className="work-links">
                  {project.caseStudyHref && (
                    <Link
                      href={project.caseStudyHref}
                      className="editorial-link"
                      onClick={() => trackPortfolioEvent('case_study_open', { slug: project.id })}
                    >
                      Open case study <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                      onClick={() => trackPortfolioEvent('external_project_open', { id: project.id, target: 'live' })}
                    >
                      Visit live site <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                      onClick={() => trackPortfolioEvent('external_project_open', { id: project.id, target: 'repo' })}
                    >
                      <Github size={15} aria-hidden="true" /> View repository <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="work-secondary">
          <h3 className="work-secondary-title">Additional applied AI &amp; workflow prototypes</h3>
          <div className="work-secondary-list">
            {additional.map(project => (
              <article key={project.id} className="work-secondary-item">
                {secondaryPipelines[project.id] && (
                  <div className="work-pipeline" aria-hidden="true">
                    {secondaryPipelines[project.id].map((stage, idx, arr) => (
                      <span key={stage} className="work-pipeline-step">
                        <span className={idx === arr.length - 1 ? 'work-pipeline-end' : ''}>{stage}</span>
                        {idx < arr.length - 1 && <ArrowRight size={12} aria-hidden="true" className="work-pipeline-arrow" />}
                      </span>
                    ))}
                  </div>
                )}
                <div className="work-meta">
                  <span className="work-kind">{project.kind}</span>
                  <span className="tabular-nums">{project.metric}</span>
                </div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="work-tech">
                  {project.tech.slice(0, 4).map(item => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                {project.problem && (
                  <Disclosure label="Problem, build & outcome" reduced={reduced} id={`case-${project.id}`}>
                    <div className="work-case-notes">
                      <p><strong>Problem:</strong> {project.problem}</p>
                      <p><strong>Build:</strong> {project.solution}</p>
                      <p><strong>Outcome:</strong> {project.impact}</p>
                    </div>
                  </Disclosure>
                )}
                <div className="work-links">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                    onClick={() => trackPortfolioEvent('external_project_open', { id: project.id, target: 'linkedin' })}
                  >
                    Walkthrough on LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceIndex({ selected, setSelected, reduced }) {
  const [active, setActive] = useState(SERVICES_CATALOG[0].id);
  const [feedback, setFeedback] = useState('');
  const category = SERVICES_CATALOG.find(item => item.id === active);
  const chosen = scopes.filter(item => selected.includes(item.id));
  const toggle = item => {
    const removing = selected.includes(item.id);
    if (removing) setSelected(previous => previous.filter(id => id !== item.id));
    else selectServiceForPlanner(item.id);
    setFeedback(`${item.title} ${removing ? 'removed from' : 'added to'} your brief.`);
  };

  return (
    <section id="services" tabIndex={-1} className="portfolio-section editorial-services">
      <div className="site-wrap">
        <div className="section-heading">
          <h2 className="section-title">What needs<br /><span>to work better?</span></h2>
          <p className="section-description">Start with the problem you want to solve. Explore the scope, or combine a few areas into a brief.</p>
        </div>
        <div className="editorial-catalogue">
          <div className="editorial-categories" role="group" aria-label="Service categories">
            {SERVICES_CATALOG.map(item => {
              const Icon = categoryIcons[item.id] || Globe;
              const isActive = active === item.id;
              return (
                <button key={item.id} aria-pressed={isActive} aria-controls="service-list" onClick={() => setActive(item.id)}>
                  {isActive && <motion.span className="category-rule" layoutId="category-rule" aria-hidden="true" transition={{ duration: reduced ? 0 : 0.2, ease }} />}
                  <span className="category-label">
                    <Icon size={16} aria-hidden="true" />
                    <span>{item.shortTitle}</span>
                  </span>
                  <ChevronRight size={16} aria-hidden="true" className={isActive ? 'opacity-100' : 'opacity-45'} />
                </button>
              );
            })}
          </div>
          <div id="service-list">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={category.id}
                initial={reduced ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -5 }}
                transition={{ duration: reduced ? 0 : 0.16, ease }}
              >
                <p className="catalogue-summary">{category.summary}</p>
                {category.items.map(item => {
                  const isSelected = selected.includes(item.id);
                  return (
                    <article key={item.id} className="editorial-service" data-selected={isSelected}>
                      <div className="service-row-main">
                        <div>
                          <h3>{item.title}</h3>
                          <p>{item.tagline}</p>
                        </div>
                        <button
                          className="scope-add"
                          aria-pressed={isSelected}
                          aria-label={`${isSelected ? 'Remove' : 'Add'} ${item.title} ${isSelected ? 'from' : 'to'} brief`}
                          onClick={() => toggle(item)}
                        >
                          {isSelected ? <Check size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
                          <span>{isSelected ? 'Added' : 'Add'}</span>
                        </button>
                      </div>
                      <Disclosure label="Scope & deliverables" reduced={reduced} id={`scope-${item.id}`}>
                        <div className="scope-copy">
                          <p>{item.description}</p>
                          <p>{item.businessImpact}</p>
                          <ul>{item.deliverables.map(line => <li key={line}>{line}</li>)}</ul>
                          <p className="scope-terms">{item.scopeType} · Final scope agreed before starting.</p>
                        </div>
                      </Disclosure>
                    </article>
                  );
                })}
              </motion.div>
            </AnimatePresence>
            <div className="selection-summary">
              <div>
                <h3>
                  Your brief{' '}
                  <motion.span
                    key={chosen.length}
                    initial={reduced ? false : { scale: 1.25 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 450, damping: 25 }}
                    className="brief-count inline-block"
                  >
                    {chosen.length}
                  </motion.span>
                </h3>
                {chosen.length ? (
                  <ul>
                    <AnimatePresence initial={false}>
                      {chosen.map(item => (
                        <motion.li
                          key={item.id}
                          layout={!reduced}
                          initial={reduced ? false : { opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={reduced ? undefined : { opacity: 0, scale: 0.95 }}
                          transition={{ duration: reduced ? 0 : 0.16, ease }}
                        >
                          <span>{item.title}</span>
                          <button aria-label={`Remove ${item.title} from brief`} onClick={() => toggle(item)}>
                            <X size={16} aria-hidden="true" />
                          </button>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                ) : (
                  <p>Choose an area, or start with your own problem.</p>
                )}
              </div>
              <a className="editorial-link" href="#studio">
                {chosen.length ? 'Review your brief' : 'Help me define the project'} <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <p role="status" className="selection-status">{feedback}</p>
          </div>
        </div>
        <div className="handover-guarantees">
          {HANDOVER_GUARANTEES.map(item => {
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
  );
}

function Hiring({ reduced, onOpenMessage }) {
  return (
    <section id="dossier" tabIndex={-1} className="portfolio-section editorial-hiring">
      <div className="site-wrap">
        <div className="section-heading">
          <h2 className="section-title">Business, BI<br /><span>&amp; automation.</span></h2>
          <p className="section-description">
            An MBA in Data Science &amp; Analytics and B.Com backed by hands-on commercial reconciliation, Power BI reporting, workflow automation, and production client portals.
          </p>
        </div>
        <div className="career-layout">
          <aside className="career-summary">
            <h3>Open to the right opportunity</h3>
            <p>Available immediately in Dubai (Visit Visa) for analytical, business intelligence, operations, and automation roles where structured execution and reliable reporting matter.</p>
            <ul className="role-interests" aria-label="Roles of interest">
              {['Business analysis', 'Business intelligence (Power BI)', 'Operations & reconciliation', 'Automation & AI'].map(role => <li key={role}>{role}</li>)}
            </ul>
            <dl>
              {USER_DATA.recruiterSnapshot.map(fact => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a href={RESUME_URL} target="_blank" rel="noopener noreferrer" className="action-primary">
              <Download size={17} aria-hidden="true" /> Download résumé PDF
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="editorial-link">
              Discuss a role on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a href={`mailto:${USER_DATA.contact.email}`} onClick={(e) => { if (onOpenMessage) { e.preventDefault(); onOpenMessage(); } }} className="editorial-link">
              <Mail size={16} aria-hidden="true" /> Email me instead
            </a>
          </aside>
          <div className="career-history">
            <h3>Experience</h3>
            <div className="editorial-timeline">
              {USER_DATA.experience.map(entry => {
                const topBullets = entry.achievements.slice(0, 2);
                const extraBullets = entry.achievements.slice(2);
                return (
                  <article key={entry.id}>
                    <p className="career-period">{entry.period}</p>
                    <div>
                      <h4>{entry.role}</h4>
                      <p className="career-company">{entry.company}</p>
                      <p className="career-location">{entry.location}</p>
                      <ul className="career-bullets">
                        {topBullets.map(line => <li key={line}>{line}</li>)}
                      </ul>
                      {extraBullets.length > 0 && (
                        <Disclosure label={`More responsibilities (${extraBullets.length})`} reduced={reduced} id={`exp-${entry.id}`}>
                          <ul className="career-bullets">
                            {extraBullets.map(line => <li key={line}>{line}</li>)}
                          </ul>
                        </Disclosure>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
            <h3 className="education-title">Education</h3>
            <div className="education-list">
              {USER_DATA.education.map(entry => (
                <article key={entry.degree}>
                  <p className="career-period">{entry.year}</p>
                  <div>
                    <h4>{entry.degree}</h4>
                    <p>{entry.field}</p>
                    <p className="career-location">{entry.institution}</p>
                  </div>
                </article>
              ))}
            </div>
            <Disclosure label="Courses, certificates & recognition" reduced={reduced} id="certifications" className="career-certificates">
              <ul className="career-bullets">{USER_DATA.certifications.map(line => <li key={line}>{line}</li>)}</ul>
            </Disclosure>
            <a href={USER_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer" className="editorial-link">
              View LinkedIn profile <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Delivery({ reduced, mode }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.25 });
  const isHiring = mode === 'recruiter';
  const activeSteps = isHiring ? hiringWorkSteps : clientDeliverySteps;

  return (
    <section id="pipeline" tabIndex={-1} className="portfolio-section editorial-delivery">
      <div className="site-wrap">
        <div className="section-heading">
          <h2 className="section-title">
            {isHiring ? (
              <>Understand the work.<br />Build something verifiable.</>
            ) : (
              <>A clear path from<br />idea to handover.</>
            )}
          </h2>
          <div>
            <p className="section-description">
              {isHiring
                ? 'Whether reconciling invoices or designing a star schema, the process emphasizes data accuracy, stakeholder clarity, and maintainable handoffs.'
                : 'The process stays simple even when the system has many moving parts.'}
            </p>
            {!isHiring && (
              <p className="delivery-timing">
                Focused work typically takes 1–2 weeks; a scoped application often takes 3–4. Timing is confirmed after we understand the requirements.
              </p>
            )}
          </div>
        </div>
        <ol ref={ref} className="editorial-delivery-steps">
          {activeSteps.map((step, index) => (
            <li key={step.title}>
              <div className="delivery-marker">
                <span aria-hidden="true">{index + 1}</span>
                <motion.i
                  aria-hidden="true"
                  initial={false}
                  animate={{ scaleX: reduced || seen ? 1 : 0.25 }}
                  transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.12, ease }}
                />
              </div>
              <h3>{step.title}</h3>
              <p>{step.detail}</p>
              <div className="delivery-result">
                <Check size={16} aria-hidden="true" />
                <span>{step.result}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact({ mode, onOpenMessage }) {
  return (
    <footer id="contact" tabIndex={-1} className="editorial-contact">
      <div className="site-wrap">
        <div className="contact-heading">
          <h2>
            {mode === 'recruiter' ? (
              <>Have a role<br />in mind?</>
            ) : mode === 'client' ? (
              <>Have a project<br />in mind?</>
            ) : (
              <>Have a role<br />or project in mind?</>
            )}
          </h2>
          <p>
            {mode === 'recruiter'
              ? 'Tell me about your team, the role, and where my BA, BI, or automation background could help.'
              : 'Tell me what you are working on, what needs to change, or where I could help your team.'}
          </p>
        </div>
        <div className="editorial-contact-links">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackPortfolioEvent('whatsapp_click', { location: 'footer' })}
          >
            <span>Let’s talk<small>WhatsApp · {USER_DATA.contact.phone}</small></span>
            <ArrowUpRight size={28} aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onOpenMessage?.()}
          >
            <span>Write to me<small>{USER_DATA.contact.email}</small></span>
            <Mail size={26} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Contact and footer navigation" className="contact-secondary">
          <a href={`tel:${USER_DATA.contact.phone.replace(/[^0-9+]/g, '')}`}>
            <Phone size={15} aria-hidden="true" /> Call me
          </a>
          <a href={USER_DATA.contact.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href="#work">Selected work</a>
          <a href="#dossier">Background</a>
          <a href="#services">Services</a>
          <a href="#home">Back to top</a>
        </nav>
        <div className="contact-colophon">
          <span>Razim Manzoor · Dubai, UAE</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </footer>
  );
}

export default function EditorialPortfolio({ initialMode = 'recruiter' }) {
  const mode = useAudienceMode(initialMode);
  const motionReduced = useReducedMotion();
  const osReduced = useSyncExternalStore(
    typeof window !== 'undefined' ? subscribeReducedMotion : emptySubscribe,
    () => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false),
    () => false
  );
  const reduced = Boolean(motionReduced || osReduced);

  const [selected, setSelected] = useState([]);
  const [keyboard, setKeyboard] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  useEffect(() => {
    const ids = ['home', 'work', 'dossier', 'services', 'contact'];
    const visible = ids
      .map(id => document.getElementById(id))
      .filter(el => el && !el.closest('[hidden]'));
    if (!visible.length || typeof IntersectionObserver === 'undefined') return;

    const ratios = new Map();
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          ratios.set(`#${entry.target.id}`, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestHash = '#home';
        let bestRatio = 0;
        ratios.forEach((ratio, hash) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestHash = hash;
          }
        });
        if (bestRatio > 0) setActiveSection(bestHash);
      },
      { rootMargin: '-20% 0px -45% 0px', threshold: [0, 0.15, 0.4, 0.7] }
    );
    visible.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [mode]);

  useEffect(() => {
    let frame = 0;
    const scroll = (focus = false, instant = false) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(window.location.hash.slice(1));
        if (!target) return;
        target.scrollIntoView({ behavior: reduced || instant ? 'instant' : 'smooth', block: 'start' });
        if (focus) target.focus({ preventScroll: true });
      });
    };
    const click = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
      const hash = link?.getAttribute('href');
      if (!hash || hash === '#' || !document.getElementById(hash.slice(1))) return;
      event.preventDefault();
      navigateToSection(hash);
      scroll(true, event.detail === 0);
    };
    const history = () => scroll();
    document.addEventListener('click', click);
    window.addEventListener('popstate', history);
    window.addEventListener('hashchange', history);
    scroll();
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('click', click);
      window.removeEventListener('popstate', history);
      window.removeEventListener('hashchange', history);
    };
  }, [reduced]);

  function changeAudience(next) {
    if (!keyboard) {
      setAudienceMode(next);
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.set('view', next);
    url.hash = '';
    window.history.pushState(null, '', url);
    window.dispatchEvent(new Event('portfolio:navigate'));
    requestAnimationFrame(() => document.getElementById('audience-content')?.scrollIntoView({ behavior: 'instant', block: 'start' }));
  }

  return (
    <MotionConfig reducedMotion={reduced || keyboard ? 'always' : 'user'} transition={{ duration: 0.2, ease }}>
      <div
        className="portfolio-editorial"
        data-reduced={String(reduced)}
        data-keyboard={String(keyboard)}
        onKeyDown={() => setKeyboard(true)}
        onPointerDown={() => setKeyboard(false)}
      >
        <a className="portfolio-skip" href="#main-content">Skip to content</a>
        <NavBar activeSection={activeSection} />
        <main id="main-content" tabIndex={-1}>
          <Opening mode={mode} reduced={reduced} onClientSwitch={() => changeAudience('client')} />
          <div className="audience-bar">
            <div className="site-wrap audience-inner">
              <p>Choose what to explore</p>
              <AudienceToggle mode={mode} onChange={changeAudience} />
            </div>
          </div>
          <SelectedWork reduced={reduced || keyboard} />
          <div id="audience-content">
            <div hidden={mode === 'recruiter'} className="audience-region">
              <ServiceIndex selected={selected} setSelected={setSelected} reduced={reduced || keyboard} />
            </div>
            <div hidden={mode === 'client'} className="audience-region">
              <Hiring reduced={reduced || keyboard} onOpenMessage={() => setMessageModalOpen(true)} />
            </div>
          </div>
          <Delivery mode={mode} reduced={reduced} />
          <div hidden={mode === 'recruiter'}>
            <TurnkeyStudio selected={selected} setSelected={setSelected} />
          </div>
          <SkillsGrid />
        </main>
        <Contact mode={mode} onOpenMessage={() => setMessageModalOpen(true)} />
        <QuickMessageModal
          open={messageModalOpen}
          onClose={() => setMessageModalOpen(false)}
          reduced={reduced || keyboard}
          initialSource={mode === 'recruiter' ? 'Recruiter Inquiry' : 'Direct Message'}
          title={mode === 'recruiter' ? 'Discuss an opportunity with Razim' : 'Send a message to Razim'}
          description={
            mode === 'recruiter'
              ? 'Tell me about your team, the role, and where I could help. Your note goes straight to my inbox.'
              : 'Tell me what you are working on, what needs to change, or where I could help. Your message goes straight to my inbox.'
          }
        />
      </div>
    </MotionConfig>
  );
}
