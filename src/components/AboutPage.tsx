import React from 'react';
import { motion } from 'motion/react';
import {
  GraduationCap,
  Certificate,
  UsersThree,
  Translate,
  Handshake,
  ChalkboardTeacher,
} from '@phosphor-icons/react';
import type { ProfileData } from '../data/profileData';
import { SamarkandDivider, SamarkandPatternBand, SamarkandPageHeader } from './SamarkandMotif';

interface AboutPageProps {
  data: ProfileData;
}

export const AboutPage: React.FC<AboutPageProps> = ({ data }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-6xl px-6 py-10 md:py-14"
    >
      {/* Samarkand Architectural Page Header */}
      <SamarkandPageHeader
        eyebrow="Biography & Credentials"
        title={`About ${data.name.first} ${data.name.last}`}
        description={data.rolesLine.join(' · ')}
      />

      {/* Editorial Bio + Office Portrait */}
      <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {data.bioParagraphs.map((paragraph, idx) => (
            <p key={idx} className="text-base leading-relaxed text-[#425B6B]">
              {paragraph}
            </p>
          ))}

          <div className="rounded-xl border border-[#DCE7EC] bg-[#F7FAFB] p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#124E78]">
              Current Academic &amp; Fellowship Standing
            </p>
            <ul className="mt-3 space-y-2">
              {data.affiliationsHighlight.map((aff) => (
                <li key={aff} className="flex items-center gap-2.5 text-sm font-medium text-[#0C2333]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0E8A91]" />
                  {aff}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-xl border border-[#DCE7EC] bg-white tile-shadow">
            <img
              src={data.media?.aboutPortrait || '/images/portrait-about.jpg'}
              alt="Begaim Kaibyldaeva — International Arbitrator and LegalTech Expert"
              className="aspect-[4/3] w-full object-cover object-top"
            />
            <div className="border-t border-[#DCE7EC] bg-[#F7FAFB] px-5 py-3.5">
              <p className="text-xs font-semibold text-[#0C2333]">{data.name.full}</p>
              <p className="text-xs text-[#425B6B]">{data.contact.locations}</p>
            </div>
          </div>
        </div>
      </div>

      <SamarkandDivider className="my-14" />

      {/* Education & Languages */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E8A91]">
            <GraduationCap size={18} weight="duotone" />
            Academic Background
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0C2333]">
            Education &amp; Certification
          </h2>

          <div className="mt-6 space-y-5">
            {data.education.map((edu) => (
              <div
                key={edu.institution}
                className="rounded-xl border border-[#DCE7EC] bg-white p-5 tile-shadow-sm"
              >
                <span className="inline-block rounded-md bg-[#EBF7F8] px-2.5 py-0.5 text-xs font-semibold text-[#0E8A91]">
                  {edu.period}
                </span>
                <h3 className="mt-2 font-sans text-base font-semibold text-[#0C2333]">
                  {edu.degree}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-[#124E78]">{edu.institution}</p>
                {edu.focus && <p className="mt-2 text-sm text-[#425B6B]">{edu.focus}</p>}
              </div>
            ))}

            <div className="rounded-xl border border-[#DCE7EC] bg-[#ECF6F3]/60 p-5">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#14735D]">
                <Certificate size={16} weight="duotone" />
                Professional Training &amp; Certification
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#0C2333]">{data.certification}</p>
            </div>
          </div>
        </div>

        {/* Memberships & Languages */}
        <div className="space-y-8 lg:col-span-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E8A91]">
              <UsersThree size={18} weight="duotone" />
              Global Community
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0C2333]">
              Professional Memberships
            </h2>
            <ul className="mt-5 space-y-2.5">
              {data.memberships.map((member) => (
                <li
                  key={member}
                  className="flex items-start gap-2.5 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-3.5 py-2.5 text-sm text-[#0C2333]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14735D]" />
                  <span>{member}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[#DCE7EC] bg-white p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#124E78]">
              <Translate size={16} weight="duotone" />
              Working Languages
            </div>
            <div className="mt-4 divide-y divide-[#DCE7EC]">
              {data.languages.map((lang) => (
                <div key={lang.language} className="flex items-center justify-between py-2.5 text-sm">
                  <span className="font-semibold text-[#0C2333]">{lang.language}</span>
                  <span className="text-[#425B6B]">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SamarkandPatternBand className="my-14" />

      {/* Mediation & ADR Training */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="rounded-xl border border-[#DCE7EC] bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
            <Handshake size={18} weight="duotone" />
            Access to Justice
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#0C2333]">
            Mediation &amp; ADR Development
          </h3>
          <ul className="mt-4 space-y-3">
            {data.mediationHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#425B6B]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E8A91]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-[#DCE7EC] bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#14735D]">
            <ChalkboardTeacher size={18} weight="duotone" />
            Capacity Building
          </div>
          <h3 className="mt-2 font-display text-2xl font-semibold text-[#0C2333]">
            ADR Training &amp; Lectures
          </h3>
          <ul className="mt-4 space-y-3">
            {data.trainingHighlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#425B6B]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14735D]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
};
