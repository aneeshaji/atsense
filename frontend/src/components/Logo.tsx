export default function Logo({
    className = "w-9 h-9",
    animate = false,
}: {
    className?: string;
    animate?: boolean;
}) {
    return (
        <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`${className} shrink-0 transition-transform duration-300 group-hover:scale-105`}
            role="img"
            aria-label="ATSense Logo"
        >
            <defs>
                <linearGradient id="ats-badge-bg" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="55%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#7C3AED" />
                </linearGradient>
                <linearGradient id="ats-spark" x1="10" y1="28" x2="30" y2="10" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E0E7FF" />
                    <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <linearGradient id="ats-accent" x1="13" y1="24" x2="29" y2="24" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
            </defs>

            {/* Crisp Rounded Squircle App Icon */}
            <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#ats-badge-bg)" />
            <rect x="2.5" y="2.5" width="35" height="35" rx="9.5" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />

            {/* Architectural 'A' Document Apex */}
            <path
                d="M20 9.5L10.8 29.5H15.2L20 18.6L24.8 29.5H29.2L20 9.5Z"
                fill="url(#ats-spark)"
            />

            {/* Verified Signal Check / Scan Crossbar */}
            <path
                d="M14.5 23.2L18.4 26.8L26.8 18.4"
                stroke="url(#ats-accent)"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={animate ? "animate-pulse" : ""}
            />
        </svg>
    );
}

/**
 * Unified ATSense brand lockup (Logo + Wordmark) used across navigation, footer, and auth views.
 */
export function BrandLogo({
    size = "md",
    dark = false,
}: {
    size?: "sm" | "md" | "lg";
    dark?: boolean;
}) {
    const iconSizes = {
        sm: "w-7 h-7",
        md: "w-9 h-9",
        lg: "w-11 h-11",
    };
    const textSizes = {
        sm: "text-lg",
        md: "text-xl",
        lg: "text-2xl",
    };

    return (
        <span className="inline-flex items-center gap-2.5 select-none">
            <Logo className={iconSizes[size]} />
            <span className={`font-black tracking-tight leading-none ${textSizes[size]} ${dark ? "text-white" : "text-slate-900"}`}>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">AT</span>
                <span>Sense</span>
            </span>
        </span>
    );
}
