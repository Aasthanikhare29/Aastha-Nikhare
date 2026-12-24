import { Globe, Mail, socialCharacters } from "../icons/GeometricIcons";

const otherNames = { devto: "dev", twitter: "x", xtwitter: "x" };

/** The character for a platform, or a globe for one without its own. */
export function iconFor(platform) {
  const key = platform.toLowerCase().replace(/[^a-z]/g, "");
  if (key === "email") return Mail;
  return socialCharacters[otherNames[key] ?? key] ?? Globe;
}
