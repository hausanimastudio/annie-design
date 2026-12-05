"use client";

import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

type LocaleSwitcherProps = {
  locale: Locale;
  label: string;
};

const OPTIONS: { code: Locale; label: string; nativeLabel: string }[] = [
  { code: "en", label: "English", nativeLabel: "English" },
  { code: "nl", label: "Dutch", nativeLabel: "Nederlands" },
  { code: "fr", label: "French", nativeLabel: "Français" },
  { code: "es", label: "Spanish", nativeLabel: "Español" },
  { code: "th", label: "Thai", nativeLabel: "ไทย" },
];

export default function LocaleSwitcher({ locale, label }: LocaleSwitcherProps) {
  const pathname = usePathname() ?? "/";

  return (
    <details className="group relative">
      <summary
        aria-label={label}
        className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-sm font-medium text-ink shadow-sm transition hover:border-accent hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="size-4 text-muted">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M3.5 12h17M12 3c2.2 2.4 3.3 5.4 3.3 9S14.2 18.6 12 21c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span>{locale.toUpperCase()}</span>
        <svg aria-hidden="true" viewBox="0 0 12 12" fill="none" className="size-3 text-muted transition group-open:rotate-180">
          <path d="m2.5 4.5 3.5 3 3.5-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>

      <div className="absolute right-0 top-[calc(100%+0.5rem)] z-50 hidden min-w-48 rounded-xl border border-line bg-white p-1.5 shadow-lg group-open:block group-hover:block">
        {OPTIONS.map((option) => {
          const isActive = option.code === locale;
          const href = `/api/locale?l=${option.code}&back=${encodeURIComponent(pathname)}`;

          return (
            <a
              key={option.code}
              href={href}
              lang={option.code}
              aria-current={isActive ? "true" : undefined}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm transition ${isActive ? "bg-pale font-semibold text-ink" : "text-body hover:bg-pale/70 hover:text-ink"}`}
            >
              <span>{option.nativeLabel}</span>
              <span className="flex items-center gap-2 text-xs text-muted">
                {option.label}
                {isActive && <span aria-label="Current language" className="text-accent">✓</span>}
              </span>
            </a>
          );
        })}
      </div>
    </details>
  );
}
