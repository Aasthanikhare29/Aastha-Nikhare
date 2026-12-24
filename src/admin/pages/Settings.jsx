import { useCallback, useEffect, useState } from "react";
import {
  Settings as SettingsIcon, Search, Layout, Save,
} from "../../components/icons/SiteIcons";
import { addActivity, HOMEPAGE_SECTIONS, loadSettings, saveSettings } from "../services/adminDataService";
import { errorMessage } from "../../services/api";
import ImageUploader from "../components/ImageUploader";
import TagInput from "../components/TagInput";
import AdminLoader from "../components/AdminLoader";
import LoadError from "../components/LoadError";
import { useToast } from "../context/ToastContext";

const tabs = [
  { id: "general", label: "General", icon: SettingsIcon },
  { id: "search", label: "Search results", icon: Search },
  { id: "homepage", label: "Homepage sections", icon: Layout },
];

/* Every field here changes the public site. Colors and fonts are not settings: they come
 * from src/styles, so the brand stays consistent. */
export default function AdminSettings() {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState("general");
  const [settings, setSettings] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    try {
      setSettings(await loadSettings());
      setError("");
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (error) return <LoadError message={error} onRetry={load} />;
  if (!settings) return <AdminLoader />;

  const change = (field, value) => setSettings((prev) => ({ ...prev, [field]: value }));

  const handleSave = async () => {
    setSaving(true);
    try {
      setSettings(await saveSettings(settings));
      addToast("Settings saved", "success");
      addActivity("Settings updated", "Website settings were updated");
    } catch (err) {
      addToast(`Not saved. ${errorMessage(err)}`, "error", 8000);
    }
    setSaving(false);
  };

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Settings</h2>
          <p className="admin-page-subtitle">Configure your portfolio website</p>
        </div>
        <button onClick={handleSave} className="admin-btn admin-btn-primary" disabled={saving}>
          <Save size={16} /> {saving ? "Saving..." : "Save settings"}
        </button>
      </div>

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            aria-pressed={activeTab === tab.id}
            className={`admin-btn ${activeTab === tab.id ? "admin-btn-primary" : "admin-btn-secondary"}`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="admin-card">
        {activeTab === "general" && (
          <div>
            <div className="admin-form-group">
              <label className="admin-form-label" htmlFor="setting-title">Website title</label>
              <input id="setting-title" className="admin-input" type="text" value={settings.websiteTitle} onChange={(e) => change("websiteTitle", e.target.value)} maxLength={60} />
              <span className="admin-helper-text">Shown in the browser tab on the homepage</span>
            </div>
            <div className="admin-form-group">
              <label className="admin-form-label" htmlFor="setting-copyright">Copyright text</label>
              <input id="setting-copyright" className="admin-input" type="text" value={settings.copyrightText} onChange={(e) => change("copyrightText", e.target.value)} />
              <span className="admin-helper-text">Leave empty to use the standard line</span>
            </div>
            <div style={{ maxWidth: 240 }}>
              <ImageUploader value={settings.favicon} onChange={(value) => change("favicon", value)} label="Favicon" aspectRatio="1/1" maxSizeMB={1} />
            </div>
          </div>
        )}

        {activeTab === "search" && (
          <div>
            <div className="admin-form-group">
              <label className="admin-form-label" htmlFor="setting-description">Meta description</label>
              <textarea id="setting-description" className="admin-textarea" rows={3} value={settings.metaDescription} onChange={(e) => change("metaDescription", e.target.value)} maxLength={160} />
              <div className="admin-seo-counter">{settings.metaDescription.length}/160</div>
            </div>
            <TagInput tags={settings.keywords} onChange={(tags) => change("keywords", tags)} label="Keywords" placeholder="Add keyword..." />
          </div>
        )}

        {activeTab === "homepage" && (
          <div>
            <p style={{ fontSize: "0.8125rem", color: "var(--admin-text-secondary)", marginBottom: "1rem" }}>
              Choose which sections appear on your homepage.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "0.75rem" }}>
              {HOMEPAGE_SECTIONS.map(([id, label]) => (
                <div key={id} style={{
                  display: "flex", alignItems: "center", gap: "0.625rem", padding: "0.75rem 1rem",
                  border: "1px solid var(--admin-border)", borderRadius: "var(--radius-sm)",
                }}>
                  <label className="admin-toggle">
                    <input
                      type="checkbox"
                      aria-label={label}
                      checked={settings.homepageSections[id]}
                      onChange={(e) => change("homepageSections", { ...settings.homepageSections, [id]: e.target.checked })}
                    />
                    <span className="admin-toggle-slider" />
                  </label>
                  <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>{label}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
