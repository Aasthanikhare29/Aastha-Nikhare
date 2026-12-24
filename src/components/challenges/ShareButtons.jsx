import { useState } from "react";
import { Check, Link2 } from "../icons/GeometricIcons";
import { FaLinkedinIn, FaXTwitter, FaFacebookF, FaWhatsapp } from "../icons/GeometricIcons";
import styles from "./ShareButtons.module.css";

export default function ShareButtons({ url, title, vertical = false }) {
  const [copied, setCopied] = useState(false);
  const encodedUrl = encodeURIComponent(url || window.location.href);
  const encodedTitle = encodeURIComponent(title || "");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url || window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // The address bar still has the link.
    }
  }

  const links = [
    {
      icon: <FaLinkedinIn size={16} />,
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    },
    {
      icon: <FaXTwitter size={16} />,
      label: "X / Twitter",
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    },
    {
      icon: <FaFacebookF size={16} />,
      label: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      icon: <FaWhatsapp size={16} />,
      label: "WhatsApp",
      href: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    },
    {
      icon: copied ? <Check size={16} /> : <Link2 size={16} />,
      label: copied ? "Link copied" : "Copy link",
      onClick: copyLink,
    },
  ];

  return (
    <div
      className={`${styles.wrapper} ${vertical ? styles.vertical : ""}`}
      role="group"
      aria-label="Share this article"
    >
      {links.map((link) =>
        link.onClick ? (
          <button
            key="copy"
            className={styles.button}
            onClick={link.onClick}
            aria-label={link.label}
            title={link.label}
          >
            {link.icon}
          </button>
        ) : (
          <a
            key={link.label}
            href={link.href}
            className={styles.button}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Share on ${link.label}`}
            title={link.label}
          >
            {link.icon}
          </a>
        )
      )}
    </div>
  );
}
