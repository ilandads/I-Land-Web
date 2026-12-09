import { useEffect, useRef, useState } from "react";
import ContactForm from "./ContactForm.jsx";
import ProjectVideoWall from "./ProjectVideoWall.jsx";

const eyebrow =
  "mb-4 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[.22em] text-sky-300";
const wrap = "mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12";

function Action({ children, onClick, secondary = false, arrow = "↗" }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex min-h-14 items-center justify-center gap-3 rounded-full px-7 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 ${secondary ? "border border-white/10 bg-white/[.03] text-slate-200 hover:bg-white/[.08]" : "bg-gradient-to-r from-blue-500 to-sky-400 text-white shadow-[0_10px_36px_rgba(22,135,255,.25)] hover:shadow-[0_14px_42px_rgba(22,135,255,.42)]"}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform group-hover:translate-x-1"
      >
        {arrow}
      </span>
    </button>
  );
}

export default function PublicLanding({
  site,
  activeSection,
  jump,
  openProject,
  openService,
}) {
  const projects = site.projects || [];
  const servicesTrackRef = useRef(null);
  const [servicesPaused, setServicesPaused] = useState(false);
  const [workPage, setWorkPage] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedClient, setSelectedClient] = useState("");
  const projectsPerPage = 5;
  const clientProjects = selectedClient
    ? projects.filter(
        (project) =>
          project.client?.trim().toLowerCase() ===
          selectedClient.trim().toLowerCase(),
      )
    : projects;
  const categories = [
    ...new Set(clientProjects.map((project) => project.category || "Other")),
  ];
  const filteredProjects =
    selectedCategory === "All"
      ? clientProjects
      : clientProjects.filter(
          (project) => (project.category || "Other") === selectedCategory,
        );
  const pageCount = Math.ceil(filteredProjects.length / projectsPerPage);
  const visibleProjects = filteredProjects.slice(
    workPage * projectsPerPage,
    (workPage + 1) * projectsPerPage,
  );
  const services = site.services || [];
  const clients = site.clients || [];
  const socials = [
    ["Facebook", "https://www.facebook.com/ilandad"],
    ["YouTube", "https://www.youtube.com/@ILandAdvertising"],
    ["TikTok", "https://www.tiktok.com/@ilandadvertising"],
    ["Instagram", site.settings.instagram],
  ].filter(([, url]) => url && url !== "#home");
  const socialColors = {
    Facebook:
      "border-[#1877F2]/40 bg-[#1877F2]/10 text-[#1877F2] hover:border-[#1877F2]/70 hover:bg-[#1877F2]/20",
    YouTube:
      "border-[#FF0033]/40 bg-[#FF0033]/10 text-[#FF0033] hover:border-[#FF0033]/70 hover:bg-[#FF0033]/20",
    TikTok:
      "border-[#25F4EE]/35 bg-[#111827] text-[#25F4EE] hover:border-[#FE2C55]/70 hover:bg-[#FE2C55]/10",
    Instagram:
      "border-[#E1306C]/40 bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] text-white hover:brightness-110",
  };

  useEffect(() => {
    if (workPage >= pageCount && pageCount > 0) setWorkPage(pageCount - 1);
  }, [pageCount, workPage]);

  useEffect(() => {
    if (services.length < 2) return undefined;
    const track = servicesTrackRef.current;
    if (track) track.scrollLeft = track.scrollWidth;
    return undefined;
  }, [services.length]);

  useEffect(() => {
    if (services.length < 2 || servicesPaused) return undefined;

    const timer = window.setInterval(() => {
      const track = servicesTrackRef.current;
      if (!track) return;
      const cards = [...track.querySelectorAll("[data-service-card]")];
      const previousCard = [...cards]
        .reverse()
        .find((card) => card.offsetLeft < track.scrollLeft - 8);
      if (!previousCard || track.scrollLeft < 8) {
        track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
      } else {
        track.scrollTo({ left: previousCard.offsetLeft, behavior: "smooth" });
      }
    }, 5600);

    return () => window.clearInterval(timer);
  }, [services.length, servicesPaused]);

  return (
    <div className="site-shell min-h-screen overflow-hidden bg-[#020817] text-white selection:bg-sky-300 selection:text-[#020817]">
      <main>
        <section
          id="home"
          className="site-hero relative isolate mx-auto flex min-h-[760px] max-w-[1600px] items-center overflow-hidden px-5 pb-20 pt-36 sm:min-h-[820px] sm:px-8 lg:min-h-[900px] lg:px-12 lg:pb-28 lg:pt-40"
        >
          <div className="site-hero-backdrop pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_73%_43%,rgba(22,135,255,.19),transparent_38%),radial-gradient(ellipse_at_16%_5%,rgba(56,189,248,.09),transparent_36%),linear-gradient(180deg,#061226_0%,#020817_78%)]" />
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-[.16] [background-image:linear-gradient(rgba(148,163,184,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,.2)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
          <div className="pointer-events-none absolute -right-32 top-24 -z-10 size-[34rem] rounded-full bg-blue-600/15 blur-[130px]" />
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-8">
            <div className="relative z-10 order-2 max-w-3xl animate-[rise-in_.8s_ease-out_both] lg:order-1">
              <p className={eyebrow}>
                <span className="size-1.5 rounded-full bg-sky-400 shadow-[0_0_14px_#38bdf8]" />{" "}
                Creative advertising agency
              </p>
              <h1 className="max-w-4xl text-[clamp(3.8rem,9vw,8.7rem)] font-semibold leading-[.91] tracking-[-.075em]">
                Bold ideas.
                <br />
                <span className="text-[.62em] leading-[1.1] tracking-[-.055em] text-slate-100">
                  Powerful brands.
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-200 bg-clip-text text-transparent">
                  Real impact.
                </span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-7 text-slate-400 sm:mt-8 sm:text-lg sm:leading-8">
                From strategic thinking to production-ready advertising, we
                create experiences that people notice, remember and act on.
              </p>
              <div className="mt-9 flex flex-wrap gap-3 sm:mt-10">
                <Action onClick={() => jump("contact")}>Start a project</Action>
                <Action secondary arrow="↓" onClick={() => jump("work")}>
                  Explore our work
                </Action>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/[.08] pt-6 text-xs font-medium text-slate-500 sm:mt-16 sm:pt-7">
                <span>Strategy-led creativity</span>
                <span>Made to stand out</span>
                <span>Built for the real world</span>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <ProjectVideoWall projects={projects} openProject={openProject} />
            </div>
          </div>
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sky-300/20 to-transparent" />
        </section>

        <section
          id="services"
          className="border-y border-white/[.06] bg-[#061226]/55"
        >
          <div className={wrap}>
            <div className="mb-12 flex flex-col justify-between gap-5 sm:mb-16 lg:flex-row lg:items-end">
              <div>
                <p className={eyebrow}>What we do</p>
                <h2 className="max-w-3xl text-4xl font-semibold leading-[1.03] tracking-[-.055em] sm:text-6xl">
                  Built to make brands{" "}
                  <span className="text-slate-500">impossible to ignore.</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-6 text-slate-400 sm:text-base">
                From first spark to final installation, we give your brand a
                clear, consistent and compelling voice.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] border border-sky-200/10 bg-gradient-to-br from-sky-300/[.08] via-white/[.035] to-blue-500/[.08] p-3 shadow-[0_28px_90px_rgba(0,0,0,.32)] backdrop-blur-xl sm:rounded-[2.5rem] sm:p-6">
              <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-sky-400/10 blur-3xl" />
              <div
                ref={servicesTrackRef}
                className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                onMouseEnter={() => setServicesPaused(true)}
                onMouseLeave={() => setServicesPaused(false)}
                onFocusCapture={() => setServicesPaused(true)}
                onBlurCapture={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setServicesPaused(false);
                  }
                }}
                aria-label="Our services"
              >
              {services.map((service) => (
                <button
                  key={service._id}
                  data-service-card
                  type="button"
                  onClick={() => openService(service)}
                  aria-label={`View ${service.title} service details`}
                  className="group flex min-h-[300px] w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-white/[.08] bg-[#07162a]/80 p-4 text-left shadow-[0_12px_35px_rgba(0,0,0,.2)] transition duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:bg-[#0a1d36] hover:shadow-[0_22px_60px_rgba(0,0,0,.3)] sm:min-h-[340px] sm:w-[calc((100%-1rem)/2)] sm:rounded-[1.65rem] sm:p-7 xl:w-[calc((100%-2rem)/3)]"
                >
                  <span className="flex items-center justify-between text-xs tracking-[.12em] text-slate-500">
                    <span>{service.number || "✳"}</span>
                    <span className="grid size-8 place-items-center rounded-full border border-white/10 text-base text-slate-300 transition group-hover:bg-sky-300 group-hover:text-[#061226] sm:size-10 sm:text-lg">
                      ↗
                    </span>
                  </span>
                  {service.image ? (
                    <img
                      src={service.image}
                      alt=""
                      loading="lazy"
                      className="mt-4 min-h-32 w-full flex-1 rounded-lg object-cover opacity-80 sm:mt-5 sm:rounded-xl"
                    />
                  ) : (
                    <span
                      className="mt-5 text-2xl text-sky-300/80 sm:mt-8 sm:text-3xl"
                      aria-hidden="true"
                    >
                      ✳
                    </span>
                  )}
                  <span className="mt-auto pt-5 text-base font-semibold tracking-tight sm:pt-8 sm:text-2xl">
                    {service.title}
                  </span>
                  <span className="mt-2 max-w-sm text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">
                    {service.description}
                  </span>
                </button>
              ))}
              {services.length === 0 && (
                <p className="w-full rounded-2xl border border-white/10 p-6 text-slate-400">
                  Our services are being updated. Contact us to discuss your
                  next project.
                </p>
              )}
              </div>
              {services.length > 1 && (
                <div className="relative mt-3 flex items-center justify-between px-1 text-xs text-slate-500">
                  <span>Click to explore each service</span>
                  <div className="flex gap-2">
                    {["←", "→"].map((direction) => (
                      <button
                        key={direction}
                        type="button"
                        aria-label={direction === "←" ? "Previous service" : "Next service"}
                        onClick={() => {
                          const track = servicesTrackRef.current;
                          if (!track) return;
                          if (direction === "←" && track.scrollLeft < 8) {
                            track.scrollTo({ left: track.scrollWidth, behavior: "smooth" });
                          } else {
                            track.scrollBy({ left: (direction === "←" ? -1 : 1) * track.clientWidth * 0.8, behavior: "smooth" });
                          }
                        }}
                        className="grid size-10 place-items-center rounded-full border border-white/10 bg-white/[.04] text-base text-slate-200 transition hover:border-sky-300/40 hover:bg-sky-300/10"
                      >
                        {direction}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="site-marquee border-y border-sky-300/10 bg-[linear-gradient(100deg,#07172d,#0a2850_50%,#07172d)] py-7">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 text-center text-xs font-semibold uppercase tracking-[.2em] text-sky-100/80 sm:text-sm">
            <span>Think big</span>
            <span className="text-sky-400">✳</span>
            <span>Stay memorable</span>
            <span className="text-sky-400">✳</span>
            <span>Make an impact</span>
          </div>
        </section>

        <section id="work" className={wrap}>
          <div className="mb-11 flex flex-col justify-between gap-5 sm:mb-14 sm:flex-row sm:items-end">
            <div>
              <p className={eyebrow}>Selected work</p>
              <h2 className="text-4xl font-semibold tracking-[-.055em] sm:text-6xl">
                Work that <span className="text-sky-300">speaks louder.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-400">
              A selection of ideas brought to life for brands with something to
              say.
            </p>
          </div>
          {categories.length > 0 && (
            <div
              className="mb-7 flex flex-wrap gap-2"
              aria-label="Filter projects by category"
            >
              {["All", ...categories].map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setWorkPage(0);
                  }}
                  aria-pressed={selectedCategory === category}
                  className={`rounded-full border px-4 py-2 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${selectedCategory === category ? "border-sky-300 bg-sky-300 text-[#061226]" : "border-white/10 bg-white/[.03] text-slate-300 hover:border-sky-300/50 hover:text-white"}`}
                >
                  {category === "All" ? "All projects" : category}
                </button>
              ))}
            </div>
          )}
          {selectedClient && (
            <div className="mb-6 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span>
                Projects for{" "}
                <strong className="text-white">{selectedClient}</strong>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSelectedClient("");
                  setSelectedCategory("All");
                  setWorkPage(0);
                }}
                className="text-sky-300 underline decoration-sky-300/40 underline-offset-4 hover:text-white"
              >
                Show all projects
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
            {visibleProjects.map((project) => (
              <article
                key={project._id}
                className="group min-w-0"
              >
                <button
                  type="button"
                  onClick={() => openProject(project)}
                  aria-label={`View ${project.name} project`}
                  className="relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[.08] bg-[#0a1930] text-left shadow-[0_14px_38px_rgba(0,0,0,.16)] transition duration-300 hover:-translate-y-1 hover:border-sky-300/30 hover:shadow-[0_22px_50px_rgba(0,0,0,.24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 sm:aspect-[4/3] sm:rounded-[1.5rem]"
                >
                  <div
                    className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.035]"
                    style={
                      project.images?.[0]
                        ? undefined
                        : {
                            background: `radial-gradient(ellipse at 72% 25%, ${project.color || "#1687ff"}99, transparent 44%), linear-gradient(135deg, ${project.color || "#102e55"}, #071225 78%)`,
                            color: project.textColor || "#fff",
                          }
                    }
                  >
                    {project.images?.[0] ? (
                      <img
                        src={project.images[0]}
                        alt={project.name}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    ) : (
                      <div className="flex size-full flex-col justify-between p-6 sm:p-10">
                        <span className="text-xs font-semibold uppercase tracking-[.22em] opacity-75">
                          {project.label || project.category}
                        </span>
                        <span className="text-[clamp(8rem,24vw,18rem)] font-semibold leading-[.72] tracking-[-.11em]">
                          {project.mark || project.name?.charAt(0)}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[.18em] opacity-75">
                          {project.category}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/95 via-[#020817]/15 to-transparent opacity-90" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:gap-4 sm:p-6">
                    <div className="min-w-0">
                      <span className="mb-1.5 block truncate text-[9px] font-semibold uppercase tracking-[.16em] text-sky-300 sm:text-[10px] sm:tracking-[.2em]">
                        {project.category}
                      </span>
                      <h3 className="line-clamp-2 text-base font-semibold leading-snug tracking-tight sm:text-xl">
                        {project.name}
                      </h3>
                      <p className="mt-1.5 truncate text-[11px] text-slate-300 sm:text-xs">
                        {[project.client, project.location, project.year]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-sm transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-sky-300 group-hover:text-[#061226] sm:size-10">
                      ↗
                    </span>
                  </div>
                </button>
              </article>
            ))}
            {filteredProjects.length === 0 && (
              <p className="col-span-full rounded-2xl border border-white/10 p-6 text-slate-400">
                {projects.length === 0
                  ? "New projects are on the way. Get in touch to see how we can help your brand."
                  : selectedClient
                    ? `No completed projects are listed for ${selectedClient} yet.`
                    : `No completed projects in the ${selectedCategory} category yet.`}
              </p>
            )}
          </div>
          {pageCount > 1 && (
            <nav
              className="mt-8 flex flex-wrap items-center justify-center gap-2"
              aria-label="Work pages"
            >
              <button
                type="button"
                onClick={() => setWorkPage((page) => Math.max(0, page - 1))}
                disabled={workPage === 0}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-sky-300/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                ← Previous
              </button>
              {Array.from({ length: pageCount }, (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setWorkPage(index)}
                  aria-label={`Go to work page ${index + 1}`}
                  aria-current={workPage === index ? "page" : undefined}
                  className={`grid size-10 place-items-center rounded-full border text-sm transition ${workPage === index ? "border-sky-300 bg-sky-300 text-[#061226]" : "border-white/10 text-slate-300 hover:border-sky-300/50 hover:text-white"}`}
                >
                  {index + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  setWorkPage((page) => Math.min(pageCount - 1, page + 1))
                }
                disabled={workPage === pageCount - 1}
                className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-sky-300/50 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next →
              </button>
              <span className="sr-only" aria-live="polite">
                Page {workPage + 1} of {pageCount}
              </span>
            </nav>
          )}
        </section>

        {clients.length > 0 && (
          <section
            id="clients"
            className="border-y border-white/[.06] bg-[#061226]/55"
          >
            <div className={wrap}>
              <div className="mb-10">
                <p className={eyebrow}>Our clients</p>
                <h2 className="whitespace-nowrap text-[clamp(.9rem,4.6vw,3rem)] font-semibold tracking-[-.055em]">
                  Good work starts with{" "}
                  <span className="whitespace-nowrap text-slate-500">
                    good company.
                  </span>
                </h2>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {clients.map((client) => (
                  <article
                    key={client._id}
                    className={`flex items-center justify-center overflow-hidden rounded-2xl border border-white/[.07] bg-white/[.025] text-center ${client.logo ? "h-32 p-0" : "min-h-28 p-5"}`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedClient(client.name);
                        setSelectedCategory("All");
                        setWorkPage(0);
                        jump("work");
                      }}
                      aria-label={`View completed projects for ${client.name}`}
                      className="flex size-full items-center justify-center rounded-2xl bg-transparent p-5 text-center transition hover:bg-white/[.05] focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-300"
                    >
                      {client.logo ? (
                        <img
                          src={client.logo}
                          alt={client.name}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <span className="font-semibold text-slate-200">
                          {client.name}
                        </span>
                      )}
                    </button>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section
          id="contact"
          className="border-t border-white/[.07] bg-[radial-gradient(ellipse_at_85%_10%,rgba(22,135,255,.13),transparent_35%),#061226]"
        >
          <div
            className={`${wrap} grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20`}
          >
            <div>
              <p className={eyebrow}>Have a project in mind?</p>
              <h2 className="max-w-xl text-5xl font-semibold leading-[.98] tracking-[-.065em] sm:text-7xl">
                Let’s make it{" "}
                <span className="bg-gradient-to-r from-blue-400 to-sky-200 bg-clip-text text-transparent">
                  visible.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-slate-400">
                Tell us where you want to go. We’ll help you find a way to make
                people look.
              </p>
              <div className="mt-10 space-y-4 text-sm text-slate-300">
                {site.settings.email && (
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      className="block w-fit transition hover:text-sky-300"
                      href={`mailto:${site.settings.email}`}
                    >
                      {site.settings.email}
                    </a>
                  </div>
                )}
                {site.settings.phone &&
                  !site.settings.phone.includes("00 000") && (
                    <div className="space-y-1">
                      <p className="text-xs text-slate-400">Phone number</p>
                      <a
                        className="block w-fit transition hover:text-sky-300"
                        href={`tel:${site.settings.phone}`}
                      >
                        {site.settings.phone}
                      </a>
                    </div>
                  )}
              </div>
            </div>
            <div className="rounded-[1.7rem] border border-white/10 bg-[#071326]/85 p-5 shadow-[0_28px_90px_rgba(0,0,0,.28)] sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer reference-footer relative isolate overflow-hidden border-t border-white/[.08] bg-[#04132a] px-5 sm:px-8 lg:px-12">
        <span
          aria-hidden="true"
          className="footer-orbit footer-orbit-one pointer-events-none absolute -right-24 -top-44 -z-10 size-[26rem] rounded-full border border-sky-300/[.06]"
        />
        <span
          aria-hidden="true"
          className="footer-orbit footer-orbit-two pointer-events-none absolute -right-12 -top-32 -z-10 size-88 rounded-full border border-sky-300/6"
        />
        <div className="mx-auto max-w-7xl">
          <div className="footer-intro flex flex-col gap-2 border-b border-sky-200/10 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-sm leading-6 text-slate-300">
              A good idea should do more than look good. It should make people
              remember you.
            </p>
            <button
              type="button"
              onClick={() => jump("contact")}
              className="footer-intro-link inline-flex w-fit shrink-0 items-center gap-2 text-xs font-semibold text-sky-300 transition hover:text-white"
            >
              Start a project <span aria-hidden="true">↗</span>
            </button>
          </div>
          <div className="footer-main grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-start gap-5 py-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:grid-cols-[1.35fr_.9fr_1fr_1.2fr] xl:gap-7 xl:py-6">
            <section className="footer-brand row-span-2 sm:row-span-1">
              <img
                src="/brand-logo.webp"
                alt={site.settings.companyName}
                className="h-9 w-auto"
              />
              <p className="mt-2 max-w-xs text-xs leading-4 text-slate-400">
                {site.settings.tagline}
              </p>
              <div className="mt-3 flex gap-2">
                {socials.map(([label, url]) => (
                  <a
                    key={label}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    title={label}
                    className={`footer-social grid size-9 place-items-center rounded-lg border text-sm font-semibold transition hover:-translate-y-0.5 ${socialColors[label]}`}
                  >
                    {label === "Facebook" ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M13.4 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5h1.7V3.7c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2H7.2V13H10v8h3.4Z" />
                      </svg>
                    ) : label === "YouTube" ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
                      </svg>
                    ) : label === "TikTok" ? (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-5 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M19.6 6.2a5.7 5.7 0 0 1-3.5-4.8h-3.7v14.1a2.8 2.8 0 1 1-2.8-2.8c.4 0 .8.1 1.1.2V9.1a6.6 6.6 0 1 0 5.4 6.4V8.3a9.3 9.3 0 0 0 5.1 1.5V6.1c-.5.1-1.1.1-1.6.1Z" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        className="size-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        aria-hidden="true"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="5" />
                        <circle cx="12" cy="12" r="4" />
                        <circle
                          cx="17.5"
                          cy="6.5"
                          r="1"
                          fill="currentColor"
                          stroke="none"
                        />
                      </svg>
                    )}
                  </a>
                ))}
              </div>
            </section>
            <nav aria-label="Explore">
              <p className="footer-heading">Explore</p>
              <div className="footer-link-list">
                {[
                  ["Home", "home"],
                  ["Services", "services"],
                  ["Completed projects", "work"],
                  ...(clients.length > 0 ? [["Clients", "clients"]] : []),
                  ["Contact", "contact"],
                ].map(([label, id]) => (
                  <button
                    key={id}
                    type="button"
                    onClick={() => jump(id)}
                    className="footer-link"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </nav>
            <nav aria-label="Services">
              <p className="footer-heading">Services</p>
              <div className="footer-link-list">
                {services.slice(0, 5).map((service) => (
                  <button
                    key={service._id}
                    type="button"
                    onClick={() => openService(service)}
                    className="footer-link"
                  >
                    {service.title}
                  </button>
                ))}
                {services.length === 0 && (
                  <button
                    type="button"
                    onClick={() => jump("services")}
                    className="footer-link"
                  >
                    Our services
                  </button>
                )}
              </div>
            </nav>
            <aside className="footer-contact-box col-span-2 rounded-2xl border border-sky-200/11 bg-sky-200/4.5 p-3 sm:col-span-1 sm:p-4">
              <p className="footer-heading mb-4">Let’s talk</p>
              <div className="grid gap-3">
                {site.settings.email && (
                  <a
                    className="footer-contact-detail"
                    href={`mailto:${site.settings.email}`}
                  >
                    {site.settings.email}
                  </a>
                )}
                {site.settings.phone &&
                  !site.settings.phone.includes("00 000") && (
                    <a
                      className="footer-contact-detail"
                      href={`tel:${site.settings.phone}`}
                    >
                      {site.settings.phone}
                    </a>
                  )}
                <button
                  type="button"
                  onClick={() => jump("contact")}
                  className="footer-contact-action mt-1 inline-flex w-fit items-center gap-2 rounded-full bg-sky-300 px-4 py-2.5 text-xs font-bold text-[#061226] transition hover:-translate-y-0.5 hover:bg-sky-200"
                >
                  Send us a message <span aria-hidden="true">↗</span>
                </button>
              </div>
            </aside>
          </div>
          <div className="footer-bottom flex flex-col gap-2 border-t border-sky-200/10 py-3 text-[11px] text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © {new Date().getFullYear()} {site.settings.companyName}. All
              rights reserved.
            </span>
            {activeSection !== "home" && (
              <button
                type="button"
                onClick={() => jump("home")}
                aria-label="Back to top"
                className="back-to-top"
              >
                <span className="hidden sm:inline">Back to top ↑</span>
                <svg
                  viewBox="0 0 24 24"
                  className="size-5 sm:hidden"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 19V5M6 11l6-6 6 6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
