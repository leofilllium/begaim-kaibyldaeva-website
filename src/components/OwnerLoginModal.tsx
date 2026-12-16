import React, { useState } from 'react';
import { X, LockKey, ShieldCheck, Eye, EyeSlash, WarningCircle } from '@phosphor-icons/react';
import { verifyOwnerLogin } from '../utils/ownerAuth';
import { SamarkandMajolicaStar } from './SamarkandMotif';

interface OwnerLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export const OwnerLoginModal: React.FC<OwnerLoginModalProps> = ({
  isOpen,
  onClose,
  onAuthenticated,
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const result = await verifyOwnerLogin(email, password);
      if (result.ok) {
        setPassword('');
        onAuthenticated();
      } else {
        setError(result.error || 'Authentication failed.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2E4A]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-auth-title"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#DCE7EC] bg-white tile-shadow">
        {/* Samarkand mosaic header strip */}
        <div
          className="h-2.5 w-full bg-cover bg-center"
          style={{ backgroundImage: "url('/images/samarkand-mosaic.jpg')" }}
          aria-hidden="true"
        />

        <div className="flex items-start justify-between border-b border-[#DCE7EC] bg-[#F7FAFB] px-6 py-5">
          <div className="flex items-center gap-3">
            <SamarkandMajolicaStar size={28} />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0E8A91]">
                Single-Owner Studio
              </p>
              <h2 id="owner-auth-title" className="font-display text-2xl font-semibold text-[#0C2333]">
                Website Constructor Access
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#425B6B] transition hover:bg-[#DCE7EC]/60 hover:text-[#0C2333]"
            aria-label="Close sign in dialog"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="flex items-start gap-2.5 rounded-lg border border-[#DCE7EC] bg-[#F7FAFB] px-3.5 py-2.5 text-xs text-[#425B6B]">
            <ShieldCheck size={18} weight="duotone" className="mt-0.5 shrink-0 text-[#124E78]" />
            <span>
              Restricted to the sole designated website owner. Public registration is disabled.
            </span>
          </div>

          {error && (
            <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              <WarningCircle size={16} weight="fill" className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label htmlFor="owner-email" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
              Owner Email
            </label>
            <input
              id="owner-email"
              name="owner-email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="begaimkaibyldaeva@gmail.com"
              className="w-full rounded-lg border border-[#B9D2DC] bg-white px-3.5 py-2.5 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="owner-password" className="mb-1.5 block text-xs font-semibold text-[#0C2333]">
              Owner Passcode
            </label>
            <div className="relative">
              <input
                id="owner-password"
                name="owner-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter owner passcode"
                className="w-full rounded-lg border border-[#B9D2DC] bg-white py-2.5 pr-10 pl-3.5 text-sm text-[#0C2333] placeholder:text-[#6B8594] focus:border-[#0E8A91] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#425B6B] hover:text-[#0C2333]"
                aria-label={showPassword ? 'Hide passcode' : 'Show passcode'}
              >
                {showPassword ? <EyeSlash size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#124E78] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0A2E4A] disabled:opacity-60 active:scale-[0.98]"
          >
            <LockKey size={17} weight="bold" />
            {submitting ? 'Verifying...' : 'Unlock Constructor'}
          </button>
        </form>
      </div>
    </div>
  );
};
