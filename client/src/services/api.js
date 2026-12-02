const API_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

async function request(path, options = {}) {
  const token = sessionStorage.getItem("adminToken");
  const response = await fetch(`${API_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}), ...options.headers },
    ...options,
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error || "Something went wrong. Please try again.");
  return body;
}

export const api = {
  login: (data) => request("/admin/login", { method: "POST", body: JSON.stringify(data) }),
  setAdminToken: (token) => sessionStorage.setItem("adminToken", token),
  clearAdminToken: () => sessionStorage.removeItem("adminToken"),
  getSite: () => request("/site"),
  createEnquiry: (data) => request("/enquiries", { method: "POST", body: JSON.stringify(data) }),
  getDashboard: () => request("/admin/dashboard"),
  saveSettings: (data) => request("/admin/settings", { method: "PUT", body: JSON.stringify(data) }),
  createService: (data) => request("/admin/services", { method: "POST", body: JSON.stringify(data) }),
  updateService: (id, data) => request(`/admin/services/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteService: (id) => request(`/admin/services/${id}`, { method: "DELETE" }),
  createProject: (data) => request("/admin/projects", { method: "POST", body: JSON.stringify(data) }),
  reorderProjects: (ids) => request("/admin/projects/order", { method: "PUT", body: JSON.stringify({ ids }) }),
  updateProject: (id, data) => request(`/admin/projects/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteProject: (id) => request(`/admin/projects/${id}`, { method: "DELETE" }),
  createClient: (data) => request("/admin/clients", { method: "POST", body: JSON.stringify(data) }),
  updateClient: (id, data) => request(`/admin/clients/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteClient: (id) => request(`/admin/clients/${id}`, { method: "DELETE" }),
  reorderClients: (ids) => request("/admin/clients/order", { method: "PUT", body: JSON.stringify({ ids }) }),
  updateEnquiry: (id, status) => request(`/admin/enquiries/${id}`, { method: "PATCH", body: JSON.stringify({ status }) }),
};
