import React from 'react';
import { motion } from 'motion/react';
import { Plus } from '@phosphor-icons/react';
import type { CustomTab } from '../data/profileData';

interface CustomTabPageProps {
  tab: CustomTab;
  onOpenManager: () => void;
}

export const CustomTabPage: React.FC<CustomTabPageProps> = ({ tab, onOpenManager }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-6xl px-6 py-12 md:py-16"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#0E8A91]">
            Additional Section
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#0C2333] sm:text-5xl">
            {tab.label}
          </h1>
          <p className="mt-3 text-base text-[#425B6B]">{tab.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onOpenManager}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#124E78] bg-white px-4 py-2 text-xs font-semibold text-[#124E78] transition hover:bg-[#EBF7F8]"
        >
          <Plus size={15} weight="bold" />
          Add Entry
        </button>
      </div>

      {tab.items.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed border-[#B9D2DC] bg-[#F7FAFB] p-12 text-center">
          <p className="text-base font-semibold text-[#0C2333]">No entries in &ldquo;{tab.label}&rdquo; yet</p>
          <p className="mt-1 text-sm text-[#425B6B]">
            Use the Content Manager to add articles, case notes, media links, or announcements to this tab.
          </p>
          <button
            type="button"
            onClick={onOpenManager}
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#124E78] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0B3554]"
          >
            <Plus size={15} weight="bold" />
            Add First Entry
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {tab.items.map((item) => (
            <article
              key={item.id}
              className="rounded-xl border border-[#DCE7EC] bg-white p-6 tile-shadow-sm"
            >
              {item.meta && (
                <span className="inline-block rounded-md bg-[#EBF7F8] px-2.5 py-0.5 text-xs font-semibold text-[#0E8A91]">
                  {item.meta}
                </span>
              )}
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0C2333]">
                {item.heading}
              </h2>
              {item.body && (
                <p className="mt-2.5 whitespace-pre-line text-sm leading-relaxed text-[#425B6B]">
                  {item.body}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </motion.div>
  );
};
