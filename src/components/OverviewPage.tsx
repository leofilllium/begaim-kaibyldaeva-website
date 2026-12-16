import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  DownloadSimple,
  ArrowRight,
  Scales,
  ShieldCheck,
  GlobeHemisphereEast,
  GraduationCap,
  FilePdf,
  LinkedinLogo,
  InstagramLogo,
  IdentificationCard,
} from '@phosphor-icons/react';
import type { ProfileData } from '../data/profileData';
import {
  SamarkandDivider,
  SamarkandCornerWatermark,
  SamarkandArchPortraitFrame,
  SamarkandMajolicaStar,
  SamarkandPatternBand,
} from './SamarkandMotif';

interface OverviewPageProps {
  data: ProfileData;
  onNavigate: (tabId: string) => void;
}

type PracticeFilter = 'All' | 'LegalTech & IT' | 'Arbitration & ADR' | 'Corporate & Cross-Border';

export const OverviewPage: React.FC<OverviewPageProps> = ({ data, onNavigate }) => {
  const [practiceFilter, setPracticeFilter] = useState<PracticeFilter>('All');

  const filteredAreas =
    practiceFilter === 'All'
      ? data.corePracticeAreas
      : data.corePracticeAreas.filter((area) => area.category === practiceFilter);

  return (
    <div>
      {/* HERO SECTION — Crisp white canvas with subtle Samarkand Girih lattice & Timurid Arch portrait */}
      <section className="samarkand-girih-bg relative overflow-hidden pt-10 pb-16 md:pt-14 md:pb-20">
        <SamarkandCornerWatermark className="absolute -top-14 -left-14 h-64 w-64 opacity-50" />
        <SamarkandCornerWatermark className="absolute -right-12 -bottom-12 h-72 w-72 opacity-60" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left column — 4-element executive stack */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            <div className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-[#0E8A91]/30 bg-white/90 px-3.5 py-1.5 shadow-xs">
              <SamarkandMajolicaStar size={18} />
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0E8A91]">
                International Arbitrator · {data.name.credential} · LegalTech &amp; IT Law
              </span>
            </div>

            <h1 className="font-display text-5xl font-semibold tracking-tight text-[#0C2333] sm:text-6xl lg:text-[66px] leading-[1.04]">
              {data.name.first} {data.name.last}
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#425B6B] sm:text-lg">
              {data.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {data.documents[0] && (
                <a
                  href={data.documents[0].fileUrl}
                  download={data.documents[0].fileName}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#124E78] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0A2E4A] active:scale-[0.98]"
                >
                  <DownloadSimple size={18} weight="bold" />
                  Download CV
                </a>
              )}

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#124E78] bg-white px-6 py-3 text-sm font-semibold text-[#124E78] transition hover:bg-[#EBF7F8] active:scale-[0.98]"
              >
                Contact
                <ArrowRight size={16} weight="bold" />
              </button>
            </div>
          </motion.div>

          {/* Right column — Timurid Pointed Arch (Pishtaq) Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
            className="lg:col-span-5"
          >
            <SamarkandArchPortraitFrame
              src={data.media?.heroPortrait || '/images/portrait-hero.jpg'}
              alt="Begaim Kaibyldaeva — International Arbitrator and LegalTech Expert"
            />
          </motion.div>
        </div>
      </section>

      {/* REGISTAN LAPIS & TURQUOISE MOSAIC CREDENTIALS BAND */}
      <section className="relative overflow-hidden border-y-2 border-[#C9A24B]/50 bg-gradient-to-r from-[#0A2E4A] via-[#124E78] to-[#0E6A73] text-white">
        {/* Subtle glazed mosaic background texture */}
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.14] mix-blend-luminosity"
          style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 divide-y divide-white/15 px-6 md:grid-cols-4 md:divide-x md:divide-y-0">
          {data.stats.map((stat) => (
            <div key={stat.label} className="px-4 py-8 first:pl-0 last:pr-0 md:px-6">
              <p className="font-display text-4xl font-semibold text-[#9CECF0] sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium leading-snug text-white/90">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CORE PRACTICE AREAS */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2">
                <SamarkandMajolicaStar size={20} />
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0E8A91]">
                  Practice &amp; Advisory
                </p>
              </div>
              <h2 className="mt-2 font-display text-4xl font-semibold text-[#0C2333]">
                Core Practice Areas
              </h2>
            </div>

            {/* Category filter pills */}
            <div className="flex flex-wrap gap-2">
              {(['All', 'LegalTech & IT', 'Arbitration & ADR', 'Corporate & Cross-Border'] as PracticeFilter[]).map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPracticeFilter(cat)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      practiceFilter === cat
                        ? 'bg-[#124E78] text-white'
                        : 'border border-[#DCE7EC] bg-white text-[#425B6B] hover:border-[#0E8A91] hover:text-[#0C2333]'
                    }`}
                  >
                    {cat}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {filteredAreas.map((area) => {
              const Icon =
                area.category === 'LegalTech & IT'
                  ? ShieldCheck
                  : area.category === 'Arbitration & ADR'
                  ? Scales
                  : GlobeHemisphereEast;

              const badgeClass =
                area.category === 'LegalTech & IT'
                  ? 'bg-[#EBF7F8] text-[#0E8A91]'
                  : area.category === 'Arbitration & ADR'
                  ? 'bg-[#ECF6F3] text-[#14735D]'
                  : 'bg-[#EEF4F8] text-[#124E78]';

              const topBorderClass =
                area.category === 'LegalTech & IT'
                  ? 'border-t-[#0E8A91]'
                  : area.category === 'Arbitration & ADR'
                  ? 'border-t-[#14735D]'
                  : 'border-t-[#124E78]';

              return (
                <div
                  key={area.title}
                  className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE7EC] border-t-[3px] ${topBorderClass} bg-white p-6 transition hover:border-[#0E8A91]/70 tile-shadow-sm`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold ${badgeClass}`}
                      >
                        <Icon size={14} weight="duotone" />
                        {area.category}
                      </span>
                      <span className="h-2 w-2 rotate-45 border border-[#C9A24B]/70 bg-[#EBF7F8]" />
                    </div>
                    <h3 className="font-sans text-base font-semibold leading-snug text-[#0C2333]">
                      {area.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6">
        <SamarkandDivider />
      </div>

      {/* ARBITRATION PANELS & OXFORD-UNESCO HIGHLIGHT */}
      <section className="samarkand-girih-bg py-16 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 lg:grid-cols-12">
          {/* Arbitration Panels (7 cols) */}
          <div className="rounded-2xl border border-[#DCE7EC] bg-white p-6 sm:p-8 tile-shadow-sm lg:col-span-7">
            <div className="flex items-center gap-2">
              <SamarkandMajolicaStar size={20} />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0E8A91]">
                Institutional Appointments
              </p>
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0C2333] sm:text-4xl">
              Arbitrator at Leading International Institutions
            </h2>
            <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#425B6B]">
              Serving as Sole and Presiding Arbitrator in international commercial disputes under UNCITRAL Rules and major institutional frameworks since 2018.
            </p>

            <ul className="mt-6 divide-y divide-[#DCE7EC] border-t border-b border-[#DCE7EC]">
              {data.arbitrationInstitutions.map((inst, idx) => (
                <li key={inst} className="flex items-start gap-3 py-3 text-sm text-[#0C2333]">
                  <span className="mt-0.5 inline-flex h-5 w-6 shrink-0 items-center justify-center rounded bg-[#EBF7F8] font-mono text-[11px] font-semibold text-[#124E78]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="leading-snug">{inst}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => onNavigate('experience')}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#124E78] transition hover:text-[#0E8A91]"
            >
              View Full Schedule of 35 Appointments &amp; Experience
              <ArrowRight size={16} weight="bold" />
            </button>
          </div>

          {/* Executive Education + Documents Quick Box (5 cols) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Oxford-UNESCO Fellowship */}
            <div className="relative overflow-hidden rounded-2xl border border-[#124E78]/20 bg-white tile-shadow-sm">
              <div
                className="h-3 w-full bg-cover bg-center"
                style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
                aria-hidden="true"
              />
              <div className="samarkand-girih-soft p-6">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#14735D]">
                  <GraduationCap size={16} weight="duotone" />
                  Executive Education · {data.executiveEducation.year}
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold leading-snug text-[#0C2333]">
                  {data.executiveEducation.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#124E78]">
                  {data.executiveEducation.institution}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {data.executiveEducation.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-md border border-[#DCE7EC] bg-white px-2.5 py-1 text-[11px] font-medium text-[#425B6B]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Direct Document Downloads */}
            <div className="relative overflow-hidden rounded-2xl border border-[#DCE7EC] bg-white p-6 tile-shadow-sm">
              <SamarkandCornerWatermark className="absolute -right-10 -bottom-10 h-36 w-36 opacity-45" />
              <div className="relative">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0E8A91]">
                  Official Credentials
                </p>
                <h3 className="mt-1 font-display text-2xl font-semibold text-[#0C2333]">
                  Curriculum Vitae
                </h3>
                <div className="mt-4 space-y-3">
                  {data.documents.map((doc) => (
                    <a
                      key={doc.id}
                      href={doc.fileUrl}
                      download={doc.fileName}
                      className="group flex items-center justify-between gap-3 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-4 py-3 transition hover:border-[#0E8A91] hover:bg-[#EBF7F8]/70"
                    >
                      <div className="flex items-center gap-3">
                        <FilePdf size={24} weight="duotone" className="shrink-0 text-[#124E78]" />
                        <div>
                          <p className="text-sm font-semibold text-[#0C2333] group-hover:text-[#124E78]">
                            {doc.title}
                          </p>
                          <p className="text-xs text-[#425B6B]">{doc.meta}</p>
                        </div>
                      </div>
                      <DownloadSimple
                        size={18}
                        weight="bold"
                        className="shrink-0 text-[#0E8A91] transition group-hover:translate-y-0.5"
                      />
                    </a>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#DCE7EC] pt-4">
                  <span className="text-xs font-medium text-[#425B6B]">Connect</span>
                  <div className="flex items-center gap-2">
                    <a
                      href={data.contact.social.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#124E78] transition hover:border-[#124E78] hover:bg-[#F7FAFB]"
                    >
                      <LinkedinLogo size={15} weight="fill" />
                      LinkedIn
                    </a>
                    <a
                      href={data.contact.social.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#0E8A91] transition hover:border-[#0E8A91] hover:bg-[#EBF7F8]"
                    >
                      <InstagramLogo size={15} weight="regular" />
                      Instagram
                    </a>
                    <a
                      href={data.contact.social.orcid}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#14735D] transition hover:border-[#14735D] hover:bg-[#ECF6F3]"
                    >
                      <IdentificationCard size={15} weight="duotone" />
                      ORCID
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ornamental Samarkand mosaic frieze at bottom of overview */}
        <div className="mx-auto mt-14 max-w-6xl px-6">
          <SamarkandPatternBand />
        </div>
      </section>
    </div>
  );
};
