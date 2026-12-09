import { useState, useEffect } from 'react';
import { Info, X } from 'lucide-react';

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
            className="w-full bg-amber-50 border-b border-amber-200 text-slate-900 relative z-30"
        >
            <div className="max-w-[1680px] mx-auto px-10 sm:px-14 py-2.5 flex items-center justify-center">
                <p className="flex flex-wrap items-center justify-center gap-x-1.5 text-center text-[13px] sm:text-sm font-medium text-slate-800 leading-snug">
                    <Info size={15} className="text-amber-600 shrink-0 mr-0.5" />
                    <span>
                        ATSense is moving to{' '}
                        <strong className="font-extrabold text-indigo-700">atsense.in</strong>{' '}
                        on <strong className="font-bold text-slate-950">December 20</strong>.
                    </span>
                    <span className="hidden md:inline text-slate-600">
                        All resumes, templates, and AI tools will continue working without interruption.
                    </span>
                </p>

                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Dismiss announcement"
                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-amber-200/60 transition-colors"
                >
                    <X size={15} />
                </button>
            </div>
        </div>
    );
}
