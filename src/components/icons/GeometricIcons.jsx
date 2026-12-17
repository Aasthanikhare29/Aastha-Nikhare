/* oxlint-disable react/only-export-components -- The icon factory exports React components. */
import IllustratedIcon, { createBrandTile } from "./IllustratedIcon";
import { FaFacebookF as FacebookLogo, FaWhatsapp as WhatsappLogo } from "./SiteIcons";
import { ArrowRight, ChevronDown, ExternalLink, Download, Menu, X } from "./SolidControls";
export { AlertCircle, AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Download, ExternalLink, Hand, Info, Menu, Reply, X, Terminal, MousePointerClick, RotateCcw } from "./SolidControls";

function createIllustratedIcon(name) {
  return function SiteIllustration(props) {
    return <IllustratedIcon name={name} {...props} />;
  };
}

export const GeometricFolder = /* @__PURE__ */ createIllustratedIcon("folder");

export const GeometricMail = /* @__PURE__ */ createIllustratedIcon("mail");

export const ArrowUp = /* @__PURE__ */ createIllustratedIcon("arrowUp");

export const BookOpen = /* @__PURE__ */ createIllustratedIcon("book");

export const Brain = /* @__PURE__ */ createIllustratedIcon("brain");

export const Briefcase = /* @__PURE__ */ createIllustratedIcon("briefcase");

export const Bug = /* @__PURE__ */ createIllustratedIcon("bug");

export const Calendar = /* @__PURE__ */ createIllustratedIcon("calendar");

export const CheckCircle = /* @__PURE__ */ createIllustratedIcon("verified");

export const ClipboardList = /* @__PURE__ */ createIllustratedIcon("clipboard");

export const Code = /* @__PURE__ */ createIllustratedIcon("code");

export const Coffee = /* @__PURE__ */ createIllustratedIcon("coffee");

export const Compass = /* @__PURE__ */ createIllustratedIcon("compass");

export const Flame = /* @__PURE__ */ createIllustratedIcon("flame");

export const Globe = /* @__PURE__ */ createIllustratedIcon("globe");

export const GraduationCap = /* @__PURE__ */ createIllustratedIcon("graduation");

export const Layers = /* @__PURE__ */ createIllustratedIcon("layers");

export const Layout = /* @__PURE__ */ createIllustratedIcon("grid");

export const Lightbulb = /* @__PURE__ */ createIllustratedIcon("lightbulb");

export const Link2 = /* @__PURE__ */ createIllustratedIcon("link");

export const MapPin = /* @__PURE__ */ createIllustratedIcon("pin");

export const MessageCircle = /* @__PURE__ */ createIllustratedIcon("quote");

export const Monitor = /* @__PURE__ */ createIllustratedIcon("monitor");

export const Palette = /* @__PURE__ */ createIllustratedIcon("palette");

export const Puzzle = /* @__PURE__ */ createIllustratedIcon("puzzle");

export const Quote = /* @__PURE__ */ createIllustratedIcon("quote");

export const Rocket = /* @__PURE__ */ createIllustratedIcon("rocket");

export const Search = /* @__PURE__ */ createIllustratedIcon("search");

export const Send = /* @__PURE__ */ createIllustratedIcon("send");

export const Smartphone = /* @__PURE__ */ createIllustratedIcon("smartphone");

export const Sparkles = /* @__PURE__ */ createIllustratedIcon("spark");

export const Sprout = /* @__PURE__ */ createIllustratedIcon("sprout");

export const Star = /* @__PURE__ */ createIllustratedIcon("star");

export const Target = /* @__PURE__ */ createIllustratedIcon("target");

export const Trophy = /* @__PURE__ */ createIllustratedIcon("award");

export const Users = /* @__PURE__ */ createIllustratedIcon("users");

export const Wrench = /* @__PURE__ */ createIllustratedIcon("wrench");

export const Zap = /* @__PURE__ */ createIllustratedIcon("zap");

export const Heart = /* @__PURE__ */ createIllustratedIcon("heart");
export const GeometricHeart = Heart;
export const TrendingUp = /* @__PURE__ */ createIllustratedIcon("caseStrength");
export const Mail = GeometricMail;
export const FiArrowRight = ArrowRight;
export const FiArrowUp = ArrowUp;
export const FiChevronDown = ChevronDown;
export const FiDownload = Download;
export const FiExternalLink = ExternalLink;
export const FiMail = Mail;
export const FiMapPin = MapPin;
export const FiSend = Send;
export const HiMenu = Menu;
export const HiX = X;

export const FaGithub = /* @__PURE__ */ createIllustratedIcon("github");
export const FaLinkedinIn = /* @__PURE__ */ createIllustratedIcon("linkedin");
export const FaXTwitter = /* @__PURE__ */ createIllustratedIcon("xTwitter");
export const FiInstagram = /* @__PURE__ */ createIllustratedIcon("instagram");
export const FiGithub = FaGithub;
export const FiLinkedin = FaLinkedinIn;

export const FaFacebookF = /* @__PURE__ */ createBrandTile(FacebookLogo, "var(--palette-icon-sky)");
export const FaWhatsapp = /* @__PURE__ */ createBrandTile(WhatsappLogo, "var(--palette-icon-green)");
