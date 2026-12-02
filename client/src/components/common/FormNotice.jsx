export default function FormNotice({ notice }) {
  if (!notice) return null;
  const tone = notice.type === "success" ? "text-emerald-300" : notice.type === "error" ? "text-rose-300" : "text-slate-400";
  return <p className={`form-message mt-1 text-sm font-medium ${tone}`} role="status">{notice.text}</p>;
}
