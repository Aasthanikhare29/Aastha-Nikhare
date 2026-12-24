import { AlertTriangle, RotateCcw } from "../../components/icons/SiteIcons";

export default function LoadError({ message, onRetry }) {
  return (
    <div className="admin-card" role="alert">
      <div className="admin-empty">
        <div className="admin-empty-icon"><AlertTriangle size={24} /></div>
        <h3>Couldn't load this</h3>
        <p>{message}</p>
        {onRetry && (
          <button onClick={onRetry} className="admin-btn admin-btn-primary" style={{ marginTop: "1rem" }}>
            <RotateCcw size={16} /> Try again
          </button>
        )}
      </div>
    </div>
  );
}
