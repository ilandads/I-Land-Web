export default function Loader({ label = "I Land Advertising" }) {
  return (
    <div
      className="site-loader"
      role="status"
      aria-label="Loading I Land Advertising"
    >
      <div className="loader-mark">
        <span>I</span>
        <span>L</span>
      </div>
      <p>{label}</p>
    </div>
  );
}
