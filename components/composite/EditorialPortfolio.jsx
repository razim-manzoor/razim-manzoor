'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, Download, Github, Mail } from 'lucide-react';
import NavBar from '@/components/NavBar';
import SkillsGrid from '@/components/SkillsGrid';
import { Disclosure } from '@/components/Disclosure';
import { OlistArtifact } from '@/components/OlistArtifact';
import { DirectMailArtifact } from '@/components/DirectMailArtifact';
import { ContactFooter } from '@/components/ContactFooter';
import { USER_DATA } from '@/lib/data';
import { hiringWhatsappDraft, RESUME_URL } from '@/lib/contact';
import { trackPortfolioEvent } from '@/lib/telemetry';
import portrait from '../../public/profilepic.jpeg';

const ease = [0.16, 1, 0.3, 1];

const emptySubscribe = () => () => {};
function subscribeReducedMotion(cb) {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  media.addEventListener('change', cb);
  return () => media.removeEventListener('change', cb);
}

function Opening({ reduced }) {
  return (
    <section id="top" tabIndex={-1} className="editorial-opening site-wrap" aria-labelledby="name">
      <div className="identity-line">
        <motion.h1
          id="name"
          initial={reduced ? false : { x: -10, opacity: 0.85 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: reduced ? 0 : 0.32, ease }}
        >
          Razim <span>Manzoor</span><span className="identity-dot" aria-hidden="true">.</span>
        </motion.h1>
        <p className="editorial-location">
          Dubai, UAE<br />
          <span>Visit Visa · Immediate Joiner</span>
        </p>
      </div>

      <div className="opening-body">
        <div className="opening-copy">
          <h2>
            Business Analysis,<br /><span>Power BI &amp; Operations.</span>
          </h2>
          <p>
            I reconcile commercial numbers, build Power BI, SQL, and Excel reports, and automate manual workflows with Python and practical AI. Based in Dubai with an MBA in Data Science and B.Com—ready to join immediately.
          </p>
          <div className="opening-actions">
            <a
              className="action-primary"
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackPortfolioEvent('resume_download', { location: 'hero' })}
            >
              <Download size={17} aria-hidden="true" /> Download résumé
            </a>
            <a className="editorial-link" href="#contact">
              Get in touch <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <p className="opening-qualification">
            MBA in Data Science &amp; Analytics · B.Com<br />
            Open to Business Analysis, BI &amp; Operations roles in Dubai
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
              <Image
                src={portrait}
                alt="Razim Manzoor"
                priority
                sizes="(max-width: 700px) 280px, 336px"
              />
            </div>
          </div>
          <figcaption>
            <span>Business Analysis · BI · Automation &amp; AI</span>
          </figcaption>
        </motion.figure>
      </div>
      <motion.div
        className="opening-frame-rule"
        aria-hidden="true"
        initial={reduced ? false : { scaleX: 0.2 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: reduced ? 0 : 0.42, ease }}
      />
    </section>
  );
}

