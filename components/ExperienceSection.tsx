'use client';

import { useState } from 'react';
import { ROLES, type CareerEra } from '@/data/portfolio';

const ERA_TABS: { id: CareerEra; label: string }[] = [
  { id: 'recent', label: 'AI & Advisory (2024–Present)' },
  { id: 'automation', label: 'Automation & Product (2018–2024)' },
  { id: 'sap', label: 'SAP & Early Career (1998–2018)' },
];

export default function ExperienceSection() {
  const [activeEra, setActiveEra] = useState<CareerEra>('recent');
  const eraRoles = ROLES.filter((role) => role.era === activeEra);
  const [selectedId, setSelectedId] = useState<string>(ROLES[0].id);

  const selectedRole =
    eraRoles.find((role) => role.id === selectedId) ?? eraRoles[0];

  function handleEraChange(era: CareerEra) {
    setActiveEra(era);
    const firstInEra = ROLES.find((role) => role.era === era);
    if (firstInEra) {
      setSelectedId(firstInEra.id);
    }
  }

  return (
    <section
      id="experience"
      className="section section-surface"
      aria-labelledby="experience-h"
    >
      <div className="wrap">
        <div className="section-head flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="experience-h">Work experience</h2>
            <p className="t-lead muted mt-3 max-w-[54ch]">
              Select a career period and role to review responsibilities and outcomes.
            </p>
          </div>
          <div className="era-tabs" role="tablist" aria-label="Career periods">
            {ERA_TABS.map((tab) => {
              const isSelected = activeEra === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className="era-tab"
                  onClick={() => handleEraChange(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid items-start gap-6">
          <div
            className="span-5 flex flex-col"
            role="listbox"
            aria-label="Roles in selected period"
          >
            {eraRoles.map((role) => {
              const isActive = selectedRole.id === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => setSelectedId(role.id)}
                  className={`text-left px-4 py-3.5 border-t border-[var(--line)] last:border-b transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[var(--bg)] border-l-2 border-l-[var(--accent)]'
                      : 'bg-transparent hover:bg-[var(--bg)]/60'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-medium text-[16px] leading-snug text-[var(--ink)]">
                      {role.title}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-2 text-[14px]">
                    <span className="font-medium text-[var(--accent)]">
                      {role.company}
                    </span>
                    <span className="text-[var(--muted)]">{role.period}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <article className="span-6 start-7 rounded-[var(--r-md)] border border-[var(--line)] bg-[var(--bg)] p-6 md:p-7">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--line)] pb-4">
              <div>
                <h3 className="text-[20px] font-medium leading-snug text-[var(--ink)]">
                  {selectedRole.title}
                </h3>
                <p className="mt-1 text-[16px] font-medium text-[var(--accent)]">
                  {selectedRole.company}
                </p>
              </div>
              <div className="text-[14px] text-[var(--muted)] sm:text-right">
                <p>{selectedRole.period}</p>
                <p>{selectedRole.location}</p>
              </div>
            </div>

            {selectedRole.note && (
              <p className="mt-4 text-[15px] text-[var(--muted)]">
                {selectedRole.note}
              </p>
            )}

            {selectedRole.bullets && (
              <ul className="exp-bullets mt-4">
                {selectedRole.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            )}

            {selectedRole.subgroups && (
              <div className="mt-4 space-y-4">
                {selectedRole.subgroups.map((group) => (
                  <div key={group.heading}>
                    <p className="text-[14px] font-medium text-[var(--ink)]">
                      {group.heading}
                    </p>
                    <ul className="exp-bullets mt-2">
                      {group.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
