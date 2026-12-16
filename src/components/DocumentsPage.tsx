import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FilePdf, DownloadSimple, Eye, ArrowSquareOut } from '@phosphor-icons/react';
import type { ProfileData, DocumentAttachment } from '../data/profileData';
import { SamarkandCornerWatermark, SamarkandPageHeader } from './SamarkandMotif';

interface DocumentsPageProps {
  data: ProfileData;
}

export const DocumentsPage: React.FC<DocumentsPageProps> = ({ data }) => {
  const [previewDocId, setPreviewDocId] = useState<string | null>(data.documents[0]?.id ?? null);
  const previewDoc =
    data.documents.find((d) => d.id === previewDocId) ?? data.documents[0] ?? null;

  const handleOpenInNewTab = (doc: DocumentAttachment) => {
    if (doc.fileUrl.startsWith('data:')) {
      const [header, base64] = doc.fileUrl.split(',');
      const mime = header.match(/:(.*?);/)?.[1] || 'application/pdf';
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      const blob = new Blob([bytes], { type: mime });
      const blobUrl = URL.createObjectURL(blob);
      window.open(blobUrl, '_blank', 'noopener,noreferrer');
    } else {
      window.open(doc.fileUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-6xl px-6 py-10 md:py-14"
    >
      <SamarkandPageHeader
        eyebrow="Downloadable Credentials"
        title="CV & Official Documents"
        description="Access and download Begaim Kaibyldaeva's full Curriculum Vitae directly as a PDF document."
      />

      {/* Document Cards */}
      <div
        className={`mt-10 grid grid-cols-1 gap-6 ${
          data.documents.length > 1 ? 'md:grid-cols-2' : ''
        }`}
      >
        {data.documents.map((doc) => {
          const isSelected = previewDoc?.id === doc.id;
          return (
            <div
              key={doc.id}
              className={`relative flex flex-col justify-between overflow-hidden rounded-xl border p-6 transition tile-shadow-sm ${
                isSelected
                  ? 'border-[#0E8A91] bg-[#F7FAFB]'
                  : 'border-[#DCE7EC] bg-white hover:border-[#0E8A91]/60'
              }`}
            >
              <SamarkandCornerWatermark className="absolute -right-8 -bottom-8 h-32 w-32 opacity-40" />

              <div className="relative">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#EBF7F8] text-[#124E78]">
                    <FilePdf size={28} weight="duotone" />
                  </div>
                  <span className="rounded-md border border-[#DCE7EC] bg-white px-2.5 py-1 text-xs font-semibold text-[#425B6B]">
                    {doc.meta}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-semibold text-[#0C2333]">
                  {doc.title}
                </h2>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                  {doc.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#425B6B]">{doc.description}</p>
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-3 border-t border-[#DCE7EC] pt-4">
                <a
                  href={doc.fileUrl}
                  download={doc.fileName}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-[#124E78] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0B3554] active:scale-[0.98]"
                >
                  <DownloadSimple size={16} weight="bold" />
                  Download PDF
                </a>

                <button
                  type="button"
                  onClick={() => setPreviewDocId(doc.id)}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#124E78] bg-white px-4 py-2 text-xs font-semibold text-[#124E78] transition hover:bg-[#EBF7F8]"
                >
                  <Eye size={16} weight="duotone" />
                  Preview Below
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenInNewTab(doc)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#425B6B] transition hover:text-[#124E78]"
                >
                  Open Tab
                  <ArrowSquareOut size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline PDF Viewer */}
      {previewDoc && (
        <div className="mt-10 overflow-hidden rounded-xl border border-[#DCE7EC] bg-white tile-shadow">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DCE7EC] bg-[#F7FAFB] px-5 py-3.5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#0E8A91]">
                Document Preview
              </p>
              <p className="text-sm font-semibold text-[#0C2333]">{previewDoc.title}</p>
            </div>
            <a
              href={previewDoc.fileUrl}
              download={previewDoc.fileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#124E78] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#0B3554]"
            >
              <DownloadSimple size={14} weight="bold" />
              Save Copy
            </a>
          </div>
          <iframe
            src={previewDoc.fileUrl}
            title={previewDoc.title}
            className="h-[680px] w-full bg-[#F7FAFB]"
          />
        </div>
      )}
    </motion.div>
  );
};