function SelectedWork() {
  const featured = USER_DATA.projects.slice(0, 4);
  const aiWork = USER_DATA.projects.slice(4);

  return (
    <section id="work" tabIndex={-1} className="portfolio-section editorial-work" aria-labelledby="work-heading">
      <div className="site-wrap">
        <div className="section-heading">
          <h2 id="work-heading" className="section-title">
            Selected work<span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="section-description">
            Live client websites, Power BI and accounting audits, plus applied AI prototypes.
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
                <p className="work-stack-line">{project.tech.slice(0, 4).join(' · ')}</p>
                <div className="work-links">
                  {project.caseStudyHref && (
                    <Link
                      href={project.caseStudyHref}
                      className="editorial-link"
                      onClick={() => trackPortfolioEvent('case_study_open', { slug: project.slug || project.id })}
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
                      Visit site <ArrowUpRight size={15} aria-hidden="true" />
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
                      <Github size={15} aria-hidden="true" /> Repository <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="work-secondary">
          <h3 className="work-secondary-title">Applied AI prototypes</h3>
          <div className="work-secondary-list">
            {aiWork.map(project => (
              <article key={project.id} className="work-secondary-item">
                <div className="work-meta">
                  <span className="work-kind">{project.kind}</span>
                  <span className="tabular-nums">{project.metric}</span>
                </div>
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <p className="work-stack-line">{project.tech.slice(0, 4).join(' · ')}</p>
                <div className="work-links">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                    onClick={() => trackPortfolioEvent('external_project_open', { id: project.id, target: 'linkedin' })}
                  >
                    LinkedIn walkthrough <ArrowUpRight size={15} aria-hidden="true" />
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

function Hiring({ reduced, onOpenMessage }) {
  return (
    <section id="dossier" tabIndex={-1} className="portfolio-section editorial-hiring" aria-labelledby="dossier-heading">
      <div className="site-wrap">
        <div className="section-heading">
          <h2 id="dossier-heading" className="section-title">
            Background<span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="section-description">
            Open to Business Analysis, Power BI, Operations, and Automation roles in Dubai—plus client builds via{' '}
            <Link href="/services" className="underline underline-offset-4 hover:text-[var(--foreground)]">
              Services
            </Link>
            .
          </p>
        </div>

        <div className="career-layout">
          <aside className="career-summary">
            <h3>Ready to join in Dubai</h3>
            <p>
              Hands-on across Power BI modeling, SQL validation, workflow automation, and invoice reconciliation.
            </p>
            <dl>
              {USER_DATA.recruiterSnapshot.map(fact => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="action-primary"
              onClick={() => trackPortfolioEvent('resume_download', { location: 'background' })}
            >
              <Download size={17} aria-hidden="true" /> Download résumé PDF
            </a>
            <a
              href={hiringWhatsappDraft()}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
              onClick={() => trackPortfolioEvent('whatsapp_click', { location: 'background' })}
            >
              WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => {
                trackPortfolioEvent('contact_modal_open', { location: 'background' });
                onOpenMessage();
              }}
              className="editorial-link"
            >
              <Mail size={16} aria-hidden="true" /> Send an email
            </button>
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
                        {topBullets.map(line => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                      {extraBullets.length > 0 && (
                        <Disclosure
                          label={`More details (${extraBullets.length})`}
                          reduced={reduced}
                          id={`exp-${entry.id}`}
                        >
                          <ul className="career-bullets">
                            {extraBullets.map(line => (
                              <li key={line}>{line}</li>
                            ))}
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

            <Disclosure label="Certificates" reduced={reduced} id="certifications" className="career-certificates">
              <ul className="career-bullets">
                {USER_DATA.certifications.map(line => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Disclosure>

            <a
              href={USER_DATA.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
              onClick={() => trackPortfolioEvent('contact_fallback_click', { channel: 'linkedin', location: 'background' })}
            >
              LinkedIn profile <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function EditorialPortfolio() {
  const motionReduced = useReducedMotion();
  const osReduced = useSyncExternalStore(
    typeof window !== 'undefined' ? subscribeReducedMotion : emptySubscribe,
    () => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false),
    () => false
  );
  const reduced = Boolean(motionReduced || osReduced);

  const [keyboard, setKeyboard] = useState(false);
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#top');

  useEffect(() => {
    const ids = ['top', 'work', 'dossier', 'contact'];
    const els = ids.map(id => document.getElementById(id)).filter(Boolean);
    if (!els.length || typeof IntersectionObserver === 'undefined') return;

    const ratios = new Map();
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          ratios.set(`#${entry.target.id}`, entry.isIntersecting ? entry.intersectionRatio : 0);
        });
        let bestHash = '#top';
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
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion={reduced || keyboard ? 'always' : 'user'} transition={{ duration: 0.2, ease }}>
      <div
        id="portfolio-root"
        className="portfolio-editorial"
        data-reduced={String(reduced)}
        data-keyboard={String(keyboard)}
        onKeyDown={() => setKeyboard(true)}
        onPointerDown={() => setKeyboard(false)}
      >
        <a className="portfolio-skip" href="#main-content">
          Skip to content
        </a>
        <NavBar activeSection={activeSection} />
        <main id="main-content" tabIndex={-1}>
          <Opening reduced={reduced} />
          <SelectedWork />
          <Hiring reduced={reduced || keyboard} onOpenMessage={() => setMessageModalOpen(true)} />
          <SkillsGrid />
        </main>
        <ContactFooter
          variant="hiring"
          reduced={reduced || keyboard}
          modalOpen={messageModalOpen}
          onModalOpenChange={setMessageModalOpen}
        />
      </div>
    </MotionConfig>
  );
}
