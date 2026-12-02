import { useEffect, useState } from "react";
import HomePage from "./pages/HomePage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import AdminLoginPage from "./pages/AdminLoginPage.jsx";
import Loader from "./components/common/Loader.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [adminSignedIn, setAdminSignedIn] = useState(() => Boolean(sessionStorage.getItem("adminToken")));
  useEffect(() => { const timer = setTimeout(() => setLoading(false), 700); return () => clearTimeout(timer); }, []);
  if (loading) return <Loader />;
  if (window.location.pathname === "/admin") return adminSignedIn ? <AdminPage onLogout={() => setAdminSignedIn(false)} /> : <AdminLoginPage onLogin={() => setAdminSignedIn(true)} />;
  return <HomePage />;
}
