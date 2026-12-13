import React, { useState } from 'react';
import {
  X,
  Plus,
  Trash,
  DownloadSimple,
  ArrowCounterClockwise,
  CheckCircle,
  Tabs,
  Article,
  LinkSimple,
} from '@phosphor-icons/react';
import type { ProfileData, CustomTab } from '../data/profileData';

interface ContentManagerModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: ProfileData;
  onUpdate: (next: ProfileData) => void;
  onReset: () => void;
}

type ManagerSection = 'tabs' | 'entries' | 'social';

export const ContentManagerModal: React.FC<ContentManagerModalProps> = ({
  isOpen,
  onClose,
  data,
  onUpdate,
  onReset,
}) => {
  const [section, setSection] = useState<ManagerSection>('tabs');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // New Tab state
  const [tabLabel, setTabLabel] = useState('');
  const [tabSubtitle, setTabSubtitle] = useState('');
  const [firstItemHeading, setFirstItemHeading] = useState('');
  const [firstItemMeta, setFirstItemMeta] = useState('');
  const [firstItemBody, setFirstItemBody] = useState('');

  // Quick Entry state (Publications / Speaking / Custom Tab)
  const [targetList, setTargetList] = useState<string>('publications');
  const [entryText, setEntryText] = useState('');
  const [entryMeta, setEntryMeta] = useState('');
  const [entryBody, setEntryBody] = useState('');

  // Social links state
  const [linkedinUrl, setLinkedinUrl] = useState(data.contact.social.linkedin);
  const [instagramUrl, setInstagramUrl] = useState(data.contact.social.instagram);
  const [orcidUrl, setOrcidUrl] = useState(data.contact.social.orcid);

  if (!isOpen) return null;

  const flash = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(null), 3200);
  };

  const handleAddTab = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tabLabel.trim()) return;

    const id = `custom-${tabLabel
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const newTab: CustomTab = {
      id,
      label: tabLabel.trim(),
      subtitle: tabSubtitle.trim() || 'Additional professional information and updates.',
      items: firstItemHeading.trim()
        ? [
            {
              id: `item-${Date.now()}`,
              heading: firstItemHeading.trim(),
              meta: firstItemMeta.trim() || undefined,
              body: firstItemBody.trim(),
            },
          ]
        : [],
    };

    onUpdate({
      ...data,
      customTabs: [...data.customTabs, newTab],
    });

    setTabLabel('');
    setTabSubtitle('');
    setFirstItemHeading('');
    setFirstItemMeta('');
    setFirstItemBody('');
    flash(`Added "${newTab.label}" tab to navigation.`);
  };

  const handleDeleteTab = (id: string) => {
    onUpdate({
      ...data,
      customTabs: data.customTabs.filter((t) => t.id !== id),
    });
    flash('Custom tab removed.');
  };

  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!entryText.trim()) return;

    if (targetList === 'publications') {
      onUpdate({
        ...data,
        publications: [entryText.trim(), ...data.publications],
      });
      flash('Added new publication.');
    } else if (targetList === 'speaking') {
      onUpdate({
        ...data,
        speakingEngagements: [entryText.trim(), ...data.speakingEngagements],
      });
      flash('Added new speaking engagement.');
    } else {
      onUpdate({
        ...data,
        customTabs: data.customTabs.map((tab) =>
          tab.id === targetList
            ? {
                ...tab,
                items: [
                  {
                    id: `item-${Date.now()}`,
                    heading: entryText.trim(),
                    meta: entryMeta.trim() || undefined,
                    body: entryBody.trim(),
                  },
                  ...tab.items,
                ],
              }
            : tab
        ),
      });
      flash('Added entry to custom tab.');
    }

    setEntryText('');
    setEntryMeta('');
    setEntryBody('');
  };

  const handleSaveSocial = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({
      ...data,
      contact: {
        ...data.contact,
        social: {
          linkedin: linkedinUrl.trim(),
          instagram: instagramUrl.trim(),
          orcid: orcidUrl.trim(),
        },
      },
    });
    flash('Social profile links updated.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'begaim-profile-data.json';
    a.click();
    URL.revokeObjectURL(url);
    flash('Exported profile configuration JSON.');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2333]/50 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="content-manager-title"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#DCE7EC] bg-white tile-shadow">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DCE7EC] bg-[#F7FAFB] px-6 py-4">
          <div>
            <h2 id="content-manager-title" className="font-display text-2xl font-semibold text-[#0C2333]">
              Manage Website Tabs &amp; Content
            </h2>
            <p className="text-xs text-[#425B6B]">
              Add custom navigation tabs, publications, speaking engagements, or update social links. Changes save automatically in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#425B6B] transition hover:bg-[#DCE7EC]/60 hover:text-[#0C2333]"
            aria-label="Close content manager"
          >
            <X size={20} weight="regular" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex gap-2 border-b border-[#DCE7EC] px-6 pt-3">
          <button
            type="button"
            onClick={() => setSection('tabs')}
            className={`flex items-center gap-2 border-b-2 px-3 pb-3 text-sm font-medium transition ${
              section === 'tabs'
                ? 'border-[#124E78] text-[#124E78]'
                : 'border-transparent text-[#425B6B] hover:text-[#0C2333]'
            }`}
          >
            <Tabs size={16} />
            Custom Tabs ({data.customTabs.length})
          </button>
          <button
            type="button"
            onClick={() => setSection('entries')}
            className={`flex items-center gap-2 border-b-2 px-3 pb-3 text-sm font-medium transition ${
              section === 'entries'
                ? 'border-[#124E78] text-[#124E78]'
                : 'border-transparent text-[#425B6B] hover:text-[#0C2333]'
            }`}
          >
            <Article size={16} />
            Add Information
          </button>
          <button
            type="button"
            onClick={() => setSection('social')}
            className={`flex items-center gap-2 border-b-2 px-3 pb-3 text-sm font-medium transition ${
              section === 'social'
                ? 'border-[#124E78] text-[#124E78]'
                : 'border-transparent text-[#425B6B] hover:text-[#0C2333]'
            }`}
          >
            <LinkSimple size={16} />
            Social Links
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {statusMessage && (
            <div className="mb-5 flex items-center gap-2 rounded-lg border border-[#14735D]/30 bg-[#ECF6F3] px-4 py-2.5 text-sm font-medium text-[#14735D]">
              <CheckCircle size={18} weight="fill" />
              {statusMessage}
            </div>
          )}

          {section === 'tabs' && (
            <div className="space-y-6">
              <form onSubmit={handleAddTab} className="space-y-4 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] p-4">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-[#124E78]">
                  Create a New Navigation Tab
                </h3>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="tab-label" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                      Tab Name *
                    </label>
                    <input
                      id="tab-label"
                      type="text"
                      required
                      value={tabLabel}
                      onChange={(e) => setTabLabel(e.target.value)}
                      placeholder="e.g., Media, Teaching, News"
                      className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="tab-subtitle" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                      Short Subtitle
                    </label>
                    <input
                      id="tab-subtitle"
                      type="text"
                      value={tabSubtitle}
                      onChange={(e) => setTabSubtitle(e.target.value)}
                      placeholder="e.g., Interviews, lectures & updates"
                      className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="border-t border-[#DCE7EC] pt-3">
                  <p className="mb-3 text-xs font-medium text-[#425B6B]">
                    Optional first entry inside this tab:
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="first-heading" className="mb-1 block text-xs font-semibold text-[#0C2333]">
                        Entry Title
                      </label>
                      <input
                        id="first-heading"
                        type="text"
                        value={firstItemHeading}
                        onChange={(e) => setFirstItemHeading(e.target.value)}
                        placeholder="e.g., Keynote at Tashkent Arbitration Week"
                        className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="first-meta" className="mb-1 block text-xs font-semibold text-[#0C2333]">
                        Date or Context
                      </label>
                      <input
                        id="first-meta"
                        type="text"
                        value={firstItemMeta}
                        onChange={(e) => setFirstItemMeta(e.target.value)}
                        placeholder="e.g., October 2026 · Tashkent"
                        className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="mt-3">
                    <label htmlFor="first-body" className="mb-1 block text-xs font-semibold text-[#0C2333]">
                      Description
                    </label>
                    <textarea
                      id="first-body"
                      rows={2}
                      value={firstItemBody}
                      onChange={(e) => setFirstItemBody(e.target.value)}
                      placeholder="Summary or link details..."
                      className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#124E78] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0B3554] active:scale-[0.98]"
                >
                  <Plus size={16} weight="bold" />
                  Add Tab
                </button>
              </form>

              {data.customTabs.length > 0 && (
                <div>
                  <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#425B6B]">
                    Active Custom Tabs
                  </h4>
                  <ul className="divide-y divide-[#DCE7EC] rounded-lg border border-[#DCE7EC]">
                    {data.customTabs.map((tab) => (
                      <li key={tab.id} className="flex items-center justify-between px-4 py-3">
                        <div>
                          <p className="text-sm font-semibold text-[#0C2333]">{tab.label}</p>
                          <p className="text-xs text-[#425B6B]">
                            {tab.items.length} {tab.items.length === 1 ? 'entry' : 'entries'}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteTab(tab.id)}
                          className="rounded-lg p-1.5 text-[#425B6B] transition hover:bg-red-50 hover:text-red-700"
                          aria-label={`Remove ${tab.label} tab`}
                        >
                          <Trash size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {section === 'entries' && (
            <form onSubmit={handleAddEntry} className="space-y-4">
              <div>
                <label htmlFor="target-section" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                  Destination Section
                </label>
                <select
                  id="target-section"
                  value={targetList}
                  onChange={(e) => setTargetList(e.target.value)}
                  className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] focus:border-[#0E8A91] focus:outline-none"
                >
                  <option value="publications">Publications &amp; Articles</option>
                  <option value="speaking">Speaking Engagements &amp; Panels</option>
                  {data.customTabs.map((t) => (
                    <option key={t.id} value={t.id}>
                      Custom Tab: {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="entry-title" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                  Title / Citation *
                </label>
                <input
                  id="entry-title"
                  type="text"
                  required
                  value={entryText}
                  onChange={(e) => setEntryText(e.target.value)}
                  placeholder="Enter publication title, panel name, or entry heading"
                  className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                />
              </div>

              {targetList !== 'publications' && targetList !== 'speaking' && (
                <>
                  <div>
                    <label htmlFor="entry-meta" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                      Date / Location
                    </label>
                    <input
                      id="entry-meta"
                      type="text"
                      value={entryMeta}
                      onChange={(e) => setEntryMeta(e.target.value)}
                      placeholder="e.g., November 2026"
                      className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="entry-body" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                      Details
                    </label>
                    <textarea
                      id="entry-body"
                      rows={3}
                      value={entryBody}
                      onChange={(e) => setEntryBody(e.target.value)}
                      placeholder="Add full description..."
                      className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#124E78] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0B3554] active:scale-[0.98]"
              >
                <Plus size={16} weight="bold" />
                Save Entry
              </button>
            </form>
          )}

          {section === 'social' && (
            <form onSubmit={handleSaveSocial} className="space-y-4">
              <div>
                <label htmlFor="linkedin-url" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                  LinkedIn Profile URL
                </label>
                <input
                  id="linkedin-url"
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] focus:border-[#0E8A91] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="instagram-url" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                  Instagram Profile URL
                </label>
                <input
                  id="instagram-url"
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] focus:border-[#0E8A91] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="orcid-url" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                  ORCID Profile URL
                </label>
                <input
                  id="orcid-url"
                  type="url"
                  value={orcidUrl}
                  onChange={(e) => setOrcidUrl(e.target.value)}
                  className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm text-[#0C2333] focus:border-[#0E8A91] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#124E78] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#0B3554] active:scale-[0.98]"
              >
                Update Links
              </button>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE7EC] bg-[#F7FAFB] px-6 py-3.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#B9D2DC] bg-white px-3 py-1.5 text-xs font-semibold text-[#124E78] transition hover:border-[#124E78]"
          >
            <DownloadSimple size={15} />
            Export JSON Backup
          </button>
          <button
            type="button"
            onClick={() => {
              onReset();
              flash('Restored default CV content.');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#425B6B] transition hover:text-[#0C2333]"
          >
            <ArrowCounterClockwise size={14} />
            Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
};
