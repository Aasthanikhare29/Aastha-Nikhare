import { colors } from "../../../styles/colors.js";
// Shared data for the "living desk" in ThingsILove.

export const swatches = [
  { id: "pink", name: "Rose", accent: colors.rose, tint: colors.roseTint },
  { id: "blue", name: "Sky", accent: colors.blue, tint: colors.blueTint },
  { id: "mint", name: "Mint", accent: colors.green, tint: colors.greenTint },
  { id: "lavender", name: "Lavender", accent: colors.lilac, tint: colors.lilacTint },
  { id: "peach", name: "Peach", accent: colors.peach, tint: colors.peachTint },
  { id: "yellow", name: "Butter", accent: colors.yellow, tint: colors.yellowTint },
];

export const stickyNotes = [
  { id: "avatar", label: "Avatar", hint: "circle, 48px" },
  { id: "copy", label: "Name + role", hint: "2 lines, left" },
  { id: "cta", label: "Say hi button", hint: "primary, full" },
];

// Replace these with your own playlist. Set PLAYLIST_URL to a Spotify,
// Apple Music or YouTube link to show an "Open playlist" link in the player.
export const PLAYLIST_URL = "";
export const playlist = [
  { title: "Lo-fi beats to align divs to", length: 194 },
  { title: "Deep focus: no meetings edition", length: 231 },
  { title: "Synthwave for shipping on Friday", length: 208 },
];

export const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export function browserSize(width) {
  if (!width) return "full width";
  if (width < 300) return "phone";
  if (width < 440) return "tablet";
  return "desktop";
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
