import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { publicSocialService } from "../../admin/services/adminDataService";
import { usePublicData } from "../../hooks/usePublicData";
import Copyright from "./Copyright";
import { workspaceFiles } from "./workspaceFiles";
import styles from "./WorkspaceBars.module.css";

const timeFormat = new Intl.DateTimeFormat("en-IN", {
  hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata",
});

export function PathBar() {
  const { pathname } = useLocation();
  const [section = "", ...rest] = pathname.split("/").filter(Boolean);
  const file = workspaceFiles.find(({ path }) => path === `/${section}`);

  return (
    <nav className={styles.pathBar} aria-label="Breadcrumb">
      <ol>
        <li>{section ? <Link to="/">portfolio</Link> : "portfolio"}</li>
        <li aria-current={rest.length ? undefined : "page"}>
          {rest.length && file ? <Link to={file.path}>{file.name.replace("/", "")}</Link> : file?.name ?? section}
        </li>
        {rest.length > 0 && <li aria-current="page">{rest.join("/")}</li>}
      </ol>
    </nav>
  );
}

export function StatusBar() {
  const socialLinks = usePublicData(() => publicSocialService.getAll());
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(timer);
  }, []);

  return (
    <aside className={styles.statusBar} aria-label="Quick links">
      {socialLinks.map(({ id, platform, url }) => {
        const mail = url.startsWith("mailto:");
        return (
          <a key={id || platform} href={url} target={mail ? undefined : "_blank"} rel="noopener noreferrer">
            {platform}
          </a>
        );
      })}
      <Copyright className={styles.copyright} />
      <span className={styles.clock}>Nagpur, India {timeFormat.format(now)} IST</span>
    </aside>
  );
}
