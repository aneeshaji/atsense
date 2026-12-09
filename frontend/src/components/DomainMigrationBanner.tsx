import { useState, useEffect } from 'react';
import { Sparkles, X } from 'lucide-react';

const DISMISS_KEY = 'atsense_domain_notice_dec20_dismissed';

export default function DomainMigrationBanner() {
    const [dismissed, setDismissed] = useState(true);

    useEffect(() => {
        try {
            const host = window.location.hostname.toLowerCase();
            if (host === 'atsense.in' || host.endsWith('.atsense.in')) {
                setDismissed(true);
                return;
            }
            const saved = localStorage.getItem(DISMISS_KEY);
            setDismissed(saved === '1');
        } catch {
            setDismissed(false);
        }
    }, []);

    const handleDismiss = () => {
        setDismissed(true);
        try {
            localStorage.setItem(DISMISS_KEY, '1');
        } catch {
            // ignore storage errors
        }
    };

    if (dismissed) return null;

    return (
        <div
            role="region"
            aria-label="Domain migration announcement"
            className="w-full bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 text-white relative z-30 overflow-hidden shadow-sm"
        >
            {/* Subtle luminous ambient glow */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(56,189,248,0.22),transparent_45%),radial-gradient(circle_at_80%_50%,rgba(232,121,249,0.2),transparent_45%)]" />

            <div className="relative max-w-[1680px] mx-auto px-10 sm:px-14 py-2 flex items-center justify-center min-h-[38px]">
                <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-xs sm:text-[13px] font-medium tracking-tight">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/15 border border-white/25 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur-sm">
                        <Sparkles size={10} className="text-amber-300" />
                        Update
                    </span>

                    <span className="text-white/95">
                        We&apos;re moving to{' '}
                        <strong className="inline-flex items-center px-2 py-0.5 rounded-md bg-white text-indigo-700 font-black shadow-sm mx-0.5">
                            atsense.in
                        </strong>{' '}
                        on <strong className="font-extrabold text-white underline decoration-cyan-300/70 underline-offset-2">December 20</strong>
                    </span>

                    <span className="hidden md:inline text-white/80 text-xs">
                        · All tools, templates &amp; links stay seamless
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Dismiss announcement"
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1 rounded-md text-white/75 hover:text-white hover:bg-white/15 transition-colors"
                >
                    <X size={14} />
                </button>
            </div>
        </div>
    );
}
