import React, { useState } from 'react';
import {
  UserCircle,
  SquaresFour,
  Layout,
  Scales,
  FilePdf,
  AddressBook,
  SignOut,
  Eye,
  Plus,
  Trash,
  ArrowUp,
  ArrowDown,
  Copy,
  UploadSimple,
  CheckCircle,
  CloudArrowUp,
  Image as ImageIcon,
  TextAlignLeft,
  Cards,
  ListBullets,
  Megaphone,
  EyeSlash,
} from '@phosphor-icons/react';
import type { ProfileData, CustomTab, PageBlock, BlockType } from '../data/profileData';
import { getOwnerEmail, getOwnerSession } from '../utils/ownerAuth';
import { SamarkandMajolicaStar } from './SamarkandMotif';

interface SiteConstructorProps {
  data: ProfileData;
  onUpdate: (next: ProfileData) => void;
  onPublished?: () => void;
  onClosePreview: () => void;
  onSignOut: () => void;
  onNavigateToTab: (tabId: string) => void;
}

type StudioModule =
  | 'identity'
  | 'practice'
  | 'pages'
  | 'experience'
  | 'documents'
  | 'contact';

function moveItem<T>(arr: T[], from: number, to: number): T[] {
  if (to < 0 || to >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(from, 1);
  copy.splice(to, 0, moved);
  return copy;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/**
 * Compresses uploaded images to max 1400px JPEG (0.85 quality) so they stay lightweight
 * for both localStorage drafts and Vercel's 4.5 MB serverless publish payload limit.
 */
function compressImageToDataUrl(file: File, maxDim = 1400): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        readFileAsDataUrl(file).then(resolve).catch(reject);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = (err) => {
      URL.revokeObjectURL(objectUrl);
      reject(err);
    };
    img.src = objectUrl;
  });
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export const SiteConstructor: React.FC<SiteConstructorProps> = ({
  data,
  onUpdate,
  onPublished,
  onClosePreview,
  onSignOut,
  onNavigateToTab,
}) => {
  const [activeModule, setActiveModule] = useState<StudioModule>('pages');
  const [toast, setToast] = useState<{ text: string; isError?: boolean } | null>(null);
  const [publishing, setPublishing] = useState(false);

  // Page builder state
  const [selectedTabId, setSelectedTabId] = useState<string | null>(
    data.customTabs[0]?.id ?? null
  );
  const [newTabLabel, setNewTabLabel] = useState('');
  const [newTabSubtitle, setNewTabSubtitle] = useState('');

  // Experience quick-add state
  const [expListKey, setExpListKey] = useState<
    'arbitrationInstitutions' | 'speakingEngagements' | 'publications' | 'mootJudging' | 'memberships'
  >('publications');
  const [newListItem, setNewListItem] = useState('');

  const notify = (text: string, isError = false) => {
    setToast({ text, isError });
    setTimeout(() => setToast(null), 4500);
  };

  const handlePublish = async () => {
    const session = getOwnerSession();
    if (!session) {
      notify('Session expired. Please sign in again to publish.', true);
      return;
    }

    setPublishing(true);
    try {
      const bodyJson = JSON.stringify({
        email: session.email,
        passHash: session.passHash,
        data,
      });

      if (bodyJson.length > 4.2 * 1024 * 1024) {
        notify(
          'Total uploaded files exceed Vercel\'s 4.5 MB limit. Remove or compress large PDFs/images and try again.',
          true
        );
        return;
      }

      const res = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: bodyJson,
      });
      if (res.status === 413) {
        notify('Payload too large for Vercel (4.5 MB limit). Use a smaller PDF or image.', true);
        return;
      }
      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        commitSha?: string;
        error?: string;
      };
      if (!res.ok || !payload.ok) {
        notify(payload.error || `Publish failed (${res.status}).`, true);
        return;
      }
      onPublished?.();
      notify(`Published (${payload.commitSha})! Live site will update in ~30 seconds.`);
    } catch {
      notify('Could not reach publish endpoint. Deploy on Vercel to enable live publishing.', true);
    } finally {
      setPublishing(false);
    }
  };

  const modules: { id: StudioModule; label: string; icon: React.ReactNode }[] = [
    { id: 'pages', label: 'Page & Block Builder', icon: <Layout size={18} weight="duotone" /> },
    { id: 'identity', label: 'Identity & Portraits', icon: <UserCircle size={18} weight="duotone" /> },
    { id: 'practice', label: 'Stats & Practice', icon: <SquaresFour size={18} weight="duotone" /> },
    { id: 'experience', label: 'Arbitration & Lists', icon: <Scales size={18} weight="duotone" /> },
    { id: 'documents', label: 'Documents & PDFs', icon: <FilePdf size={18} weight="duotone" /> },
    { id: 'contact', label: 'Contact & Social', icon: <AddressBook size={18} weight="duotone" /> },
  ];

  // --- PAGE & BLOCK BUILDER HELPERS ---
  const selectedTab = data.customTabs.find((t) => t.id === selectedTabId) || null;

  const updateCustomTab = (tabId: string, updater: (t: CustomTab) => CustomTab) => {
    onUpdate({
      ...data,
      customTabs: data.customTabs.map((t) => (t.id === tabId ? updater(t) : t)),
    });
  };

  const handleCreatePage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTabLabel.trim()) return;
    const id = `page-${newTabLabel
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}-${Date.now().toString().slice(-4)}`;

    const tab: CustomTab = {
      id,
      label: newTabLabel.trim(),
      subtitle: newTabSubtitle.trim() || 'Curated updates, insights, and featured materials.',
      visible: true,
      items: [],
      blocks: [
        {
          id: `blk-${Date.now()}`,
          type: 'text',
          badge: 'Overview',
          title: `Welcome to ${newTabLabel.trim()}`,
          body: 'Edit this section in the Website Constructor or add Card Grids, Timelines, Callout Banners, and Images below.',
        },
      ],
    };

    onUpdate({ ...data, customTabs: [...data.customTabs, tab] });
    setSelectedTabId(id);
    setNewTabLabel('');
    setNewTabSubtitle('');
    notify(`Created page "${tab.label}".`);
  };

  const handleAddBlock = (type: BlockType) => {
    if (!selectedTab) return;
    const id = `blk-${Date.now()}`;
    let block: PageBlock;

    if (type === 'cards') {
      block = {
        id,
        type: 'cards',
        badge: 'Highlights',
        title: 'Featured Cards',
        entries: [
          {
            id: `ent-${Date.now()}`,
            heading: 'Card Title',
            meta: '2026',
            description: 'Add a concise description or summary here.',
          },
        ],
      };
    } else if (type === 'timeline') {
      block = {
        id,
        type: 'timeline',
        badge: 'Timeline',
        title: 'Key Milestones',
        entries: [
          {
            id: `ent-${Date.now()}`,
            heading: 'Milestone Title',
            meta: '2026',
            description: 'Describe this milestone or event.',
          },
        ],
      };
    } else if (type === 'callout') {
      block = {
        id,
        type: 'callout',
        badge: 'Featured Highlight',
        title: 'Announcement or Keynote Spotlight',
        body: 'Highlight an upcoming event, publication, or institutional role with an optional link.',
        ctaLabel: 'Learn More',
        ctaUrl: 'https://',
      };
    } else if (type === 'image') {
      block = {
        id,
        type: 'image',
        title: 'Featured Visual',
        imageUrl: '/images/samarkand-mosaic.jpg',
        imageCaption: 'Add an editorial caption here.',
      };
    } else {
      block = {
        id,
        type: 'text',
        badge: 'Section',
        title: 'Editorial Section Heading',
        body: 'Write paragraphs, commentary, or structured notes here.',
      };
    }

    updateCustomTab(selectedTab.id, (t) => ({
      ...t,
      blocks: [...(t.blocks || []), block],
    }));
    notify(`Added ${type} block.`);
  };

  const updateBlock = (blockId: string, patch: Partial<PageBlock>) => {
    if (!selectedTab) return;
    updateCustomTab(selectedTab.id, (t) => ({
      ...t,
      blocks: (t.blocks || []).map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
    }));
  };

  // --- PORTRAIT UPLOAD ---
  const handlePortraitUpload = async (slot: 'heroPortrait' | 'aboutPortrait', file: File) => {
    const dataUrl = await compressImageToDataUrl(file);
    onUpdate({
      ...data,
      media: {
        heroPortrait: data.media?.heroPortrait || '/images/portrait-hero.jpg',
        aboutPortrait: data.media?.aboutPortrait || '/images/portrait-about.jpg',
        [slot]: dataUrl,
      },
    });
    notify(`Updated ${slot === 'heroPortrait' ? 'Hero' : 'About'} portrait.`);
  };

  // --- DOCUMENT PDF UPLOAD ---
  const handleDocumentUpload = async (docId: string | 'new', file: File) => {
    if (file.size > 2.5 * 1024 * 1024) {
      notify('Please upload a PDF smaller than 2.5 MB so it publishes cleanly on Vercel.', true);
      return;
    }
    const dataUrl = await readFileAsDataUrl(file);
    const cleanTitle = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
    const metaLabel = `PDF Document · ${formatFileSize(file.size)}`;

    if (docId === 'new') {
      onUpdate({
        ...data,
        documents: [
          ...data.documents,
          {
            id: `doc-${Date.now()}`,
            title: cleanTitle,
            subtitle: 'Uploaded Document',
            description: 'Uploaded directly via the Website Constructor.',
            fileUrl: dataUrl,
            fileName: file.name,
            meta: metaLabel,
          },
        ],
      });
      notify(`Uploaded "${file.name}".`);
    } else {
      onUpdate({
        ...data,
        documents: data.documents.map((d) =>
          d.id === docId
            ? {
                ...d,
                fileUrl: dataUrl,
                fileName: file.name,
                meta: metaLabel,
              }
            : d
        ),
      });
      notify(`Replaced file with "${file.name}".`);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#F4F8FA] text-[#0C2333]">
      {/* Top Studio Header */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#DCE7EC] bg-white px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <SamarkandMajolicaStar size={26} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display text-xl font-semibold text-[#0C2333]">
                Samarkand Site Constructor
              </h1>
              <span className="hidden rounded-full bg-[#ECF6F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#14735D] sm:inline">
                Owner: {getOwnerEmail()}
              </span>
            </div>
            <p className="hidden text-[11px] text-[#425B6B] sm:block">
              Full visual website builder · Changes save automatically
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={publishing}
            onClick={handlePublish}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#14735D] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F5B49] disabled:opacity-60 active:scale-[0.98]"
          >
            <CloudArrowUp size={15} weight="bold" />
            {publishing ? 'Publishing...' : 'Publish'}
          </button>
          <button
            type="button"
            onClick={onClosePreview}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#124E78] bg-white px-3.5 py-2 text-xs font-semibold text-[#124E78] transition hover:bg-[#EBF7F8]"
          >
            <Eye size={15} weight="duotone" />
            Preview Site
          </button>
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A2E4A] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#124E78]"
          >
            <SignOut size={15} weight="bold" />
            Sign Out
          </button>
        </div>
      </header>

      {/* Main Split Workspace */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-56 shrink-0 overflow-y-auto border-r border-[#DCE7EC] bg-white p-3 sm:w-64">
          <nav className="space-y-1">
            {modules.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveModule(m.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                  activeModule === m.id
                    ? 'bg-[#EBF7F8] font-semibold text-[#124E78]'
                    : 'text-[#425B6B] hover:bg-[#F7FAFB] hover:text-[#0C2333]'
                }`}
              >
                {m.icon}
                {m.label}
              </button>
            ))}
          </nav>

          <div className="mt-6 border-t border-[#DCE7EC] pt-4">
            <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-[#6B8594]">
              Quick Jump to Page
            </p>
            <div className="mt-2 space-y-1">
              {['overview', 'about', 'experience', 'documents', 'contact'].map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    onNavigateToTab(id);
                    onClosePreview();
                  }}
                  className="block w-full rounded-md px-3 py-1.5 text-left text-xs font-medium capitalize text-[#425B6B] hover:bg-[#F7FAFB] hover:text-[#124E78]"
                >
                  Open {id}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Editor Canvas */}
        <main className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="mx-auto max-w-4xl space-y-6">
            {toast && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
                  toast.isError
                    ? 'border-red-200 bg-red-50 text-red-700'
                    : 'border-[#14735D]/30 bg-[#ECF6F3] text-[#14735D]'
                }`}
              >
                <CheckCircle size={18} weight="fill" />
                {toast.text}
              </div>
            )}

            {/* MODULE 1: PAGE & BLOCK BUILDER */}
            {activeModule === 'pages' && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
                    Page &amp; Block Builder
                  </h2>
                  <p className="mt-1 text-sm text-[#425B6B]">
                    Create custom navigation tabs and compose each page with rich Samarkand-styled blocks (Articles, Card Grids, Timelines, Callout Banners, and Images).
                  </p>
                </div>

                {/* Create New Page Card */}
                <form
                  onSubmit={handleCreatePage}
                  className="rounded-xl border border-[#DCE7EC] bg-white p-5 tile-shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                    Add New Navigation Page
                  </p>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <input
                      type="text"
                      required
                      value={newTabLabel}
                      onChange={(e) => setNewTabLabel(e.target.value)}
                      placeholder="Tab Name (e.g., Media, Teaching)"
                      className="rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newTabSubtitle}
                      onChange={(e) => setNewTabSubtitle(e.target.value)}
                      placeholder="Short subtitle"
                      className="rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#124E78] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0A2E4A]"
                    >
                      <Plus size={16} weight="bold" />
                      Create Page
                    </button>
                  </div>
                </form>

                {/* Existing Custom Pages Bar */}
                {data.customTabs.length > 0 ? (
                  <div className="space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {data.customTabs.map((tab, idx) => (
                        <div
                          key={tab.id}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm font-medium ${
                            selectedTabId === tab.id
                              ? 'border-[#124E78] bg-[#EBF7F8] text-[#124E78]'
                              : 'border-[#DCE7EC] bg-white text-[#425B6B]'
                          }`}
                        >
                          <button type="button" onClick={() => setSelectedTabId(tab.id)}>
                            {tab.label} {tab.visible === false ? '(Draft)' : ''}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdate({
                                ...data,
                                customTabs: moveItem(data.customTabs, idx, idx - 1),
                              })
                            }
                            disabled={idx === 0}
                            className="p-0.5 text-[#425B6B] hover:text-[#0C2333] disabled:opacity-30"
                            title="Move left"
                          >
                            <ArrowUp size={13} className="-rotate-90" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdate({
                                ...data,
                                customTabs: moveItem(data.customTabs, idx, idx + 1),
                              })
                            }
                            disabled={idx === data.customTabs.length - 1}
                            className="p-0.5 text-[#425B6B] hover:text-[#0C2333] disabled:opacity-30"
                            title="Move right"
                          >
                            <ArrowDown size={13} className="-rotate-90" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {selectedTab && (
                      <div className="space-y-5 rounded-2xl border border-[#DCE7EC] bg-white p-6 tile-shadow-sm">
                        {/* Page Settings */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE7EC] pb-4">
                          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-xs font-semibold text-[#0C2333]">
                                Page Title
                              </label>
                              <input
                                type="text"
                                value={selectedTab.label}
                                onChange={(e) =>
                                  updateCustomTab(selectedTab.id, (t) => ({
                                    ...t,
                                    label: e.target.value,
                                  }))
                                }
                                className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="mb-1 block text-xs font-semibold text-[#0C2333]">
                                Subtitle
                              </label>
                              <input
                                type="text"
                                value={selectedTab.subtitle}
                                onChange={(e) =>
                                  updateCustomTab(selectedTab.id, (t) => ({
                                    ...t,
                                    subtitle: e.target.value,
                                  }))
                                }
                                className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end">
                            <button
                              type="button"
                              onClick={() =>
                                updateCustomTab(selectedTab.id, (t) => ({
                                  ...t,
                                  visible: t.visible === false ? true : false,
                                }))
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] px-3 py-2 text-xs font-semibold text-[#425B6B] hover:border-[#0E8A91]"
                            >
                              {selectedTab.visible === false ? (
                                <>
                                  <EyeSlash size={15} /> Draft (Hidden)
                                </>
                              ) : (
                                <>
                                  <Eye size={15} /> Published
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                onNavigateToTab(selectedTab.id);
                                onClosePreview();
                              }}
                              className="rounded-lg bg-[#EBF7F8] px-3 py-2 text-xs font-semibold text-[#124E78] hover:bg-[#DCEEF0]"
                            >
                              View Page
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                const remaining = data.customTabs.filter(
                                  (t) => t.id !== selectedTab.id
                                );
                                onUpdate({ ...data, customTabs: remaining });
                                setSelectedTabId(remaining[0]?.id ?? null);
                                notify('Deleted page.');
                              }}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                              title="Delete page"
                            >
                              <Trash size={16} />
                            </button>
                          </div>
                        </div>

                        {/* Add Block Palette */}
                        <div>
                          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[#425B6B]">
                            Insert Content Block
                          </p>
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleAddBlock('text')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-3 py-2 text-xs font-semibold text-[#0C2333] hover:border-[#0E8A91]"
                            >
                              <TextAlignLeft size={15} className="text-[#124E78]" />+ Text Article
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAddBlock('cards')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-3 py-2 text-xs font-semibold text-[#0C2333] hover:border-[#0E8A91]"
                            >
                              <Cards size={15} className="text-[#0E8A91]" />+ Card Grid
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAddBlock('timeline')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-3 py-2 text-xs font-semibold text-[#0C2333] hover:border-[#0E8A91]"
                            >
                              <ListBullets size={15} className="text-[#14735D]" />+ Timeline
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAddBlock('callout')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-3 py-2 text-xs font-semibold text-[#0C2333] hover:border-[#0E8A91]"
                            >
                              <Megaphone size={15} className="text-[#124E78]" />+ Callout Banner
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAddBlock('image')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-3 py-2 text-xs font-semibold text-[#0C2333] hover:border-[#0E8A91]"
                            >
                              <ImageIcon size={15} className="text-[#0E8A91]" />+ Image Block
                            </button>
                          </div>
                        </div>

                        {/* Blocks List */}
                        <div className="space-y-4">
                          {(selectedTab.blocks || []).map((block, bIdx) => (
                            <div
                              key={block.id}
                              className="rounded-xl border border-[#DCE7EC] bg-[#F7FAFB] p-4"
                            >
                              <div className="mb-3 flex items-center justify-between gap-2">
                                <span className="rounded bg-[#124E78] px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                                  {block.type} block
                                </span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateCustomTab(selectedTab.id, (t) => ({
                                        ...t,
                                        blocks: moveItem(t.blocks || [], bIdx, bIdx - 1),
                                      }))
                                    }
                                    disabled={bIdx === 0}
                                    className="rounded p-1 text-[#425B6B] hover:bg-white disabled:opacity-30"
                                    title="Move up"
                                  >
                                    <ArrowUp size={15} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateCustomTab(selectedTab.id, (t) => ({
                                        ...t,
                                        blocks: moveItem(t.blocks || [], bIdx, bIdx + 1),
                                      }))
                                    }
                                    disabled={bIdx === (selectedTab.blocks || []).length - 1}
                                    className="rounded p-1 text-[#425B6B] hover:bg-white disabled:opacity-30"
                                    title="Move down"
                                  >
                                    <ArrowDown size={15} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateCustomTab(selectedTab.id, (t) => ({
                                        ...t,
                                        blocks: [
                                          ...(t.blocks || []),
                                          { ...block, id: `blk-${Date.now()}` },
                                        ],
                                      }))
                                    }
                                    className="rounded p-1 text-[#425B6B] hover:bg-white"
                                    title="Duplicate block"
                                  >
                                    <Copy size={15} />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateCustomTab(selectedTab.id, (t) => ({
                                        ...t,
                                        blocks: (t.blocks || []).filter((b) => b.id !== block.id),
                                      }))
                                    }
                                    className="rounded p-1 text-red-600 hover:bg-red-50"
                                    title="Delete block"
                                  >
                                    <Trash size={15} />
                                  </button>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <input
                                  type="text"
                                  value={block.title}
                                  onChange={(e) => updateBlock(block.id, { title: e.target.value })}
                                  placeholder="Section Heading"
                                  className="rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm font-medium focus:border-[#0E8A91] focus:outline-none"
                                />
                                <input
                                  type="text"
                                  value={block.badge || ''}
                                  onChange={(e) => updateBlock(block.id, { badge: e.target.value })}
                                  placeholder="Eyebrow / Badge label"
                                  className="rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                                />
                              </div>

                              {(block.type === 'text' || block.type === 'callout') && (
                                <textarea
                                  rows={3}
                                  value={block.body || ''}
                                  onChange={(e) => updateBlock(block.id, { body: e.target.value })}
                                  placeholder="Body text..."
                                  className="mt-3 w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                                />
                              )}

                              {block.type === 'callout' && (
                                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                  <input
                                    type="text"
                                    value={block.ctaLabel || ''}
                                    onChange={(e) =>
                                      updateBlock(block.id, { ctaLabel: e.target.value })
                                    }
                                    placeholder="Button label (optional)"
                                    className="rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                                  />
                                  <input
                                    type="url"
                                    value={block.ctaUrl || ''}
                                    onChange={(e) =>
                                      updateBlock(block.id, { ctaUrl: e.target.value })
                                    }
                                    placeholder="Button URL (https://...)"
                                    className="rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                                  />
                                </div>
                              )}

                              {block.type === 'image' && (
                                <div className="mt-3 space-y-2.5">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <input
                                      type="text"
                                      value={block.imageUrl || ''}
                                      onChange={(e) =>
                                        updateBlock(block.id, { imageUrl: e.target.value })
                                      }
                                      placeholder="Image URL or upload file"
                                      className="flex-1 rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                                    />
                                    <label className="cursor-pointer rounded-lg border border-[#124E78] bg-white px-3 py-2 text-xs font-semibold text-[#124E78] hover:bg-[#EBF7F8]">
                                      Upload Image
                                      <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={async (e) => {
                                          const f = e.target.files?.[0];
                                          if (f) {
                                            const url = await compressImageToDataUrl(f);
                                            updateBlock(block.id, { imageUrl: url });
                                          }
                                        }}
                                      />
                                    </label>
                                  </div>
                                  <input
                                    type="text"
                                    value={block.imageCaption || ''}
                                    onChange={(e) =>
                                      updateBlock(block.id, { imageCaption: e.target.value })
                                    }
                                    placeholder="Caption"
                                    className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                                  />
                                </div>
                              )}

                              {(block.type === 'cards' || block.type === 'timeline') && (
                                <div className="mt-3 space-y-2.5">
                                  {(block.entries || []).map((ent) => (
                                    <div
                                      key={ent.id}
                                      className="rounded-lg border border-[#DCE7EC] bg-white p-3"
                                    >
                                      <div className="flex items-center gap-2">
                                        <input
                                          type="text"
                                          value={ent.heading}
                                          onChange={(e) =>
                                            updateBlock(block.id, {
                                              entries: (block.entries || []).map((x) =>
                                                x.id === ent.id
                                                  ? { ...x, heading: e.target.value }
                                                  : x
                                              ),
                                            })
                                          }
                                          placeholder="Heading"
                                          className="flex-1 rounded border border-[#DCE7EC] px-2.5 py-1.5 text-sm font-medium"
                                        />
                                        <input
                                          type="text"
                                          value={ent.meta || ''}
                                          onChange={(e) =>
                                            updateBlock(block.id, {
                                              entries: (block.entries || []).map((x) =>
                                                x.id === ent.id ? { ...x, meta: e.target.value } : x
                                              ),
                                            })
                                          }
                                          placeholder="Date / Tag"
                                          className="w-32 rounded border border-[#DCE7EC] px-2.5 py-1.5 text-xs"
                                        />
                                        <button
                                          type="button"
                                          onClick={() =>
                                            updateBlock(block.id, {
                                              entries: (block.entries || []).filter(
                                                (x) => x.id !== ent.id
                                              ),
                                            })
                                          }
                                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                                        >
                                          <Trash size={14} />
                                        </button>
                                      </div>
                                      <textarea
                                        rows={2}
                                        value={ent.description}
                                        onChange={(e) =>
                                          updateBlock(block.id, {
                                            entries: (block.entries || []).map((x) =>
                                              x.id === ent.id
                                                ? { ...x, description: e.target.value }
                                                : x
                                            ),
                                          })
                                        }
                                        placeholder="Description..."
                                        className="mt-2 w-full rounded border border-[#DCE7EC] px-2.5 py-1.5 text-xs"
                                      />
                                    </div>
                                  ))}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      updateBlock(block.id, {
                                        entries: [
                                          ...(block.entries || []),
                                          {
                                            id: `ent-${Date.now()}`,
                                            heading: 'New Item',
                                            meta: '2026',
                                            description: '',
                                          },
                                        ],
                                      })
                                    }
                                    className="inline-flex items-center gap-1 rounded-lg border border-dashed border-[#0E8A91] px-3 py-1.5 text-xs font-semibold text-[#0E8A91] hover:bg-[#EBF7F8]"
                                  >
                                    <Plus size={14} /> Add {block.type === 'cards' ? 'Card' : 'Entry'}
                                  </button>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-[#B9D2DC] bg-white p-8 text-center text-sm text-[#425B6B]">
                    No custom pages yet. Use the form above to create your first custom navigation page and compose it with blocks.
                  </div>
                )}
              </div>
            )}

            {/* MODULE 2: IDENTITY & PORTRAITS */}
            {activeModule === 'identity' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
                  Identity, Biography &amp; Portraits
                </h2>

                <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#DCE7EC] bg-white p-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">First Name</label>
                    <input
                      type="text"
                      value={data.name.first}
                      onChange={(e) =>
                        onUpdate({
                          ...data,
                          name: {
                            ...data.name,
                            first: e.target.value,
                            full: `${e.target.value} ${data.name.middle} ${data.name.last}`.trim(),
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Last Name</label>
                    <input
                      type="text"
                      value={data.name.last}
                      onChange={(e) =>
                        onUpdate({
                          ...data,
                          name: {
                            ...data.name,
                            last: e.target.value,
                            full: `${data.name.first} ${data.name.middle} ${e.target.value}`.trim(),
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Credential Badge</label>
                    <input
                      type="text"
                      value={data.name.credential}
                      onChange={(e) =>
                        onUpdate({ ...data, name: { ...data.name, credential: e.target.value } })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Headline</label>
                    <input
                      type="text"
                      value={data.headline}
                      onChange={(e) => onUpdate({ ...data, headline: e.target.value })}
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold">Hero Summary</label>
                    <textarea
                      rows={3}
                      value={data.heroSummary}
                      onChange={(e) => onUpdate({ ...data, heroSummary: e.target.value })}
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                </div>

                {/* Portrait Uploaders */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-[#DCE7EC] bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                      Hero Portrait (3:4 Timurid Arch)
                    </p>
                    <img
                      src={data.media?.heroPortrait || '/images/portrait-hero.jpg'}
                      alt="Hero preview"
                      className="mt-3 h-48 w-full rounded-lg object-cover object-top"
                    />
                    <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#124E78] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0A2E4A]">
                      <UploadSimple size={15} /> Replace Hero Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handlePortraitUpload('heroPortrait', f);
                        }}
                      />
                    </label>
                  </div>

                  <div className="rounded-xl border border-[#DCE7EC] bg-white p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                      About Page Portrait (4:3)
                    </p>
                    <img
                      src={data.media?.aboutPortrait || '/images/portrait-about.jpg'}
                      alt="About preview"
                      className="mt-3 h-48 w-full rounded-lg object-cover object-top"
                    />
                    <label className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#124E78] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0A2E4A]">
                      <UploadSimple size={15} /> Replace About Photo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handlePortraitUpload('aboutPortrait', f);
                        }}
                      />
                    </label>
                  </div>
                </div>

                {/* Bio Paragraphs */}
                <div className="space-y-3 rounded-xl border border-[#DCE7EC] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#0C2333]">Biography Paragraphs</h3>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({ ...data, bioParagraphs: [...data.bioParagraphs, ''] })
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-[#EBF7F8] px-3 py-1.5 text-xs font-semibold text-[#124E78]"
                    >
                      <Plus size={14} /> Add Paragraph
                    </button>
                  </div>
                  {data.bioParagraphs.map((p, idx) => (
                    <div key={idx} className="flex gap-2">
                      <textarea
                        rows={3}
                        value={p}
                        onChange={(e) =>
                          onUpdate({
                            ...data,
                            bioParagraphs: data.bioParagraphs.map((x, i) =>
                              i === idx ? e.target.value : x
                            ),
                          })
                        }
                        className="flex-1 rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onUpdate({
                            ...data,
                            bioParagraphs: data.bioParagraphs.filter((_, i) => i !== idx),
                          })
                        }
                        className="self-start rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MODULE 3: STATS & PRACTICE AREAS */}
            {activeModule === 'practice' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
                  Credentials Stats &amp; Core Practice Areas
                </h2>

                <div className="rounded-xl border border-[#DCE7EC] bg-white p-6">
                  <h3 className="mb-4 text-sm font-semibold text-[#124E78]">
                    Registan Credentials Band (4 Metrics)
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {data.stats.map((stat, idx) => (
                      <div key={idx} className="flex gap-2 rounded-lg border border-[#DCE7EC] p-3">
                        <input
                          type="text"
                          value={stat.value}
                          onChange={(e) =>
                            onUpdate({
                              ...data,
                              stats: data.stats.map((s, i) =>
                                i === idx ? { ...s, value: e.target.value } : s
                              ),
                            })
                          }
                          className="w-20 rounded border border-[#B9D2DC] px-2 py-1.5 text-sm font-bold text-[#124E78]"
                        />
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) =>
                            onUpdate({
                              ...data,
                              stats: data.stats.map((s, i) =>
                                i === idx ? { ...s, label: e.target.value } : s
                              ),
                            })
                          }
                          className="flex-1 rounded border border-[#B9D2DC] px-2.5 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#DCE7EC] bg-white p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#124E78]">Core Practice Areas</h3>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          ...data,
                          corePracticeAreas: [
                            ...data.corePracticeAreas,
                            { title: 'New Practice Area', category: 'LegalTech & IT' },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-[#124E78] px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Plus size={14} /> Add Area
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {data.corePracticeAreas.map((area, idx) => (
                      <div key={idx} className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={area.title}
                          onChange={(e) =>
                            onUpdate({
                              ...data,
                              corePracticeAreas: data.corePracticeAreas.map((a, i) =>
                                i === idx ? { ...a, title: e.target.value } : a
                              ),
                            })
                          }
                          className="flex-1 rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                        />
                        <select
                          value={area.category}
                          onChange={(e) =>
                            onUpdate({
                              ...data,
                              corePracticeAreas: data.corePracticeAreas.map((a, i) =>
                                i === idx
                                  ? {
                                      ...a,
                                      category: e.target.value as ProfileData['corePracticeAreas'][number]['category'],
                                    }
                                  : a
                              ),
                            })
                          }
                          className="rounded-lg border border-[#B9D2DC] px-2.5 py-2 text-xs"
                        >
                          <option value="LegalTech & IT">LegalTech &amp; IT</option>
                          <option value="Arbitration & ADR">Arbitration &amp; ADR</option>
                          <option value="Corporate & Cross-Border">Corporate &amp; Cross-Border</option>
                        </select>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdate({
                              ...data,
                              corePracticeAreas: data.corePracticeAreas.filter((_, i) => i !== idx),
                            })
                          }
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* MODULE 4: ARBITRATION & LISTS */}
            {activeModule === 'experience' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
                  Arbitration Panels, Publications &amp; Speaking
                </h2>

                <div className="rounded-xl border border-[#DCE7EC] bg-white p-6">
                  <div className="flex flex-wrap items-center gap-2 border-b border-[#DCE7EC] pb-4">
                    {(
                      [
                        ['publications', 'Publications'],
                        ['speakingEngagements', 'Speaking Panels'],
                        ['arbitrationInstitutions', 'Arbitration Panels'],
                        ['mootJudging', 'Moot Judging'],
                        ['memberships', 'Memberships'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setExpListKey(key)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          expListKey === key
                            ? 'bg-[#124E78] text-white'
                            : 'border border-[#DCE7EC] text-[#425B6B] hover:border-[#0E8A91]'
                        }`}
                      >
                        {label} ({data[key].length})
                      </button>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newListItem.trim()) return;
                      onUpdate({
                        ...data,
                        [expListKey]: [newListItem.trim(), ...data[expListKey]],
                      });
                      setNewListItem('');
                      notify('Added entry.');
                    }}
                    className="mt-4 flex gap-2"
                  >
                    <input
                      type="text"
                      value={newListItem}
                      onChange={(e) => setNewListItem(e.target.value)}
                      placeholder="Add new item to selected list..."
                      className="flex-1 rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 rounded-lg bg-[#124E78] px-4 py-2 text-xs font-semibold text-white"
                    >
                      <Plus size={15} /> Add
                    </button>
                  </form>

                  <ul className="mt-4 divide-y divide-[#DCE7EC] rounded-lg border border-[#DCE7EC]">
                    {data[expListKey].map((item, idx) => (
                      <li key={idx} className="flex items-center justify-between gap-2 px-3.5 py-2.5">
                        <span className="text-sm text-[#0C2333]">{item}</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              onUpdate({
                                ...data,
                                [expListKey]: moveItem(data[expListKey], idx, idx - 1),
                              })
                            }
                            disabled={idx === 0}
                            className="p-1 text-[#425B6B] disabled:opacity-30"
                          >
                            <ArrowUp size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdate({
                                ...data,
                                [expListKey]: moveItem(data[expListKey], idx, idx + 1),
                              })
                            }
                            disabled={idx === data[expListKey].length - 1}
                            className="p-1 text-[#425B6B] disabled:opacity-30"
                          >
                            <ArrowDown size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdate({
                                ...data,
                                [expListKey]: data[expListKey].filter((_, i) => i !== idx),
                              })
                            }
                            className="p-1 text-red-600 hover:bg-red-50 rounded"
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* MODULE 5: DOCUMENTS */}
            {activeModule === 'documents' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
                      Downloadable Documents &amp; PDFs
                    </h2>
                    <p className="mt-1 text-sm text-[#425B6B]">
                      Upload your own PDF documents directly or link to hosted files.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#124E78] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0A2E4A]">
                      <UploadSimple size={15} weight="bold" />
                      Upload New PDF
                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleDocumentUpload('new', f);
                          e.target.value = '';
                        }}
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdate({
                          ...data,
                          documents: [
                            ...data.documents,
                            {
                              id: `doc-${Date.now()}`,
                              title: 'New Document',
                              subtitle: 'Official Credential',
                              description: 'Document summary.',
                              fileUrl: '',
                              fileName: 'Document.pdf',
                              meta: 'PDF Document',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#124E78] bg-white px-3.5 py-2 text-xs font-semibold text-[#124E78] transition hover:bg-[#EBF7F8]"
                    >
                      <Plus size={15} /> Add Link
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  {data.documents.map((doc) => {
                    const isUploadedData = doc.fileUrl.startsWith('data:');
                    return (
                      <div
                        key={doc.id}
                        className="space-y-3 rounded-xl border border-[#DCE7EC] bg-white p-5 tile-shadow-sm"
                      >
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div>
                            <label className="mb-1 block text-xs font-semibold text-[#0C2333]">
                              Document Title
                            </label>
                            <input
                              type="text"
                              value={doc.title}
                              onChange={(e) =>
                                onUpdate({
                                  ...data,
                                  documents: data.documents.map((d) =>
                                    d.id === doc.id ? { ...d, title: e.target.value } : d
                                  ),
                                })
                              }
                              placeholder="Title"
                              className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm font-semibold focus:border-[#0E8A91] focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="mb-1 block text-xs font-semibold text-[#0C2333]">
                              Subtitle / Badge
                            </label>
                            <input
                              type="text"
                              value={doc.subtitle}
                              onChange={(e) =>
                                onUpdate({
                                  ...data,
                                  documents: data.documents.map((d) =>
                                    d.id === doc.id ? { ...d, subtitle: e.target.value } : d
                                  ),
                                })
                              }
                              placeholder="e.g., Official Credential"
                              className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                            />
                          </div>
                        </div>

                        {/* File Upload / URL Row */}
                        <div className="flex flex-wrap items-center gap-2 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] p-3">
                          <FilePdf size={22} weight="duotone" className="shrink-0 text-[#124E78]" />
                          {isUploadedData ? (
                            <div className="flex-1 text-xs">
                              <p className="font-semibold text-[#0C2333]">{doc.fileName}</p>
                              <p className="text-[#14735D]">Uploaded PDF ready · {doc.meta}</p>
                            </div>
                          ) : (
                            <input
                              type="text"
                              value={doc.fileUrl}
                              onChange={(e) =>
                                onUpdate({
                                  ...data,
                                  documents: data.documents.map((d) =>
                                    d.id === doc.id ? { ...d, fileUrl: e.target.value } : d
                                  ),
                                })
                              }
                              placeholder="Paste PDF URL or upload a file →"
                              className="flex-1 rounded-lg border border-[#B9D2DC] bg-white px-3 py-1.5 text-sm focus:border-[#0E8A91] focus:outline-none"
                            />
                          )}
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#124E78] bg-white px-3 py-1.5 text-xs font-semibold text-[#124E78] transition hover:bg-[#EBF7F8]">
                            <UploadSimple size={14} weight="bold" />
                            {isUploadedData ? 'Replace PDF' : 'Upload PDF'}
                            <input
                              type="file"
                              accept="application/pdf,.pdf"
                              className="hidden"
                              onChange={(e) => {
                                const f = e.target.files?.[0];
                                if (f) handleDocumentUpload(doc.id, f);
                                e.target.value = '';
                              }}
                            />
                          </label>
                        </div>

                        <div>
                          <label className="mb-1 block text-xs font-semibold text-[#0C2333]">
                            Description
                          </label>
                          <textarea
                            rows={2}
                            value={doc.description}
                            onChange={(e) =>
                              onUpdate({
                                ...data,
                                documents: data.documents.map((d) =>
                                  d.id === doc.id ? { ...d, description: e.target.value } : d
                                ),
                              })
                            }
                            className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm focus:border-[#0E8A91] focus:outline-none"
                          />
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <span className="text-xs text-[#425B6B]">{doc.meta}</span>
                          <button
                            type="button"
                            onClick={() =>
                              onUpdate({
                                ...data,
                                documents: data.documents.filter((d) => d.id !== doc.id),
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline"
                          >
                            <Trash size={14} /> Remove Document
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* MODULE 6: CONTACT & SOCIAL */}
            {activeModule === 'contact' && (
              <div className="space-y-6">
                <h2 className="font-display text-3xl font-semibold text-[#0C2333]">
                  Contact &amp; Social Profiles
                </h2>

                <div className="grid grid-cols-1 gap-4 rounded-xl border border-[#DCE7EC] bg-white p-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Contact Email</label>
                    <input
                      type="email"
                      value={data.contact.email}
                      onChange={(e) =>
                        onUpdate({
                          ...data,
                          contact: { ...data.contact, email: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Locations</label>
                    <input
                      type="text"
                      value={data.contact.locations}
                      onChange={(e) =>
                        onUpdate({
                          ...data,
                          contact: { ...data.contact, locations: e.target.value },
                        })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold">LinkedIn URL</label>
                    <input
                      type="url"
                      value={data.contact.social.linkedin}
                      onChange={(e) =>
                        onUpdate({
                          ...data,
                          contact: {
                            ...data.contact,
                            social: { ...data.contact.social, linkedin: e.target.value },
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold">Instagram URL</label>
                    <input
                      type="url"
                      value={data.contact.social.instagram}
                      onChange={(e) =>
                        onUpdate({
                          ...data,
                          contact: {
                            ...data.contact,
                            social: { ...data.contact.social, instagram: e.target.value },
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-semibold">ORCID URL</label>
                    <input
                      type="url"
                      value={data.contact.social.orcid}
                      onChange={(e) =>
                        onUpdate({
                          ...data,
                          contact: {
                            ...data.contact,
                            social: { ...data.contact.social, orcid: e.target.value },
                          },
                        })
                      }
                      className="w-full rounded-lg border border-[#B9D2DC] px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
};
