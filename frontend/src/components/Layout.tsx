import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import DomainMigrationBanner from './DomainMigrationBanner';
import { useSettings } from '../context/SettingsContext';
import Maintenance from '../pages/Maintenance';

const Layout = () => {
    const location = useLocation();
    const { settings, loading } = useSettings();
    const isMaintenance = String(settings?.maintenance_mode || '').toLowerCase() === 'true';
    const isAdminSession = Boolean(localStorage.getItem('admin_token'));

    if (!loading && isMaintenance && !isAdminSession) {
        return <Maintenance />;
    }
    
    // App/Workspace routes — inner max-w-7xl container, no footer
    const isAppTools = [
        '/builder', 
        '/job-matcher', 
        '/linkedin-optimizer', 
        '/interview-prep', 
        '/cover-letters', 
        '/preview'
    ].some(path => location.pathname.startsWith(path));

    // Full-width marketing pages — no padding or max-width wrapper at all
    // These pages manage their own section widths internally
    const isFullWidthPage = [
        '/',
        '/about',
        '/contact',
        '/blogs',
        '/blog',
        '/templates',
        '/resume-grader',
        '/community',
        '/tailor',
        '/vs',
    ].some(path =>
        path === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(path)
    );

    const renderContent = () => {
        if (isAppTools) {
            return (
                <main className="flex-1 py-6">
                    <div className="max-w-full mx-auto px-4 md:px-8 lg:px-12">
                        <Outlet />
                    </div>
                </main>
            );
        }

        if (isFullWidthPage) {
            return (
                <main className="flex-1 w-full">
                    <Outlet />
                </main>
            );
        }

        // Standard content pages (privacy, terms, security, guides, etc.)
        return (
            <main className="flex-1 w-full max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 py-8">
                <Outlet />
            </main>
        );
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {isMaintenance && isAdminSession && (
                <div className="bg-amber-500 text-slate-950 text-xs font-bold text-center py-1.5 px-4 z-[60]">
                    Maintenance Mode is ACTIVE — Public visitors see the maintenance page (visible to you because you are logged in as Admin).
                </div>
            )}
            {/* Navbar is always visible at the top */}
            <Navbar />

            <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden pt-16">
                <DomainMigrationBanner />
                {renderContent()}

                {/* Footer is hidden in App/Workspace views */}
                {!isAppTools && <Footer />}
            </div>
        </div>
    );
};

export default Layout;