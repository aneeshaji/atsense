export default function Logo({
    className = "w-9 h-9",
    animate = true,
}: {
    className?: string;
    animate?: boolean;
}) {
    return (
        <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`${className} shrink-0 transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_4px_14px_rgba(99,102,241,0.35)]`}
            role="img"
            aria-label="ATSense Logo"
        >
            <defs>
                <linearGradient id="ats-orb-bg" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0F172A" />
                    <stop offset="50%" stopColor="#1E1B4B" />
                    <stop offset="100%" stopColor="#312E81" />
                </linearGradient>
                <linearGradient id="ats-ring-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="50%" stopColor="#818CF8" />
                    <stop offset="100%" stopColor="#34D399" />
                </linearGradient>
                <linearGradient id="ats-peak-l" x1="10" y1="30" x2="22" y2="8" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6366F1" />
                    <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
                <linearGradient id="ats-peak-r" x1="20" y1="8" x2="31" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#E0E7FF" />
                    <stop offset="100%" stopColor="#A78BFA" />
                </linearGradient>
                <linearGradient id="ats-beam" x1="11" y1="24" x2="29" y2="20" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="100%" stopColor="#22D3EE" />
                </linearGradient>
            </defs>

            {/* Luminous Dark Glass App Badge */}
            <rect x="2" y="2" width="36" height="36" rx="11" fill="url(#ats-orb-bg)" />
            <rect
                x="2.6"
                y="2.6"
                width="34.8"
                height="34.8"
                rx="10.4"
                stroke="url(#ats-ring-grad)"
                strokeWidth="1.25"
                strokeOpacity="0.75"
            />

            {/* Sculptural Split 'A' Prism */}
            <path d="M20 8.5L10.2 29.5H15.1L21.5 14.5L20 8.5Z" fill="url(#ats-peak-l)" />
            <path d="M20 8.5L24.9 29.5H29.8L22.2 12.2C21.5 10.4 20.8 9.2 20 8.5Z" fill="url(#ats-peak-r)" />

            {/* Kinetic Signal Arc */}
            <path
                d="M12.2 23.8C16.2 21.6 22.8 20.4 28.2 21.2"
                stroke="url(#ats-beam)"
                strokeWidth="2.4"
                strokeLinecap="round"
            />

            {/* Live AI Pulse Node */}
            <circle cx="28" cy="12" r="2.2" fill="#34D399">
                {animate && (
                    <animate
                        attributeName="opacity"
                        values="0.5;1;0.5"
                        dur="2s"
                        repeatCount="indefinite"
                    />
                )}
            </circle>
        </svg>
    );
}

/**
 * Animated modern ATSense brand lockup used across Navbar, Footer, and auth screens.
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
        <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
            <Logo className={iconSizes[size]} animate />
            <span className={`font-black tracking-tight leading-none ${textSizes[size]} ${dark ? "text-white" : "text-slate-950"}`}>
                <span>AT</span>
                <span className="gradient-text-animated">Sense</span>
            </span>
        </span>
    );
}
