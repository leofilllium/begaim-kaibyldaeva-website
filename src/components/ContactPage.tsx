import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  EnvelopeSimple,
  Phone,
  MapPin,
  LinkedinLogo,
  InstagramLogo,
  IdentificationCard,
  PaperPlaneTilt,
  CheckCircle,
} from '@phosphor-icons/react';
import type { ProfileData } from '../data/profileData';
import { SamarkandPageHeader } from './SamarkandMotif';

interface ContactPageProps {
  data: ProfileData;
}

export const ContactPage: React.FC<ContactPageProps> = ({ data }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Arbitration Appointment Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className="mx-auto max-w-6xl px-6 py-10 md:py-14"
    >
      <SamarkandPageHeader
        eyebrow="Inquiries & Appointments"
        title="Contact"
        description="For arbitral appointments, LegalTech & cybersecurity advisory, ADR training, or international speaking invitations."
      />

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Direct Contact & Social Cards */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-xl border border-[#DCE7EC] bg-[#F7FAFB] p-6">
            <h2 className="font-display text-2xl font-semibold text-[#0C2333]">Direct Channels</h2>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#124E78] border border-[#DCE7EC]">
                  <EnvelopeSimple size={18} weight="duotone" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#425B6B]">
                    Email
                  </p>
                  <a
                    href={`mailto:${data.contact.email}`}
                    className="text-sm font-semibold text-[#124E78] hover:text-[#0E8A91]"
                  >
                    {data.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0E8A91] border border-[#DCE7EC]">
                  <Phone size={18} weight="duotone" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#425B6B]">
                    Telephone
                  </p>
                  <div className="mt-0.5 space-y-1">
                    {data.contact.phones.map((phone) => (
                      <a
                        key={phone.number}
                        href={`tel:${phone.number.replace(/\s+/g, '')}`}
                        className="block text-sm font-semibold text-[#0C2333] hover:text-[#0E8A91]"
                      >
                        {phone.number}{' '}
                        <span className="font-normal text-[#425B6B]">({phone.region})</span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#14735D] border border-[#DCE7EC]">
                  <MapPin size={18} weight="duotone" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#425B6B]">
                    Jurisdictions
                  </p>
                  <p className="text-sm font-medium text-[#0C2333]">{data.contact.locations}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Profiles */}
          <div className="rounded-xl border border-[#DCE7EC] bg-white p-6 tile-shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#0C2333]">
              Social &amp; Academic Profiles
            </h2>
            <div className="mt-4 space-y-2.5">
              <a
                href={data.contact.social.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#DCE7EC] px-4 py-3 text-sm font-semibold text-[#0C2333] transition hover:border-[#124E78] hover:bg-[#F7FAFB]"
              >
                <span className="flex items-center gap-2.5">
                  <LinkedinLogo size={20} weight="fill" className="text-[#124E78]" />
                  LinkedIn — Begaim Kaibyldaeva
                </span>
                <span className="text-xs font-medium text-[#0E8A91]">View</span>
              </a>

              <a
                href={data.contact.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#DCE7EC] px-4 py-3 text-sm font-semibold text-[#0C2333] transition hover:border-[#0E8A91] hover:bg-[#EBF7F8]/50"
              >
                <span className="flex items-center gap-2.5">
                  <InstagramLogo size={20} weight="regular" className="text-[#0E8A91]" />
                  Instagram
                </span>
                <span className="text-xs font-medium text-[#0E8A91]">View</span>
              </a>

              <a
                href={data.contact.social.orcid}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-[#DCE7EC] px-4 py-3 text-sm font-semibold text-[#0C2333] transition hover:border-[#14735D] hover:bg-[#ECF6F3]/60"
              >
                <span className="flex items-center gap-2.5">
                  <IdentificationCard size={20} weight="duotone" className="text-[#14735D]" />
                  ORCID — 0009-0003-0178-7677
                </span>
                <span className="text-xs font-medium text-[#14735D]">View</span>
              </a>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-[#DCE7EC] bg-white p-6 sm:p-8 tile-shadow-sm">
            <h2 className="font-display text-2xl font-semibold text-[#0C2333]">
              Send an Inquiry
            </h2>
            <p className="mt-1 text-sm text-[#425B6B]">
              Complete the form below or email directly at{' '}
              <a href={`mailto:${data.contact.email}`} className="font-medium text-[#124E78] underline">
                {data.contact.email}
              </a>
              .
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#14735D]/30 bg-[#ECF6F3] p-6">
                <div className="flex items-center gap-2.5 text-[#14735D]">
                  <CheckCircle size={24} weight="fill" />
                  <h3 className="font-sans text-base font-semibold">Inquiry Prepared</h3>
                </div>
                <p className="mt-2 text-sm text-[#0C2333]">
                  Thank you, {name}. You can also launch your email client directly with your message pre-filled below.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${data.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#124E78] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0B3554]"
                  >
                    Open in Email Client
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="rounded-lg border border-[#DCE7EC] bg-white px-4 py-2 text-xs font-semibold text-[#425B6B] hover:text-[#0C2333]"
                  >
                    Send Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name or institution"
                      className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3.5 py-2.5 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@organization.com"
                      className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3.5 py-2.5 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3.5 py-2.5 text-sm text-[#0C2333] focus:border-[#0E8A91] focus:outline-none"
                  >
                    <option>Arbitration Appointment Inquiry</option>
                    <option>LegalTech, AI &amp; Cybersecurity Advisory</option>
                    <option>Speaking / Guest Lecture Invitation</option>
                    <option>ADR &amp; Mediation Training</option>
                    <option>General Professional Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Please share brief details of the matter, timeline, or event..."
                    className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3.5 py-2.5 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#124E78] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0B3554] active:scale-[0.98]"
                >
                  <PaperPlaneTilt size={16} weight="bold" />
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
