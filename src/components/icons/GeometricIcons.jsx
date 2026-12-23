/* oxlint-disable react/only-export-components -- The icon factories export React components. */
import Character from "./Character";
import * as logos from "./SiteIcons";
import { ArrowRight, ArrowUp, ChevronDown, Download, ExternalLink, Menu, X } from "./SolidControls";
export { AlertCircle, AlertTriangle, ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Download, ExternalLink, Hand, Info, Menu, Reply, RotateCcw, X } from "./SolidControls";

function character(name) {
  return function CharacterIcon(props) {
    return <Character name={name} {...props} />;
  };
}

// Social logos keep their shape and take the site's icon color.
function logo(Logo) {
  return function LogoIcon({ style, ...props }) {
    return <Logo {...props} style={{ color: "var(--control-main)", ...style }} />;
  };
}

export const GeometricFolder = /* @__PURE__ */ character("folder");
export const GeometricMail = /* @__PURE__ */ character("mail");
export const BookOpen = /* @__PURE__ */ character("book");
export const Brain = /* @__PURE__ */ character("brain");
export const Briefcase = /* @__PURE__ */ character("briefcase");
export const Bug = /* @__PURE__ */ character("bug");
export const Calendar = /* @__PURE__ */ character("calendar");
export const CheckCircle = /* @__PURE__ */ character("verified");
export const ClipboardList = /* @__PURE__ */ character("clipboard");
export const Clock = /* @__PURE__ */ character("clock");
export const Code = /* @__PURE__ */ character("code");
export const Coffee = /* @__PURE__ */ character("coffee");
export const Compass = /* @__PURE__ */ character("compass");
export const FileText = /* @__PURE__ */ character("article");
export const Flame = /* @__PURE__ */ character("flame");
export const Globe = /* @__PURE__ */ character("globe");
export const GraduationCap = /* @__PURE__ */ character("graduate");
export const Heart = /* @__PURE__ */ character("heart");
export const Home = /* @__PURE__ */ character("home");
export const Layers = /* @__PURE__ */ character("layers");
export const Layout = /* @__PURE__ */ character("layout");
export const Lightbulb = /* @__PURE__ */ character("idea");
export const Link2 = /* @__PURE__ */ character("link");
export const MapPin = /* @__PURE__ */ character("pin");
export const MessageCircle = /* @__PURE__ */ character("message");
export const Monitor = /* @__PURE__ */ character("monitor");
export const MousePointerClick = /* @__PURE__ */ character("cursor");
export const Palette = /* @__PURE__ */ character("palette");
export const Puzzle = /* @__PURE__ */ character("puzzle");
export const Quote = /* @__PURE__ */ character("quote");
export const Rocket = /* @__PURE__ */ character("rocket");
export const Search = /* @__PURE__ */ character("search");
export const Send = /* @__PURE__ */ character("send");
export const Smartphone = /* @__PURE__ */ character("smartphone");
export const Sparkles = /* @__PURE__ */ character("sparkles");
export const Sprout = /* @__PURE__ */ character("sprout");
export const Star = /* @__PURE__ */ character("star");
export const Target = /* @__PURE__ */ character("target");
export const Terminal = /* @__PURE__ */ character("terminal");
export const TrendingUp = /* @__PURE__ */ character("growth");
export const Trophy = /* @__PURE__ */ character("trophy");
export const Users = /* @__PURE__ */ character("users");
export const Wrench = /* @__PURE__ */ character("wrench");
export const Zap = /* @__PURE__ */ character("zap");

export const FaGithub = /* @__PURE__ */ logo(logos.FaGithub);
export const FaLinkedinIn = /* @__PURE__ */ logo(logos.FaLinkedinIn);
export const FaXTwitter = /* @__PURE__ */ logo(logos.FaXTwitter);
export const FaFacebookF = /* @__PURE__ */ logo(logos.FaFacebookF);
export const FaBehance = /* @__PURE__ */ logo(logos.FaBehance);
export const FaCodepen = /* @__PURE__ */ logo(logos.FaCodepen);
export const FaDev = /* @__PURE__ */ logo(logos.FaDev);
export const FaDiscord = /* @__PURE__ */ logo(logos.FaDiscord);
export const FaDribbble = /* @__PURE__ */ logo(logos.FaDribbble);
export const FaFigma = /* @__PURE__ */ logo(logos.FaFigma);
export const FaMedium = /* @__PURE__ */ logo(logos.FaMedium);
export const FaPinterestP = /* @__PURE__ */ logo(logos.FaPinterestP);
export const FaStackOverflow = /* @__PURE__ */ logo(logos.FaStackOverflow);
export const FaTelegram = /* @__PURE__ */ logo(logos.FaTelegram);
export const FaThreads = /* @__PURE__ */ logo(logos.FaThreads);
export const FaYoutube = /* @__PURE__ */ logo(logos.FaYoutube);
export const FaWhatsapp = /* @__PURE__ */ logo(logos.FaWhatsapp);
export const FiInstagram = /* @__PURE__ */ logo(logos.FiInstagram);

export const GeometricHeart = Heart;
export const Mail = GeometricMail;
export const FiArrowRight = ArrowRight;
export const FiArrowUp = ArrowUp;
export const FiChevronDown = ChevronDown;
export const FiDownload = Download;
export const FiExternalLink = ExternalLink;
export const FiGithub = FaGithub;
export const FiLinkedin = FaLinkedinIn;
export const FiMail = Mail;
export const FiMapPin = MapPin;
export const FiSend = Send;
export const HiMenu = Menu;
export const HiX = X;
