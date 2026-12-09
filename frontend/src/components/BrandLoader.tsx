import Logo from './Logo';

interface BrandLoaderProps {
    label?: string;
    dark?: boolean;
    fullScreen?: boolean;
    className?: string;
}

/**
 * Branded ATSense loader with orbital scanner ring, animated wordmark, and progress sweep.
 */
export default function BrandLoader({
    label = 'Loading ATSense…',
    dark = false,
    fullScreen = false,
    className = '',
}: BrandLoaderProps) {
    return (
        <div
            role="status"
            aria-live="polite"
            className={`flex flex-col items-center justify-center px-6 ${
                fullScreen ? 'min-h-[70vh] w-full' : 'py-16 w-full'
            } ${className}`}
        >
            {/* Orbital Scanner Badge */}
            <div className="relative flex items-center justify-center w-20 h-20 mb-4">
                {/* Ambient glow */}
                <div
                    className={`absolute inset-0 rounded-full blur-xl ${
                        dark ? 'bg-indigo-500/25' : 'bg-indigo-500/15'
                    }`}
                />
                {/* Outer orbit track + spinning cyan/indigo arc */}
                <div
                    className={`absolute inset-0 rounded-full border-2 ${
                        dark ? 'border-white/10' : 'border-indigo-100'
                    }`}
                />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 border-r-cyan-400 animate-spin" />

                {/* ATSense Logo core */}
                <div className="relative z-10 flex items-center justify-center">
                    <Logo className="w-11 h-11" animate />
                </div>
            </div>

            {/* Brand Wordmark */}
            <div className="flex items-center gap-0.5 text-xl font-black tracking-tight select-none mb-3">
                <span className={dark ? 'text-white' : 'text-slate-950'}>AT</span>
                <span className="gradient-text-animated">Sense</span>
            </div>

            {/* Smooth Progress Sweep Bar */}
            <div
                className={`w-36 h-1 rounded-full overflow-hidden mb-3 ${
                    dark ? 'bg-white/10' : 'bg-slate-200/80'
                }`}
            >
                <div className="w-1/2 h-full rounded-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-violet-500 animate-loader-glide" />
            </div>

            {/* Contextual Status Label */}
            {label && (
                <p
                    className={`text-xs font-bold tracking-wide ${
                        dark ? 'text-slate-400' : 'text-slate-500'
                    }`}
                >
                    {label}
                </p>
            )}
        </div>
    );
}
