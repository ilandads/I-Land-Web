import { useEffect, useState } from "react";
import { api } from "../services/api.js";
import SiteHeader from "../components/home/SiteHeader.jsx";
import PublicLanding from "../components/home/PublicLanding.jsx";
import WhatsAppChat from "../components/home/WhatsAppChat.jsx";

const fallback = {
  settings: {
    companyName: "I Land Advertising",
    tagline: "All types of advertising solutions.",
    aboutTitle: "Creative ideas.\nMeaningful impact.",
    aboutIntro: "We are a creative advertising team helping brands make a clear, memorable impression.",
    vision: "To help ambitious brands become impossible to ignore through meaningful, memorable communication.",
    mission: "To turn ideas into thoughtful advertising solutions that connect businesses with the people they want to reach.",
    facebook: "https://www.facebook.com/ilandad",
    youtube: "https://www.youtube.com/@ILandAdvertising",
    tiktok: "https://www.tiktok.com/@ilandadvertising",
    instagram: "https://www.instagram.com/iland_advertising",
  },
  services: [],
  projects: [],
  clients: [],
  whatsappNumber: "",
};
export default function HomePage() {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [site, setSite] = useState(fallback);
  const [path, setPath] = useState(window.location.pathname);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("iland-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("iland-theme", theme);
    } catch {}
  }, [theme]);
  useEffect(() => {
    api
      .getSite()
      .then(setSite)
      .catch(() => {});
  }, []);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const update = () => setPath(window.location.pathname);
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-18% 0px -62% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );
    ["home", "services", "work", "clients", "contact"].forEach(
      (id) => {
        const section = document.getElementById(id);
        if (section) observer.observe(section);
      },
    );
    return () => observer.disconnect();
  }, [site.clients.length]);
  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };
  const openProject = (project) => {
    window.history.pushState({}, "", `/projects/${project._id}`);
    setPath(window.location.pathname);
  };
  const openService = (service) => {
    window.history.pushState({}, "", `/services/${service._id}`);
    setPath(window.location.pathname);
  };
  const openAbout = () => {
    window.history.pushState({}, "", "/about");
    setPath("/about");
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goHome = () => {
    window.history.pushState({}, "", "/");
    setPath("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const projectId = path.startsWith("/projects/")
    ? decodeURIComponent(path.slice(10))
    : null;
  const serviceId = path.startsWith("/services/")
    ? decodeURIComponent(path.slice(10))
    : null;
  const quotationService = new URLSearchParams(window.location.search).get(
    "service",
  );
  const detailProject =
    projectId && site.projects.find((project) => project._id === projectId);
  const detailService =
    serviceId && site.services.find((service) => service._id === serviceId);
  const quotationServiceDetails = site.services.find(
    (service) => service.title === quotationService,
  );
  if (path === "/about")
    return (
      <div className="site-root" data-theme={theme}>
        <AboutPage settings={site.settings} goHome={goHome} theme={theme} setTheme={setTheme} />
        <WhatsAppChat number={site.whatsappNumber} />
      </div>
    );
  if (path === "/quotation")
    return (
      <div className="site-root" data-theme={theme}>
        <QuotationPage
          serviceName={quotationService}
          serviceDetails={quotationServiceDetails}
        />
        <WhatsAppChat number={site.whatsappNumber} />
      </div>
    );
  if (detailProject)
    return (
      <div className="site-root" data-theme={theme}>
        <ProjectDetail
          project={detailProject}
          close={() => {
            window.history.pushState({}, "", "/");
            setPath("/");
          }}
        />
        <WhatsAppChat number={site.whatsappNumber} />
      </div>
    );
  if (detailService)
    return (
      <div className="site-root" data-theme={theme}>
        <ServiceDetail
          service={detailService}
          close={() => {
            window.history.pushState({}, "", "/");
            setPath("/");
          }}
        />
        <WhatsAppChat number={site.whatsappNumber} />
      </div>
    );
  return (
    <div className="site-root" data-theme={theme}>
      <SiteHeader
        companyName={site.settings.companyName}
        hasClients={(site.clients || []).length > 0}
        menu={menu}
        setMenu={setMenu}
        scrolled={scrolled}
        activeSection={activeSection}
        jump={jump}
        openAbout={openAbout}
        theme={theme}
        setTheme={setTheme}
      />
      <PublicLanding
        site={site}
        activeSection={activeSection}
        jump={jump}
        openProject={openProject}
        openService={openService}
      />
      <WhatsAppChat number={site.whatsappNumber} />
    </div>
  );
}
function AboutPage({ settings, goHome, theme, setTheme }) {
  return (
    <main className="about-page">
      <header className="about-page-top">
        <button type="button" onClick={goHome}>
          ← Back to home
        </button>
        <button
          className="about-theme-toggle"
          type="button"
          onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")}
          aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
        >
          {theme === "dark" ? "☼ Light mode" : "◐ Dark mode"}
        </button>
      </header>
      <section className="about-page-hero">
        <p className="eyebrow">About {settings.companyName}</p>
        <h1>{settings.aboutTitle || "Creative ideas.\nMeaningful impact."}</h1>
        <p className="about-page-intro">
          {settings.aboutIntro || "We are a creative advertising team helping brands make a clear, memorable impression."}
        </p>
      </section>
      <section className="about-values" aria-label="Our vision and mission">
        <article className="about-value-card vision-card">
          <span className="about-value-mark" aria-hidden="true">↗</span>
          <p className="about-value-kicker">Where we are going</p>
          <h2>Our Vision</h2>
          <p>{settings.vision || "To help ambitious brands become impossible to ignore through meaningful, memorable communication."}</p>
        </article>
        <article className="about-value-card mission-card">
          <span className="about-value-mark" aria-hidden="true">✳</span>
          <p className="about-value-kicker">What guides our work</p>
          <h2>Our Mission</h2>
          <p>{settings.mission || "To turn ideas into thoughtful advertising solutions that connect businesses with the people they want to reach."}</p>
        </article>
      </section>
    </main>
  );
}
function ServiceDetail({ service, close }) {
  const deliverables = service.deliverables
    ?.split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
  return (
    <main className="service-page">
      <div className="service-page-top">
        <button type="button" onClick={close}>
          ← Back to all services
        </button>
      </div>
      <article>
        <p className="eyebrow">Service {service.number}</p>
        {service.image && (
          <img
            className="service-detail-image"
            src={service.image}
            alt={service.title}
            loading="lazy"
          />
        )}
        <div className="service-detail-title">
          <div className="service-detail-icon">✦</div>
          <h1>{service.title}</h1>
        </div>
        <p className="service-detail-lead">{service.description}</p>
        <div className="service-detail-layout">
          <div className="service-detail-body">
            <section>
              <p className="eyebrow">How we help</p>
              <p>{service.details || service.description}</p>
            </section>
            {deliverables?.length > 0 && (
              <section>
                <p className="eyebrow">What’s included</p>
                <ul>
                  {deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
        <button
          className="talk"
          type="button"
          onClick={() =>
            window.open(
              `/quotation?service=${encodeURIComponent(service.title)}`,
              "_blank",
              "noopener",
            )
          }
        >
          Click here for get a Quotation <span>↗</span>
        </button>
      </article>
    </main>
  );
}
function QuotationPage({ serviceName, serviceDetails }) {
  return (
    <main className="quotation-page">
      <div>
        <button type="button" onClick={() => window.close()}>
          ← Close quotation form
        </button>
        <QuotationForm serviceName={serviceName} serviceDetails={serviceDetails} />
      </div>
    </main>
  );
}
function QuotationForm({ serviceName, serviceDetails }) {
  const [notice, setNotice] = useState(null);
  const send = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setNotice({ type: "sending", text: "Sending your quotation request…" });
    try {
      const result = await api.createEnquiry({
        ...Object.fromEntries(new FormData(form)),
        type: "Quotation",
      });
      form.reset();
      setNotice({ type: "success", text: result.message });
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    }
  };
  return (
    <div className="quotation-panel">
      <section>
        <p className="eyebrow">Let’s make an impact</p>
        <h2 id="quotation-title">Quotation</h2>
        <p className="quotation-intro">
          {serviceName
            ? `Tell us about your ${serviceName} project and we’ll prepare a quotation.`
            : "Tell us what you have in mind and we’ll prepare a quotation for your project."}
        </p>
        {serviceDetails && (
          <div className="quotation-service-details">
            <p className="eyebrow">Selected service</p>
            <h3>{serviceDetails.title}</h3>
            <p>{serviceDetails.details || serviceDetails.description}</p>
            {serviceDetails.deliverables && (
              <>
                <p className="quotation-service-includes">What’s included</p>
                <ul>
                  {serviceDetails.deliverables
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean)
                    .map((item) => <li key={item}>{item}</li>)}
                </ul>
              </>
            )}
          </div>
        )}
        <form onSubmit={send}>
          {serviceName && (
            <input type="hidden" name="service" value={serviceName} />
          )}
          <label>
            Your name
            <input
              name="name"
              required
              autoComplete="name"
              placeholder="How should we call you?"
            />
          </label>
          <label>
            Email address
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@company.com"
            />
          </label>
          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="Your contact number"
            />
          </label>
          <label>
            Company name
            <input
              name="company"
              autoComplete="organization"
              placeholder="Optional"
            />
          </label>
          <label>
            Estimated budget
            <select name="budget" defaultValue="">
              <option value="" disabled>
                Select a budget range
              </option>
              <option className="text-black">Under LKR 100,000</option>
              <option className="text-black">LKR 100,000 – 500,000</option>
              <option className="text-black">LKR 500,000 – 1,000,000</option>
              <option className="text-black">Over LKR 1,000,000</option>
              <option className="text-black">Let’s discuss</option>
            </select>
          </label>
          <label>
            Tell us about your project
            <textarea
              name="message"
              required
              rows="4"
              placeholder="What would you like us to create?"
            />
          </label>
          <button
            className="talk"
            type="submit"
            disabled={notice?.type === "sending"}
          >
            {notice?.type === "sending" ? "Sending…" : "Request quotation"}{" "}
            <span>↗</span>
          </button>
          {notice && (
            <p className={`form-message ${notice.type}`} role="status">
              {notice.text}
            </p>
          )}
        </form>
      </section>
    </div>
  );
}
function ProjectDetail({ project, close }) {
  const images = project.images || [];
  return (
    <main className="project-page">
      <div className="project-page-top">
        <button type="button" onClick={close}>
          ← Back to all work
        </button>
      </div>
      <article>
        <div
          className={`detail-hero${images[0] ? " has-image" : ""}`}
          style={
            images[0]
              ? undefined
              : { background: project.color, color: project.textColor }
          }
        >
          {images[0] ? (
            <img src={images[0]} alt={project.name} fetchPriority="high" />
          ) : (
            <>
              <span>{project.mark}</span>
              <small>{project.label}</small>
            </>
          )}
        </div>
        <div className="detail-content">
          <p className="eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="detail-description">
            {project.description ||
              "A carefully considered project created to make a memorable impression."}
          </p>
          <dl>
            {project.client && (
              <div>
                <dt>Client</dt>
                <dd>{project.client}</dd>
              </div>
            )}
            {project.year && (
              <div>
                <dt>Year</dt>
                <dd>{project.year}</dd>
              </div>
            )}
            {project.services && (
              <div>
                <dt>Services</dt>
                <dd>{project.services}</dd>
              </div>
            )}
          </dl>
          {images.length > 1 && (
            <div className="detail-gallery">
              {images.slice(1).map((image, index) => (
                <img
                  src={image}
                  alt={`${project.name} project image ${index + 2}`}
                  key={image}
                  loading="lazy"
                />
              ))}
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
