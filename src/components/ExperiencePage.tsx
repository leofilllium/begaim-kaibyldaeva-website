import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Scales,
  Briefcase,
  MicrophoneStage,
  BookOpenText,
  DownloadSimple,
  Gavel,
} from '@phosphor-icons/react';
import type { ProfileData } from '../data/profileData';
import { SamarkandPageHeader } from './SamarkandMotif';

interface ExperiencePageProps {
  data: ProfileData;
}

type ExperienceTab = 'appointments' | 'career' | 'speaking' | 'publications';

export const ExperiencePage: React.FC<ExperiencePageProps> = ({ data }) => {
  const [subTab, setSubTab] = useState<ExperienceTab>('appointments');

  const tabs: { id: ExperienceTab; label: string; icon: React.ReactNode }[] = [
    { id: 'appointments', label: 'Arbitral Appointments (35)', icon: <Scales size={16} /> },
    { id: 'career', label: 'Legal & Leadership', icon: <Briefcase size={16} /> },
    { id: 'speaking', label: 'Speaking & Moot Judging', icon: <MicrophoneStage size={16} /> },
    { id: 'publications', label: 'Publications & Research', icon: <BookOpenText size={16} /> },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-6xl px-6 py-10 md:py-14"
    >
      <SamarkandPageHeader
        eyebrow="Track Record"
        title="Arbitration & Experience"
        description="International commercial arbitration appointments, executive LegalTech leadership, international speaking panels, and academic publications."
        action={
          data.documents[0] ? (
            <a
              href={data.documents[0].fileUrl}
              download={data.documents[0].fileName}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#124E78] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0A2E4A]"
            >
              <DownloadSimple size={16} weight="bold" />
              Download CV (PDF)
            </a>
          ) : undefined
        }
      />

      {/* Sub-navigation pills */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-[#DCE7EC] pb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubTab(tab.id)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
              subTab === tab.id
                ? 'bg-[#124E78] text-white'
                : 'border border-[#DCE7EC] bg-white text-[#425B6B] hover:border-[#0E8A91] hover:text-[#0C2333]'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: ARBITRAL APPOINTMENTS */}
      {subTab === 'appointments' && (
        <div className="mt-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCE7EC] bg-[#F7FAFB] p-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                {data.appointmentsSummary.subtitle}
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#0C2333]">
                Schedule of Appointments — {data.appointmentsSummary.periodLabel}
              </h2>
            </div>
            <div className="rounded-lg border border-[#DCE7EC] bg-white px-5 py-3 text-right">
              <p className="font-display text-4xl font-semibold text-[#124E78]">
                {data.appointmentsSummary.total}
              </p>
              <p className="text-xs font-medium text-[#425B6B]">Total Appointments</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {data.appointmentsSummary.byYear.map((group) => (
              <div
                key={group.year}
                className="rounded-xl border border-[#DCE7EC] bg-white p-6 tile-shadow-sm"
              >
                <div className="mb-4 flex items-center justify-between border-b border-[#DCE7EC] pb-3">
                  <span className="font-display text-2xl font-semibold text-[#124E78]">
                    {group.year}
                  </span>
                  <span className="rounded-md bg-[#EBF7F8] px-2.5 py-1 text-xs font-semibold text-[#0E8A91]">
                    {group.cases.length} {group.cases.length === 1 ? 'listing' : 'listings'}
                  </span>
                </div>
                <ul className="space-y-3">
                  {group.cases.map((c, idx) => (
                    <li key={idx} className="text-sm">
                      <span className="font-semibold text-[#0C2333]">{c.role}</span>
                      <span className="mx-1.5 text-[#0E8A91]">·</span>
                      <span className="text-[#425B6B]">{c.institution}</span>
                      <span className="ml-1.5 text-xs font-medium text-[#14735D]">({c.count})</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: CAREER & LEGAL ADVISORY */}
      {subTab === 'career' && (
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-8">
            <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
              Executive &amp; Legal Career
            </h2>
            {data.workHistory.map((item) => (
              <div
                key={`${item.period}-${item.organization}`}
                className="rounded-xl border border-[#DCE7EC] bg-white p-6 tile-shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-sans text-lg font-semibold text-[#0C2333]">
                    {item.role} — <span className="text-[#124E78]">{item.organization}</span>
                  </h3>
                  <span className="rounded-md bg-[#EBF7F8] px-2.5 py-1 text-xs font-semibold text-[#0E8A91]">
                    {item.period}
                  </span>
                </div>
                {item.location && (
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-[#425B6B]">
                    {item.location}
                  </p>
                )}
                {item.highlights && (
                  <ul className="mt-4 space-y-2 border-t border-[#DCE7EC] pt-4">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#425B6B]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14735D]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-xl border border-[#DCE7EC] bg-[#F7FAFB] p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                Since 2012
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#0C2333]">
                Legal Advisory Scope
              </h3>
              <ul className="mt-4 space-y-3">
                {data.legalExperienceHighlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm leading-snug text-[#425B6B]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#124E78]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SPEAKING & MOOT JUDGING */}
      {subTab === 'speaking' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
              Speaking Engagements &amp; Panels
            </h2>
            <ul className="mt-5 divide-y divide-[#DCE7EC] rounded-xl border border-[#DCE7EC] bg-white">
              {data.speakingEngagements.map((event, idx) => (
                <li key={`${event}-${idx}`} className="flex items-start gap-3 px-5 py-4 text-sm text-[#0C2333]">
                  <MicrophoneStage size={18} weight="duotone" className="mt-0.5 shrink-0 text-[#0E8A91]" />
                  <span className="leading-relaxed">{event}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-[#DCE7EC] bg-[#F7FAFB] p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#14735D]">
                <Gavel size={18} weight="duotone" />
                Arbitration Moots
              </div>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0C2333]">
                Moot Court &amp; Arbitration Judging
              </h2>
              <ul className="mt-5 space-y-3">
                {data.mootJudging.map((moot) => (
                  <li
                    key={moot}
                    className="rounded-lg border border-[#DCE7EC] bg-white px-4 py-3.5 text-sm font-medium text-[#0C2333]"
                  >
                    {moot}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: PUBLICATIONS & RESEARCH */}
      {subTab === 'publications' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
              Publications &amp; Scholarly Contributions
            </h2>
            <ul className="mt-5 divide-y divide-[#DCE7EC] rounded-xl border border-[#DCE7EC] bg-white">
              {data.publications.map((pub, idx) => (
                <li key={`${pub}-${idx}`} className="flex items-start gap-3 px-5 py-4 text-sm text-[#0C2333]">
                  <BookOpenText size={18} weight="duotone" className="mt-0.5 shrink-0 text-[#124E78]" />
                  <span className="leading-relaxed">{pub}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-xl border border-[#DCE7EC] bg-[#ECF6F3]/50 p-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#14735D]">
                Research Focus
              </p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#0C2333]">
                Academic Writing &amp; AI Governance
              </h3>
              <ul className="mt-4 space-y-3">
                {data.academicHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-snug text-[#425B6B]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14735D]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
