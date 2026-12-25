"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { USER_DATA } from "@/lib/data";

const groups = [
  {
    title: "Business & operations analysis",
    tools: USER_DATA.skills.business,
    detail: "Mapping operational workflows, reconciling financial exceptions, and defining measurable requirements.",
  },
  {
    title: "BI, data, automation & platforms",
    tools: USER_DATA.skills.technical,
    detail: "Dimensional modeling, SQL reconciliation, workflow automation, private document search, and client portals.",
  },
];

export default function SkillsGrid() {
  const [open, setOpen] = useState(true);

  return (
    <section id="skills" tabIndex={-1} className="pb-12 md:pb-16">
      <div className="site-wrap">
        <div className="border-y border-[var(--border)] py-5" data-open={String(open)}>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="skills-panel"
            onClick={() => setOpen((prev) => !prev)}
            className="group flex min-h-12 w-full items-center justify-between gap-5 text-left"
          >
            <div>
              <h2 className="text-2xl font-semibold tracking-tight transition-colors group-hover:text-[var(--accent)]">
                Tools &amp; stack
              </h2>
              <p className="mt-2 text-sm text-[var(--muted)]">
                Business analysis, Power BI, SQL, Advanced Excel, automation, and web delivery tools.
              </p>
            </div>
            <ChevronDown
              size={20}
              className={`disclosure-chevron shrink-0 text-[var(--accent)] ${open ? "is-open" : ""}`}
              aria-hidden="true"
            />
          </button>

          <div id="skills-panel" className="disclosure-grid" aria-hidden={!open}>
            <div className="disclosure-inner" inert={!open}>
              <div className="mt-7 grid gap-x-12 gap-y-8 md:grid-cols-2">
                {groups.map((group) => (
                  <div key={group.title} className="border-t border-[var(--border)] pt-5">
                    <h3 className="text-xl font-semibold">{group.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">{group.detail}</p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {group.tools.map((tool) => (
                        <li
                          key={tool}
                          className="rounded-lg bg-[var(--surface-hover)] px-3 py-2 text-sm transition-colors duration-150 hover:bg-[var(--surface)] hover:text-[var(--foreground)]"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
