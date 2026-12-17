import { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';

const DISMISS_KEY = 'atsense_domain_notice_dec20_v2';

export default function DomainMigrationBanner() {
    const [dismissed, setDismissed] = useState(true);

    useEffect(() => {
        try {
            const host = window.location.hostname.toLowerCase();
            if (host !== 'atsense.online' && host !== 'www.atsense.online') {
                setDismissed(true);
                return;
            }
            const saved = localStorage.getItem(DISMISS_KEY);
            setDismissed(saved === '1');
        } catch {
            setDismissed(true);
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
            className="w-full bg-gradient-to-r from-emerald-300 via-teal-200 to-cyan-300 text-slate-950 border-b border-emerald-500/30 relative z-30 shadow-sm"
        >
            <div className="max-w-[1680px] mx-auto px-10 sm:px-14 py-2.5 flex items-center justify-center min-h-[44px]">
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950 text-white text-xs font-extrabold tracking-tight shadow-md">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                        <span className="text-slate-300">atsense.online</span>
                        <ArrowRight size={12} className="text-cyan-300 shrink-0" />
                        <span className="text-emerald-300">atsense.in</span>
                    </span>

                    <p className="text-[13px] sm:text-sm font-bold text-slate-950 leading-snug">
                        We&apos;re moving to our new home on{' '}
                        <span className="underline decoration-slate-950/60 decoration-2 underline-offset-2 font-black">
                            December 20
                        </span>
                        <span className="hidden md:inline font-semibold text-slate-900">
                            {' '}— all resumes, templates &amp; AI tools stay uninterrupted.
                        </span>
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Dismiss announcement"
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-800 hover:text-slate-950 hover:bg-slate-950/10 transition-colors"
                >
                    <X size={15} />
                </button>
            </div>
        </div>
    );
}
