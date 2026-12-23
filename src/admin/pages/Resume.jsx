import { useState, useRef } from "react";
import {
  FileText, Eye, Download, Upload, Trash2, EyeOff, ExternalLink,
} from "../../components/icons/SiteIcons";
import { resumeOf } from "../services/adminDataService";
import { uploadApi, errorMessage } from "../../services/api";
import { useProfile } from "../hooks/useProfile";
import LoadError from "../components/LoadError";
import ConfirmationModal from "../components/ConfirmationModal";
import AdminLoader from "../components/AdminLoader";
import { useToast } from "../context/ToastContext";

export default function AdminResume() {
  const { addToast } = useToast();
  const fileInputRef = useRef(null);
  const { profile, error, reload, save } = useProfile();
  const [removing, setRemoving] = useState(false);
  const [showRemoveConfirm, setShowRemoveConfirm] = useState(false);
  const [uploading, setUploading] = useState(false);

  if (error) return <LoadError message={error} onRetry={reload} />;
  if (!profile) return <AdminLoader />;

  const { fileUrl, ...file } = resumeOf(profile);
  const resume = { ...file, fileUrl };

  const handleVisibilityToggle = () => {
    const state = resume.visible ? "hidden" : "visible";
    save({ resumeFile: { ...file, visible: !resume.visible } }, `Resume ${state}`, ["Resume visibility changed", `Resume is now ${state}`]);
  };

  const handleFileUpload = async (e) => {
    const picked = e.target.files?.[0];
    e.target.value = "";
    if (!picked) return;
    if (picked.type !== "application/pdf" && !picked.name.endsWith(".pdf")) {
      addToast("Please upload a PDF file", "error");
      return;
    }
    if (picked.size > 5 * 1024 * 1024) {
      addToast("File must be under 5MB", "error");
      return;
    }
    setUploading(true);
    try {
      const { url } = await uploadApi.upload(picked, "resume");
      await save({
        resumeLink: url,
        resumeFile: {
          fileName: picked.name,
          fileSize: `${(picked.size / 1024).toFixed(0)} KB`,
          uploadDate: new Date().toISOString(),
          visible: resume.visible,
        },
      }, "Resume uploaded", ["Resume updated", `New resume uploaded: ${picked.name}`]);
    } catch (err) {
      addToast(`Upload failed. ${errorMessage(err)}`, "error", 8000);
    }
    setUploading(false);
  };

  const handleRemove = async () => {
    setRemoving(true);
    await save({ resumeLink: "", resumeFile: null }, "Resume removed", ["Resume removed", "The resume is no longer on the site"]);
    setRemoving(false);
    setShowRemoveConfirm(false);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    try { return new Date(dateStr).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }); }
    catch { return dateStr; }
  };

  const hasFile = resume.fileUrl;

  return (
    <div>
      <div className="admin-page-header">
        <div>
          <h2 className="admin-page-title">Resume</h2>
          <p className="admin-page-subtitle">Manage your downloadable resume</p>
        </div>
      </div>

      <div className="admin-card" style={{ maxWidth: "600px" }}>
        <div className="admin-card-header">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <FileText size={18} style={{ color: "var(--lavender-deep)" }} />
            <h3 className="admin-card-title">Current Resume</h3>
          </div>
          <label className="admin-toggle" title={resume.visible ? "Visible" : "Hidden"}>
            <input type="checkbox" checked={resume.visible} onChange={handleVisibilityToggle} />
            <span className="admin-toggle-slider" />
          </label>
        </div>

        {hasFile ? (
          <div>
            <div style={{
              display: "flex", alignItems: "center", gap: "1rem",
              padding: "1rem", background: "var(--admin-bg)", borderRadius: "var(--radius-sm)",
              marginBottom: "1rem",
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: "var(--radius-sm)",
                background: "var(--lavender)", display: "flex", alignItems: "center",
                justifyContent: "center", color: "var(--lavender-deep)", flexShrink: 0,
              }}>
                <FileText size={22} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--admin-text)" }}>{resume.fileName}</div>
                <div style={{ fontSize: "0.75rem", color: "var(--admin-text-secondary)", marginTop: "2px" }}>
                  {resume.fileSize} &middot; Uploaded {formatDate(resume.uploadDate)}
                </div>
              </div>
            </div>

            <div className="admin-actions">
              <a href={resume.fileUrl} target="_blank" rel="noopener noreferrer" className="admin-btn admin-btn-secondary admin-btn-sm">
                <Eye size={14} /> Preview
              </a>
              <a href={resume.fileUrl} download={resume.fileName} className="admin-btn admin-btn-secondary admin-btn-sm">
                <Download size={14} /> Download
              </a>
              <button onClick={() => fileInputRef.current?.click()} className="admin-btn admin-btn-secondary admin-btn-sm" disabled={uploading}>
                <Upload size={14} /> {uploading ? "Uploading..." : "Replace"}
              </button>
              <button onClick={() => setShowRemoveConfirm(true)} className="admin-btn admin-btn-danger admin-btn-sm" style={{ marginLeft: "auto" }}>
                <Trash2 size={14} /> Remove
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="admin-empty" style={{ padding: "1.5rem" }}>
              <div className="admin-empty-icon">
                <FileText size={24} />
              </div>
              <h3>No resume uploaded</h3>
              <p style={{ fontSize: "0.8125rem" }}>Upload a PDF resume to make it available for download.</p>
              <button onClick={() => fileInputRef.current?.click()} className="admin-btn admin-btn-primary" style={{ marginTop: "1rem" }}>
                <Upload size={16} /> Upload Resume
              </button>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf"
          onChange={handleFileUpload}
          style={{ display: "none" }}
        />
      </div>

      <ConfirmationModal
        isOpen={showRemoveConfirm}
        onClose={() => setShowRemoveConfirm(false)}
        onConfirm={handleRemove}
        title="Remove Resume"
        message="Are you sure you want to remove the resume from your site? To show it again, you will need to upload it again."
        confirmLabel="Remove"
        loading={removing}
      />
    </div>
  );
}
