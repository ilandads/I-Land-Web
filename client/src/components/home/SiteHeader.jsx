export default function SiteHeader({
  companyName,
  hasClients,
  menu,
  setMenu,
  scrolled,
  activeSection,
  jump,
  openAbout,
  theme,
  setTheme,
}) {
  const links = [
    ["Home", "home"],
    ["About us", "about-page"],
    ["Services", "services"],
    ["Completed Projects", "work"],
    ...(hasClients ? [["Clients", "clients"]] : []),
    ["Contact", "contact"],
  ];

  return (
    <header className={`site-header fixed inset-x-0 top-0 z-50 px-4 pt-4 transition-all duration-300 sm:px-6 ${scrolled ? "pt-2" : ""}`}>
      <div className="site-header-panel relative mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#061226]/80 px-4 py-3 shadow-[0_12px_48px_rgba(0,0,0,.28)] backdrop-blur-xl sm:px-6">
        <button className="flex shrink-0 items-center" type="button" onClick={() => jump("home")} aria-label={`${companyName}, home`}>
          <img src="/brand-logo.webp" alt={companyName} className="h-11 w-auto brightness-0 invert sm:h-12" />
        </button>
        <nav id="primary-navigation" className={`${menu ? "flex" : "hidden"} absolute left-0 right-0 top-[calc(100%+10px)] flex-col gap-1 rounded-3xl border border-white/10 bg-[#061226]/95 p-4 shadow-2xl backdrop-blur-xl md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          {links.map(([label, item]) => (
            <button className={`rounded-full px-4 py-2.5 text-left text-sm transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 md:text-center ${activeSection === item ? "bg-sky-300/15 text-sky-100 ring-1 ring-inset ring-sky-300/30" : "text-slate-300 hover:bg-white/[.06] hover:text-white"}`} type="button" onClick={() => item === "about-page" ? openAbout() : jump(item)} key={item} aria-current={activeSection === item ? "location" : undefined}>
              {label}
            </button>
          ))}
          <button className="mt-2 rounded-full bg-white/[.06] px-5 py-3 text-left text-sm font-semibold text-white transition hover:bg-white/10 md:hidden" type="button" onClick={() => jump("contact")}>Start a project <span aria-hidden="true">↗</span></button>
        </nav>
        <div className="flex items-center gap-2">
          <button className="theme-toggle grid size-10 place-items-center rounded-full border border-white/10 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400" type="button" onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            <span className="text-xl leading-none" aria-hidden="true">{theme === "dark" ? "☼" : "◐"}</span>
          </button>
          <button className="hidden rounded-full bg-gradient-to-r from-blue-500 to-sky-400 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_28px_rgba(22,135,255,.24)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_32px_rgba(22,135,255,.4)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 md:inline-flex" type="button" onClick={() => jump("contact")}>Start a project <span className="ml-2" aria-hidden="true">↗</span></button>
          <button className="grid size-10 place-items-center rounded-full border border-white/10 text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-400 md:hidden" type="button" onClick={() => setMenu((value) => !value)} aria-expanded={menu} aria-controls="primary-navigation" aria-label={menu ? "Close navigation menu" : "Open navigation menu"}>
            <span className="text-xl leading-none" aria-hidden="true">{menu ? "×" : "☰"}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
