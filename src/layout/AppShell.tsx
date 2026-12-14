import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import CommandPalette from '../components/search/CommandPalette';
import SiteFooter from './SiteFooter';
import SiteNavbar from './SiteNavbar';

export default function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F5F0] bg-[radial-gradient(#D6D1C7_1px,transparent_1px)] [background-size:20px_20px] font-sans text-[#0B1020] antialiased">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-slate-950 focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to main content
      </a>

      <SiteNavbar />

      <main id="main-content" className="flex-1 pt-16">
        <Outlet />
      </main>

      <SiteFooter />
      <CommandPalette />
    </div>
  );
}
