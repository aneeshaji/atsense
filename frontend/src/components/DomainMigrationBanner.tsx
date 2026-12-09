import { useState, useEffect } from 'react';
import { Globe, ArrowRight, X } from 'lucide-react';

const DISMISS_KEY = 'atsense_domain_notice_dec20_dismissed';

export default function DomainMigrationBanner() {
    const [dismissed, setDismissed] = useState(true);

    useEffect(() => {
        try {
            const host = window.location.hostname.toLowerCase();
            // Do not show the pre-move warning once already on atsense.in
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
            className="w-full bg-gradient-to-r from-indigo-950 via-indigo-900 to-slate-900 text-white border-b border-indigo-400/25 relative z-30"
        >
            <div className="max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-2.5 flex items-center justify-between gap-3">
                <div className="flex items-center justify-center sm:justify-start flex-1 gap-2.5 min-w-0 text-xs sm:text-[13px] leading-snug">
                    <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-extrabold uppercase tracking-wider shrink-0">
                        <Globe size={11} />
                        Dec 20 Update
                    </span>

                    <p className="text-slate-100 font-medium whitespace-normal text-left">
                        <span className="font-bold text-white">Domain Upgrade Notice:</span>{' '}
                        ATSense is moving to{' '}
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/15 border border-white/20 font-extrabold text-cyan-300 mx-0.5">
                            atsense.in
                        </span>{' '}
                        on <strong className="text-white">December 20, 2026</strong>.{' '}
                        <span className="hidden lg:inline text-slate-300">
                            All free AI tools, templates &amp; existing links will continue working seamlessly.
                        </span>
                    </p>

                    <span className="hidden xl:inline-flex items-center gap-1 text-[11px] font-bold text-cyan-300 shrink-0">
                        <ArrowRight size={12} /> Bookmark atsense.in
                    </span>
                </div>

                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Dismiss domain update notice"
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors shrink-0"
                >
                    <X size={15} />
                </button>
            </div>
        </div>
    );
}
