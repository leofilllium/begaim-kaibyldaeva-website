import React from 'react';
import { motion } from 'motion/react';
import { ArrowSquareOut, PencilSimple } from '@phosphor-icons/react';
import type { CustomTab, PageBlock } from '../data/profileData';
import { SamarkandPageHeader, SamarkandDivider, SamarkandMajolicaStar } from './SamarkandMotif';

interface CustomTabPageProps {
  tab: CustomTab;
  isOwner?: boolean;
  onOpenConstructor?: () => void;
}

const BlockRenderer: React.FC<{ block: PageBlock }> = ({ block }) => {
  switch (block.type) {
    case 'text':
      return (
        <section className="rounded-2xl border border-[#DCE7EC] bg-white p-6 sm:p-8 tile-shadow-sm">
          {block.badge && (
            <span className="inline-block rounded-md bg-[#EBF7F8] px-2.5 py-0.5 text-xs font-semibold text-[#0E8A91]">
              {block.badge}
            </span>
          )}
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0C2333]">{block.title}</h2>
          {block.subtitle && <p className="mt-1 text-sm font-medium text-[#124E78]">{block.subtitle}</p>}
          {block.body && (
            <div className="mt-4 space-y-3 whitespace-pre-line text-base leading-relaxed text-[#425B6B]">
              {block.body}
            </div>
          )}
        </section>
      );

    case 'cards':
      return (
        <section>
          <div className="mb-5">
            {block.badge && (
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0E8A91]">
                {block.badge}
              </p>
            )}
            <h2 className="mt-1 font-display text-3xl font-semibold text-[#0C2333]">{block.title}</h2>
            {block.subtitle && <p className="mt-1 text-sm text-[#425B6B]">{block.subtitle}</p>}
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {(block.entries || []).map((entry) => (
              <article
                key={entry.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE7EC] border-t-[3px] border-t-[#0E8A91] bg-white p-6 tile-shadow-sm"
              >
                <div>
                  {entry.meta && (
                    <span className="inline-block rounded-md bg-[#EBF7F8] px-2.5 py-0.5 text-xs font-semibold text-[#0E8A91]">
                      {entry.meta}
                    </span>
                  )}
                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-[#0C2333]">
                    {entry.heading}
                  </h3>
                  <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#425B6B]">
                    {entry.description}
                  </p>
                </div>
                {entry.linkUrl && (
                  <a
                    href={entry.linkUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#124E78] hover:text-[#0E8A91]"
                  >
                    Learn More
                    <ArrowSquareOut size={14} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      );

    case 'timeline':
      return (
        <section className="rounded-2xl border border-[#DCE7EC] bg-white p-6 sm:p-8 tile-shadow-sm">
          <div className="flex items-center gap-2">
            <SamarkandMajolicaStar size={20} />
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0E8A91]">
              {block.badge || 'Chronology'}
            </p>
          </div>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0C2333]">{block.title}</h2>
          <div className="mt-6 space-y-4 border-l-2 border-[#0E8A91]/30 pl-5">
            {(block.entries || []).map((entry) => (
              <div key={entry.id} className="relative">
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rotate-45 border border-[#124E78] bg-[#EBF7F8]" />
                {entry.meta && (
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                    {entry.meta}
                  </span>
                )}
                <h3 className="mt-0.5 font-sans text-base font-semibold text-[#0C2333]">
                  {entry.heading}
                </h3>
                {entry.description && (
                  <p className="mt-1 text-sm leading-relaxed text-[#425B6B]">{entry.description}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      );

    case 'callout':
      return (
        <section className="relative overflow-hidden rounded-2xl border border-[#C9A24B]/40 bg-gradient-to-r from-[#0A2E4A] via-[#124E78] to-[#0E6A73] p-7 text-white tile-shadow sm:p-9">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-[0.14] mix-blend-luminosity"
            style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
            aria-hidden="true"
          />
          <div className="relative flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              {block.badge && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9CECF0]">
                  {block.badge}
                </p>
              )}
              <h2 className="mt-2 font-display text-3xl font-semibold text-white">{block.title}</h2>
              {block.body && <p className="mt-2.5 text-sm leading-relaxed text-white/90">{block.body}</p>}
            </div>
            {block.ctaLabel && block.ctaUrl && (
              <a
                href={block.ctaUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[#124E78] transition hover:bg-[#EBF7F8]"
              >
                {block.ctaLabel}
                <ArrowSquareOut size={16} />
              </a>
            )}
          </div>
        </section>
      );

    case 'image':
      return (
        <figure className="overflow-hidden rounded-2xl border border-[#DCE7EC] bg-white tile-shadow-sm">
          {block.imageUrl && (
            <img
              src={block.imageUrl}
              alt={block.title || 'Featured media'}
              className="max-h-[520px] w-full object-cover"
            />
          )}
          {(block.title || block.imageCaption) && (
            <figcaption className="border-t border-[#DCE7EC] bg-[#F7FAFB] px-6 py-4">
              {block.title && (
                <p className="font-display text-xl font-semibold text-[#0C2333]">{block.title}</p>
              )}
              {block.imageCaption && (
                <p className="mt-1 text-sm text-[#425B6B]">{block.imageCaption}</p>
              )}
            </figcaption>
          )}
        </figure>
      );

    default:
      return null;
  }
};

export const CustomTabPage: React.FC<CustomTabPageProps> = ({
  tab,
  isOwner = false,
  onOpenConstructor,
}) => {
  const blocks = tab.blocks || [];
  const hasContent = blocks.length > 0 || tab.items.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-6xl px-6 py-10 md:py-14"
    >
      <SamarkandPageHeader
        eyebrow="Featured Section"
        title={tab.label}
        description={tab.subtitle}
        action={
          isOwner && onOpenConstructor ? (
            <button
              type="button"
              onClick={onOpenConstructor}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#124E78] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0A2E4A]"
            >
              <PencilSimple size={15} weight="bold" />
              Edit in Constructor
            </button>
          ) : undefined
        }
      />

      {!hasContent ? (
        <div className="mt-10 rounded-xl border border-dashed border-[#B9D2DC] bg-[#F7FAFB] p-12 text-center">
          <p className="text-base font-semibold text-[#0C2333]">
            No sections published in &ldquo;{tab.label}&rdquo; yet
          </p>
          <p className="mt-1 text-sm text-[#425B6B]">
            Content will appear here once added by the site owner.
          </p>
        </div>
      ) : (
        <div className="mt-10 space-y-10">
          {blocks.map((block, index) => (
            <React.Fragment key={block.id}>
              {index > 0 && <SamarkandDivider />}
              <BlockRenderer block={block} />
            </React.Fragment>
          ))}

          {tab.items.length > 0 && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
        </div>
      )}
    </motion.div>
  );
};
