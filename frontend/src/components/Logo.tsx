export default function Logo({
    className = "w-8 h-8",
}: {
    className?: string;
    animate?: boolean;
}) {
    return (
        <svg
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`${className} shrink-0 transition-transform duration-300 group-hover:scale-105`}
            role="img"
            aria-label="ATSense Logo"
        >
            <defs>
                <linearGradient id="ats-blade-main" x1="6" y1="30" x2="26" y2="5" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#312E81" />
                    <stop offset="55%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
                <linearGradient id="ats-blade-wing" x1="18" y1="6" x2="31" y2="30" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#4F46E5" />
                </linearGradient>
            </defs>

            {/* Left ascending geometric blade */}
            <path
                d="M17.2 5L4.5 30H10.9L19.6 12.2L17.2 5Z"
                fill="url(#ats-blade-main)"
            />

            {/* Right precision fold + upward vector apex */}
            <path
                d="M17.2 5L25.1 30H31.5L21.6 9.8C20.5 7.2 19 5.5 17.2 5Z"
                fill="url(#ats-blade-wing)"
            />

            {/* Minimal forward signal slash / crossbar */}
            <path
                d="M11.6 22.8L25.4 18.2L23.9 22.7L10.1 26.8L11.6 22.8Z"
                fill="#0F172A"
                fillOpacity="0.9"
            />
        </svg>
    );
}

/**
 * Clean 2026 SaaS brand lockup used across Navbar, Footer, and auth screens.
 */
export function BrandLogo({
    size = "md",
    dark = false,
}: {
    size?: "sm" | "md" | "lg";
    dark?: boolean;
}) {
    const iconSizes = {
        sm: "w-6 h-6",
        md: "w-7 h-7",
        lg: "w-9 h-9",
    };
    const textSizes = {
        sm: "text-base",
        md: "text-[19px]",
        lg: "text-2xl",
    };

    return (
        <span className="inline-flex items-center gap-2 select-none">
            <Logo className={iconSizes[size]} />
            <span className={`tracking-[-0.035em] leading-none ${textSizes[size]} ${dark ? "text-white" : "text-slate-950"}`}>
                <span className="font-extrabold">AT</span>
                <span className="font-semibold text-indigo-600">Sense</span>
            </span>
        </span>
    );
}
