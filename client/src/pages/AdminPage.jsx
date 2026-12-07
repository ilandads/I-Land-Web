import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api.js";
import Loader from "../components/common/Loader.jsx";
import FormNotice from "../components/common/FormNotice.jsx";
import Editor from "../components/admin/Editor.jsx";
import Overview from "../components/admin/Overview.jsx";

export default function AdminPage({ onLogout }) {
  const [data, setData] = useState(null);
  const [section, setSection] = useState("overview");
  const [notice, setNotice] = useState(null);
  const [loadError, setLoadError] = useState(null);
  const load = useCallback(async () => {
    setLoadError(null);
    try {
      setData(await api.getDashboard());
    } catch (error) {
      setLoadError(error.message);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  const act = async (work, text) => {
    try {
      await work();
      await load();
      setNotice({ type: "success", text });
    } catch (error) {
      setNotice({ type: "error", text: error.message });
    }
  };
  if (loadError) {
    return (
      <main className="load-error" role="alert">
        <div>
          <p className="eyebrow">Content studio unavailable</p>
          <h1>We couldn’t load your admin panel.</h1>
          <p>{loadError}</p>
          <button className="talk" type="button" onClick={load}>
            Try again <span>→</span>
          </button>
          <a href="/">Return to website</a>
        </div>
      </main>
    );
  }
  if (!data) return <Loader label="LOADING YOUR CONTENT STUDIO" />;
  const open = data.enquiries.filter((item) => item.status === "New").length;
  const nav = [
    ["overview", "Overview"],
    ["enquiries", `Enquiries (${open})`],
    ["projects", "Portfolio"],
    ["clients", "Clients"],
    ["about-page", "About page"],
    ["services", "Services"],
    ["settings", "Site settings"],
  ];
  return (
    <main className="admin-shell">
      <aside className="admin-side">
        <a href="/" className="brand">
          <img src="/brand-logo.webp" alt="I Land Advertising" />
        </a>
        <p>CONTENT STUDIO</p>
        <nav>
          {nav.map(([id, label]) => (
            <button
              type="button"
              className={section === id ? "active" : ""}
              onClick={() => setSection(id)}
              key={id}
            >
              {label}
            </button>
          ))}
          <a href="/" target="_blank" rel="noreferrer">
            View website ↗
          </a>
        </nav>
        <small>Content is saved securely in MongoDB.</small>
      </aside>
      <section className="admin-main">
        <header className="admin-head">
          <div>
            <p className="eyebrow">Website control centre</p>
            <h1>{nav.find(([id]) => id === section)[1]}</h1>
          </div>
          <button
            className="admin-logout"
            type="button"
            onClick={() => {
              api.clearAdminToken();
              onLogout();
            }}
          >
            Sign out
          </button>
        </header>
        <FormNotice notice={notice} />
        {section === "overview" && <Overview data={data} go={setSection} />}
        {section === "enquiries" && <Enquiries data={data} act={act} />}
        {section === "projects" && <Projects data={data} act={act} />}
        {section === "clients" && <Clients data={data} act={act} />}
        {section === "about-page" && <AboutPageSettings data={data} act={act} />}
        {section === "services" && <Services data={data} act={act} />}
        {section === "settings" && <Settings data={data} act={act} />}
      </section>
    </main>
  );
}
function AboutPageSettings({ data, act }) {
  const defaults = {
    aboutTitle: "Creative ideas.\nMeaningful impact.",
    aboutIntro: "We are a creative advertising team helping brands make a clear, memorable impression.",
    vision: "To help ambitious brands become impossible to ignore through meaningful, memorable communication.",
    mission: "To turn ideas into thoughtful advertising solutions that connect businesses with the people they want to reach.",
  };
  return (
    <section className="dashboard-section compact">
      <p className="eyebrow">Manage the public About us page</p>
      <Editor
        title="About page content"
        fields={[
          ["aboutTitle", "Page headline", "textarea"],
          ["aboutIntro", "Introduction", "textarea"],
          ["vision", "Our Vision", "textarea"],
          ["mission", "Our Mission", "textarea"],
        ]}
        initial={{ ...defaults, ...data.settings }}
        submit="Save About page"
        onSubmit={(values) =>
          act(() => api.saveSettings(values), "About page saved.")
        }
      />
    </section>
  );
}
function Enquiries({ data, act }) {
  return (
    <section className="dashboard-section compact">
      <p className="eyebrow">Inbox</p>
      <div className="data-card">
        {data.enquiries.length ? (
          data.enquiries.map((item) => (
            <article className="enquiry" key={item._id}>
              <div>
                <h3>
                  {item.name}{" "}
                  {item.type === "Quotation" && (
                    <span className="enquiry-type">Quotation request</span>
                  )}
                </h3>
                <a href={`mailto:${item.email}`}>{item.email}</a>
                {(item.phone ||
                  item.company ||
                  item.budget ||
                  item.service) && (
                  <dl className="enquiry-details">
                    {item.phone && (
                      <div>
                        <dt>Phone</dt>
                        <dd>{item.phone}</dd>
                      </div>
                    )}
                    {item.company && (
                      <div>
                        <dt>Company</dt>
                        <dd>{item.company}</dd>
                      </div>
                    )}
                    {item.budget && (
                      <div>
                        <dt>Budget</dt>
                        <dd>{item.budget}</dd>
                      </div>
                    )}
                    {item.service && (
                      <div>
                        <dt>Service</dt>
                        <dd>{item.service}</dd>
                      </div>
                    )}
                  </dl>
                )}
                <p>{item.message}</p>
                <small>{new Date(item.createdAt).toLocaleDateString()}</small>
              </div>
              <div>
                <span className={`pill ${item.status.toLowerCase()}`}>
                  {item.status}
                </span>
                {item.status === "New" && (
                  <button
                    type="button"
                    onClick={() =>
                      act(
                        () => api.updateEnquiry(item._id, "Replied"),
                        "Enquiry marked as replied.",
                      )
                    }
                  >
                    Mark replied
                  </button>
                )}
                <button
                  type="button"
                  onClick={() =>
                    act(
                      () => api.updateEnquiry(item._id, "Archived"),
                      "Enquiry archived.",
                    )
                  }
                >
                  Archive
                </button>
              </div>
            </article>
          ))
        ) : (
          <p className="empty">Your enquiries will appear here.</p>
        )}
      </div>
    </section>
  );
}
function Projects({ data, act }) {
  const [editing, setEditing] = useState(null);
  const [reordering, setReordering] = useState(false);
  const moveProject = async (index, direction) => {
    const projects = [...data.projects];
    const target = index + direction;
    if (target < 0 || target >= projects.length) return;
    [projects[index], projects[target]] = [projects[target], projects[index]];
    setReordering(true);
    try {
      await act(
        () => api.reorderProjects(projects.map((project) => project._id)),
        "Project order saved.",
      );
    } finally {
      setReordering(false);
    }
  };
  return (
    <section className="dashboard-section compact">
      <ProjectEditor
        onSubmit={(values) =>
          act(() => api.createProject(values), "Project created as a draft.")
        }
      />
      {editing && (
        <ProjectEditor
          key={editing._id}
          initial={editing}
          title="Edit project"
          submit="Save changes"
          cancel={() => setEditing(null)}
          onSubmit={(values) =>
            act(async () => {
              await api.updateProject(editing._id, values);
              setEditing(null);
            }, "Project updated.")
          }
        />
      )}
      <p className="project-order-help">Use the arrows to set the order shown on your website.</p>
      <div className="manage-list">
        {data.projects.map((item, index) => (
          <article key={item._id}>
            <div
              className="mini-art"
              style={{ background: item.color, color: item.textColor }}
            >
              {item.mark}
            </div>
            <div>
              <h3>{item.name}</h3>
              <p>{item.category}</p>
            </div>
            <span className={`pill ${item.status.toLowerCase()}`}>
              {item.status}
            </span>
            <div className="project-order-controls" aria-label={`Order for ${item.name}`}>
              <button
                type="button"
                aria-label={`Move ${item.name} up`}
                disabled={reordering || index === 0}
                onClick={() => moveProject(index, -1)}
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Move ${item.name} down`}
                disabled={reordering || index === data.projects.length - 1}
                onClick={() => moveProject(index, 1)}
              >
                ↓
              </button>
            </div>
            <button type="button" onClick={() => setEditing(item)}>
              Edit
            </button>
            <button
              type="button"
              onClick={() =>
                act(
                  () =>
                    api.updateProject(item._id, {
                      status:
                        item.status === "Published" ? "Draft" : "Published",
                    }),
                  "Project status updated.",
                )
              }
            >
              {item.status === "Published" ? "Unpublish" : "Publish"}
            </button>
            <button
              className="danger"
              type="button"
              onClick={() =>
                act(() => api.deleteProject(item._id), "Project deleted.")
              }
            >
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
function ProjectEditor({
  onSubmit,
  initial = {},
  title = "Add project",
  submit: submitLabel = "Create Project",
  cancel,
}) {
  const [images, setImages] = useState(initial.images || []);
  const addImages = async (event) => {
    const files = Array.from(event.target.files || []);
    if (images.length + files.length > 20) {
      window.alert("A project can have up to 20 images.");
      event.target.value = "";
      return;
    }
    const oversized = files.find((file) => file.size > 10 * 1024 * 1024);
    if (oversized) {
      window.alert("Please choose images smaller than 10 MB each.");
      event.target.value = "";
      return;
    }
    const encoded = [];
    for (const file of files) encoded.push(await optimizeImage(file));
    setImages((current) => [...current, ...encoded].slice(0, 20));
    event.target.value = "";
  };
  const submit = (event) => {
    event.preventDefault();
    onSubmit({
      ...Object.fromEntries(new FormData(event.currentTarget)),
      images,
    });
    event.currentTarget.reset();
    setImages([]);
  };
  return (
    <form className="editor-card project-editor" onSubmit={submit}>
      <h2>{title}</h2>
      <div className="editor-fields">
        <label>
          Project name
          <input name="name" required defaultValue={initial.name || ""} />
        </label>
        <label>
          Category
          <input
            name="category"
            required
            defaultValue={initial.category || ""}
          />
        </label>
        <label>
          Artwork label
          <input name="label" defaultValue={initial.label || ""} />
        </label>
        <label>
          Artwork letter
          <input name="mark" maxLength="1" defaultValue={initial.mark || ""} />
        </label>
        <label>
          Artwork color
          <input
            name="color"
            type="color"
            defaultValue={initial.color || "#263a94"}
          />
        </label>
        <label>
          Client
          <input name="client" defaultValue={initial.client || ""} />
        </label>
        <label>
          Year
          <input
            name="year"
            placeholder="2026"
            defaultValue={initial.year || ""}
          />
        </label>
        <label>
          Services
          <input
            name="services"
            placeholder="Brand strategy, signage"
            defaultValue={initial.services || ""}
          />
        </label>
        <label className="wide">
          Project video URL (optional)
          <small>Use a hosted MP4 or WebM file. Project images remain as poster previews.</small>
          <input
            name="videoUrl"
            type="url"
            placeholder="https://example.com/project-reel.mp4"
            defaultValue={initial.videoUrl || ""}
          />
        </label>
        <label className="wide">
          Project description
          <textarea
            name="description"
            rows="3"
            placeholder="What was the brief, and what did you create?"
            defaultValue={initial.description || ""}
          />
        </label>
        <label className="wide image-picker">
          Project images{" "}
          <small>Up to 20 images. Images are resized and saved as WebP automatically.</small>
          <input type="file" accept="image/*" multiple onChange={addImages} />
        </label>
      </div>
      {images.length > 0 && (
        <div className="upload-previews">
          {images.map((image, index) => (
            <div key={image}>
              <img src={image} alt={`Project preview ${index + 1}`} />
              <button
                type="button"
                onClick={() =>
                  setImages((current) =>
                    current.filter((_, itemIndex) => itemIndex !== index),
                  )
                }
                aria-label={`Remove image ${index + 1}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="editor-actions">
        <button className="talk" type="submit">
          {submitLabel} <span>↗</span>
        </button>
        {cancel && (
          <button type="button" className="editor-cancel" onClick={cancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
function optimizeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("The image could not be read."));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () =>
        reject(new Error("The selected file is not a valid image."));
      image.onload = () => {
        const largestSide = Math.max(image.width, image.height);
        const scale = Math.min(1, 1200 / largestSide);
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas
          .getContext("2d")
          .drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", 0.78));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
function Services({ data, act }) {
  const [editing, setEditing] = useState(null);
  return (
    <section className="dashboard-section compact">
      <ServiceEditor
        title="Add service"
        submit="Add service"
        onSubmit={(values) =>
          act(() => api.createService(values), "Service added.")
        }
      />
      {editing && (
        <ServiceEditor
          key={editing._id}
          title={`Edit ${editing.title}`}
          initial={editing}
          submit="Save service"
          onSubmit={(values) =>
            act(async () => {
              await api.updateService(editing._id, values);
              setEditing(null);
            }, "Service updated.")
          }
        />
      )}
      <div className="manage-list">
        {data.services.map((item) => (
          <article key={item._id}>
            <span className="service-number">{item.number}</span>
            <div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <span className={`pill ${item.published ? "published" : ""}`}>
              {item.published ? "Live" : "Hidden"}
            </span>
            <button type="button" onClick={() => setEditing(item)}>
              Edit
            </button>
            <button
              type="button"
              onClick={() =>
                act(
                  () =>
                    api.updateService(item._id, { published: !item.published }),
                  "Service status updated.",
                )
              }
            >
              {item.published ? "Hide" : "Show"}
            </button>
            <button
              className="danger"
              type="button"
              onClick={() =>
                act(() => api.deleteService(item._id), "Service deleted.")
              }
            >
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
function ServiceEditor({ onSubmit, initial = {}, title, submit: submitLabel }) {
  const [image, setImage] = useState(initial.image || "");
  const addImage = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      window.alert("Please choose an image smaller than 10 MB.");
      event.target.value = "";
      return;
    }
    setImage(await optimizeImage(file));
    event.target.value = "";
  };
  const submit = (event) => {
    event.preventDefault();
    onSubmit({
      ...Object.fromEntries(new FormData(event.currentTarget)),
      image,
    });
  };
  return (
    <form className="editor-card" onSubmit={submit}>
      <h2>{title}</h2>
      <div className="editor-fields">
        <label>
          Service title
          <input name="title" required defaultValue={initial.title || ""} />
        </label>
        <label className="image-picker">
          Service image <small>One image. It is resized and saved as WebP automatically.</small>
          <input type="file" accept="image/*" onChange={addImage} />
        </label>
        <label className="wide">
          Short card description
          <textarea
            name="description"
            required
            rows="3"
            defaultValue={initial.description || ""}
          />
        </label>
        <label className="wide">
          Service detail page content
          <textarea
            name="details"
            rows="3"
            defaultValue={initial.details || ""}
          />
        </label>
        <label className="wide">
          What's included (one item per line)
          <textarea
            name="deliverables"
            rows="3"
            defaultValue={initial.deliverables || ""}
          />
        </label>
      </div>
      {image && (
        <div className="upload-previews">
          <div>
            <img src={image} alt="Service preview" />
            <button
              type="button"
              onClick={() => setImage("")}
              aria-label="Remove service image"
            >
              ×
            </button>
          </div>
        </div>
      )}
      <div className="editor-actions">
        <button className="talk" type="submit">
          {submitLabel} <span>↗</span>
        </button>
      </div>
    </form>
  );
}
function Clients({ data, act }) {
  const [editing, setEditing] = useState(null);
  const [reordering, setReordering] = useState(false);
  const moveClient = async (index, direction) => {
    const clients = [...data.clients];
    const target = index + direction;
    if (target < 0 || target >= clients.length) return;
    [clients[index], clients[target]] = [clients[target], clients[index]];
    setReordering(true);
    try {
      await act(
        () => api.reorderClients(clients.map((client) => client._id)),
        "Client order saved.",
      );
    } finally {
      setReordering(false);
    }
  };
  const fields = [
    ["name", "Client name"],
    ["logo", "Logo image URL (optional)"],
  ];
  return (
    <section className="dashboard-section compact">
      <Editor
        title="Add client"
        fields={fields}
        submit="Add client"
        onSubmit={(values) =>
          act(() => api.createClient(values), "Client added.")
        }
      />
      {editing && (
        <Editor
          key={editing._id}
          title={`Edit ${editing.name}`}
          fields={fields}
          initial={editing}
          submit="Save changes"
          onSubmit={(values) =>
            act(() => api.updateClient(editing._id, values), "Client updated.")
          }
        />
      )}
      <p className="project-order-help">Use the arrows to set the order shown on your website.</p>
      <div className="manage-list">
        {data.clients.map((item, index) => (
          <article key={item._id}>
            <div className="mini-client">
              {item.logo ? (
                <img src={item.logo} alt="" />
              ) : (
                item.name.slice(0, 1)
              )}
            </div>
            <div>
              <h3>{item.name}</h3>
              <p>{item.logo ? "Logo added" : "Name only"}</p>
            </div>
            <span className={`pill ${item.published ? "published" : "draft"}`}>
              {item.published ? "Live" : "Hidden"}
            </span>
            <div className="project-order-controls" aria-label={`Order for ${item.name}`}>
              <button
                type="button"
                aria-label={`Move ${item.name} up`}
                disabled={reordering || index === 0}
                onClick={() => moveClient(index, -1)}
              >
                ↑
              </button>
              <button
                type="button"
                aria-label={`Move ${item.name} down`}
                disabled={reordering || index === data.clients.length - 1}
                onClick={() => moveClient(index, 1)}
              >
                ↓
              </button>
            </div>
            <button type="button" onClick={() => setEditing(item)}>
              Edit
            </button>
            <button
              type="button"
              onClick={() =>
                act(
                  () =>
                    api.updateClient(item._id, { published: !item.published }),
                  "Client visibility updated.",
                )
              }
            >
              {item.published ? "Hide" : "Show"}
            </button>
            <button
              className="danger"
              type="button"
              onClick={() =>
                act(() => api.deleteClient(item._id), "Client deleted.")
              }
            >
              Delete
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
function Settings({ data, act }) {
  return (
    <section className="dashboard-section compact">
      <Editor
        title="Business and social details"
        fields={[
          ["companyName", "Company name"],
          ["tagline", "Footer tagline"],
          ["email", "Contact email"],
          ["phone", "Phone number"],
          ["facebook", "Facebook URL"],
          ["youtube", "YouTube URL"],
          ["tiktok", "TikTok URL"],
          ["instagram", "Instagram URL"],
        ]}
        initial={data.settings}
        submit="Save settings"
        onSubmit={(values) =>
          act(() => api.saveSettings(values), "Site settings saved.")
        }
      />
    </section>
  );
}
