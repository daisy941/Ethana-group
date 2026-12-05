export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] py-12">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#0B1E36]"
            >
              Ethana{' '}
              <span className="underline decoration-[#00D2C4] decoration-[3px] underline-offset-[4px]">
                Group
              </span>
            </a>
            <p className="mt-1.5 text-xs text-slate-500">
              d/b/a Nextdial Careers · Customer Experience &amp; Enterprise Growth
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6 text-sm text-slate-600"
          >
            <a href="#solutions" className="hover:text-[#0B1E36] transition-colors">
              Solutions
            </a>
            <a href="#about" className="hover:text-[#0B1E36] transition-colors">
              About
            </a>
            <a href="#operations" className="hover:text-[#0B1E36] transition-colors">
              Global Operations
            </a>
            <a href="#contact" className="hover:text-[#0B1E36] transition-colors">
              Contact
            </a>
          </nav>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>© 2026 Ethana Group (d/b/a Nextdial Careers). All rights reserved.</span>
          <a
            href="mailto:daisy@nextdialcareers.com?subject=Partner%20With%20Us%20%E2%80%94%20Ethana%20Group"
            className="font-medium text-[#0B1E36] hover:underline underline-offset-4"
          >
            daisy@nextdialcareers.com
          </a>
        </div>
      </div>
    </footer>
  );
}
