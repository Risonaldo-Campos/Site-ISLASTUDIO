'use client';

export default function CookieSettingsButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event('cookie-consent-open'))}
      className="hover:text-slate-400 transition-colors"
    >
      {label}
    </button>
  );
}
