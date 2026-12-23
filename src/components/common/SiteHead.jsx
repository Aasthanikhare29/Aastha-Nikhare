import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { usePublicData } from "../../hooks/usePublicData";
import { publicSettingsService } from "../../admin/services/adminDataService";

function setMeta(name, content) {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = name;
    document.head.append(meta);
  }
  meta.content = content;
}

/** Applies the title, description, keywords and favicon from the admin Settings page. */
export default function SiteHead() {
  const { pathname } = useLocation();
  const settings = usePublicData(() => publicSettingsService.get());

  useEffect(() => {
    // A blog post sets its own title.
    if (!pathname.startsWith("/blog/")) document.title = settings.websiteTitle;
  }, [pathname, settings]);

  useEffect(() => {
    setMeta("description", settings.metaDescription);
    if (settings.keywords.length > 0) setMeta("keywords", settings.keywords.join(", "));
    if (settings.favicon) {
      const icon = document.querySelector('link[rel="icon"]');
      icon.removeAttribute("type");
      icon.href = settings.favicon;
    }
  }, [settings]);

  return null;
}
