import { useEffect, useState } from "react";

export default function ProjectVideoWall({ projects, openProject }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    () => document.visibilityState === "visible",
  );
  const [videoFailed, setVideoFailed] = useState(false);
  const reducedMotion = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const wallProjects = projects;
  const activeProject = wallProjects[activeIndex];

  useEffect(() => {
    const updateVisibility = () =>
      setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", updateVisibility);
    return () =>
      document.removeEventListener("visibilitychange", updateVisibility);
  }, []);

  useEffect(() => {
    setVideoFailed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (
      wallProjects.length < 2 ||
      paused ||
      hovering ||
      !pageVisible ||
      reducedMotion
    )
      return undefined;
    const timer = window.setTimeout(() => {
      setActiveIndex((index) => (index + 1) % wallProjects.length);
    }, 5600);
    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    hovering,
    pageVisible,
    paused,
    reducedMotion,
    wallProjects.length,
  ]);

  const showProject = (index) => {
    setActiveIndex((index + wallProjects.length) % wallProjects.length);
    setVideoFailed(false);
  };

  return (
    <section
      className="project-wall relative mx-auto aspect-[4/5] h-auto w-full max-w-180 sm:aspect-auto sm:h-127.5 lg:h-147.5 lg:w-[108%] lg:max-w-none"
      aria-label="Completed project video wall"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocusCapture={() => setHovering(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setHovering(false);
      }}
    >
      <div className="pointer-events-none absolute -inset-8 rounded-full bg-blue-500/15 blur-[90px]" />
      <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#081b33] shadow-[0_24px_80px_rgba(0,0,0,.4)] sm:rounded-[2rem]">
        {activeProject ? (
          <div
            key={activeProject._id}
            className="absolute inset-0 animate-[project-slide_.85s_cubic-bezier(.2,.75,.25,1)_both] motion-reduce:animate-none"
          >
            <button
              type="button"
              onClick={() => openProject(activeProject)}
              aria-label={`View completed project: ${activeProject.name}`}
              className="group absolute inset-0 size-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-sky-300"
            >
              {activeProject.images?.[0] && (
                <img
                  src={activeProject.images[0]}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 size-full scale-110 object-cover opacity-35 blur-2xl"
                />
              )}
              {activeProject.videoUrl && !videoFailed ? (
                <video
                  src={activeProject.videoUrl}
                  poster={activeProject.images?.[0]}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  autoPlay={!reducedMotion && pageVisible}
                  onError={() => setVideoFailed(true)}
                  aria-hidden="true"
                  className="absolute inset-0 size-full animate-[project-media_1.3s_cubic-bezier(.2,.7,.2,1)_both] object-contain motion-reduce:animate-none"
                />
              ) : activeProject.images?.[0] ? (
                <img
                  src={activeProject.images[0]}
                  alt=""
                  loading="eager"
                  className="absolute inset-0 size-full animate-[project-media_1.3s_cubic-bezier(.2,.7,.2,1)_both] object-contain motion-reduce:animate-none"
                />
              ) : (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background: `radial-gradient(ellipse at 70% 20%, ${activeProject.color || "#1687ff"}aa, transparent 48%), linear-gradient(145deg, ${activeProject.color || "#102e55"}, #061226 82%)`,
                    color: activeProject.textColor || "#fff",
                  }}
                >
                  <span className="text-[clamp(8rem,18vw,13rem)] font-semibold leading-none tracking-[-.09em]">
                    {activeProject.mark || activeProject.name?.charAt(0)}
                  </span>
                </div>
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-[#020817]/95 via-[#020817]/20 to-[#020817]/10" />
              <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#061226]/65 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.16em] text-white backdrop-blur-md sm:left-6 sm:top-6 sm:text-[10px]">
                {activeProject.category}
              </span>
              {activeProject.videoUrl && !videoFailed && !reducedMotion && (
                <span className="absolute right-4 top-4 flex items-center gap-2 rounded-full border border-white/15 bg-[#061226]/65 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.16em] text-white backdrop-blur-md sm:right-6 sm:top-6 sm:text-[10px]">
                  <span className="size-1.5 animate-pulse rounded-full bg-sky-300" />{" "}
                  Now playing
                </span>
              )}
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
                <span className="min-w-0">
                  <span className="mb-2 block text-[9px] font-semibold uppercase tracking-[.2em] text-sky-300 sm:text-[10px]">
                    Completed project
                  </span>
                  <span className="project-wall-name block text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {activeProject.name}
                  </span>
                  <span className="mt-1 block truncate text-xs text-slate-300 sm:text-sm">
                    {[activeProject.client, activeProject.year]
                      .filter(Boolean)
                      .join(" · ") || activeProject.category}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 bg-white/10 text-lg text-white transition group-hover:bg-sky-300 group-hover:text-[#061226]"
                >
                  ↗
                </span>
              </span>
            </button>
          </div>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <span className="text-4xl text-sky-300" aria-hidden="true">
              ✳
            </span>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">
              Completed projects will appear here as they’re published.
            </p>
          </div>
        )}

        {wallProjects.length > 1 && (
          <div className="absolute right-4 top-1/2 z-10 flex -translate-y-1/2 flex-col gap-2 sm:right-5">
            <button
              type="button"
              onClick={() => showProject(activeIndex - 1)}
              aria-label="Previous project"
              className="grid size-10 place-items-center rounded-full border border-white/20 bg-[#061226]/65 text-lg text-white backdrop-blur-md transition hover:border-sky-300/50 hover:bg-[#061226]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => showProject(activeIndex + 1)}
              aria-label="Next project"
              className="grid size-10 place-items-center rounded-full border border-white/20 bg-[#061226]/65 text-lg text-white backdrop-blur-md transition hover:border-sky-300/50 hover:bg-[#061226]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
            >
              →
            </button>
          </div>
        )}
      </div>

      {wallProjects.length > 1 && (
        <div className="absolute -bottom-5 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full border border-white/10 bg-[#07162a]/95 px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[.16em] text-slate-300 shadow-xl backdrop-blur-lg sm:-bottom-6 sm:px-5 sm:text-[10px]">
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-label={
              paused ? "Play project slideshow" : "Pause project slideshow"
            }
            aria-pressed={paused}
            className="grid size-6 place-items-center rounded-full text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-300"
          >
            <span aria-hidden="true">{paused ? "▶" : "Ⅱ"}</span>
          </button>
          <span className="h-3 w-px bg-white/15" />
          <span aria-live="polite" aria-atomic="true">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(wallProjects.length).padStart(2, "0")}
          </span>
          <span className="h-3 w-px bg-white/15" />
          <span className="max-w-[9rem] truncate">
            {paused ? "Slideshow paused" : "Completed projects"}
          </span>
        </div>
      )}
    </section>
  );
}
