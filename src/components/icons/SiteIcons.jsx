import {
  faArrowDown,
  faArrowLeft,
  faArrowPointer,
  faArrowRight,
  faArrowUp,
  faArrowUpRightFromSquare,
  faAward,
  faBars,
  faBell,
  faBolt,
  faBoltLightning,
  faBookOpen,
  faBoxArchive,
  faBoxOpen,
  faBrain,
  faBriefcase,
  faBug,
  faBullseye,
  faCalendarDays,
  faCamera,
  faChartColumn,
  faCheck,
  faChevronDown,
  faChevronLeft,
  faChevronRight,
  faChevronUp,
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faCircleXmark,
  faClipboardList,
  faClock,
  faCode,
  faCodeBranch,
  faComment,
  faCommentDots,
  faCompass,
  faCopy,
  faDesktop,
  faDownload,
  faEnvelope,
  faEnvelopeOpen,
  faEye,
  faEyeSlash,
  faFileCode,
  faFileLines,
  faFilePen,
  faFilter,
  faFire,
  faFloppyDisk,
  faFolderOpen,
  faGaugeHigh,
  faGear,
  faGlobe,
  faGraduationCap,
  faGripVertical,
  faHand,
  faHandPointer,
  faHeart,
  faImage,
  faInbox,
  faLaptopCode,
  faLayerGroup,
  faLightbulb,
  faLink,
  faList,
  faLocationDot,
  faLock,
  faMagnifyingGlass,
  faMessage,
  faMobileScreenButton,
  faMugHot,
  faN,
  faPaintbrush,
  faPalette,
  faPaperPlane,
  faPen,
  faPenToSquare,
  faPlay,
  faPlus,
  faPuzzlePiece,
  faQuoteLeft,
  faReply,
  faRightFromBracket,
  faRightToBracket,
  faRocket,
  faRotateLeft,
  faSeedling,
  faSpinner,
  faStar,
  faTableColumns,
  faTerminal,
  faTrashCan,
  faTriangleExclamation,
  faTrophy,
  faUpload,
  faUser,
  faUsers,
  faWandMagicSparkles,
  faWrench,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import {
  faClaude,
  faCss,
  faFacebookF,
  faFigma,
  faGitAlt,
  faGithub,
  faGoogle,
  faHtml5,
  faInstagram,
  faJs,
  faLinkedinIn,
  faOpenai,
  faReact,
  faSlack,
  faTailwindCss,
  faBehance,
  faCodepen,
  faDev,
  faDiscord,
  faDribbble,
  faMedium,
  faPinterestP,
  faStackOverflow,
  faTelegram,
  faThreads,
  faYoutube,
  faWhatsapp,
  faXTwitter,
} from "@fortawesome/free-brands-svg-icons";
import "@fortawesome/fontawesome-svg-core/styles.css";

function createIcon({ icon: [viewWidth, viewHeight, , , path] }, animation) {
  return function SiteIcon({ size = 24, width = size, height = size, className, style, ...props }) {
    const iconStyle = animation && animation !== "fa-spin"
      ? { "--fa-animation-iteration-count": 1, ...style }
      : style;

    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${viewWidth} ${viewHeight}`}
        className={[className, animation].filter(Boolean).join(" ")}
        style={iconStyle}
        aria-hidden={props["aria-hidden"] ?? true}
        focusable="false"
      >
        <path fill="currentColor" d={path} />
      </svg>
    );
  };
}

export const ArrowDown = /* @__PURE__ */ createIcon(faArrowDown);
export const Claude = /* @__PURE__ */ createIcon(faClaude);
export const Google = /* @__PURE__ */ createIcon(faGoogle);
export const OpenAI = /* @__PURE__ */ createIcon(faOpenai);
export const Slack = /* @__PURE__ */ createIcon(faSlack);
export const ArrowUp = /* @__PURE__ */ createIcon(faArrowUp);
export const ArrowLeft = /* @__PURE__ */ createIcon(faArrowLeft);
export const ArrowRight = /* @__PURE__ */ createIcon(faArrowRight);
export const ArrowUpRight = /* @__PURE__ */ createIcon(faArrowUpRightFromSquare);
export const ChevronDown = /* @__PURE__ */ createIcon(faChevronDown);
export const ChevronUp = /* @__PURE__ */ createIcon(faChevronUp);
export const ChevronLeft = /* @__PURE__ */ createIcon(faChevronLeft);
export const ChevronRight = /* @__PURE__ */ createIcon(faChevronRight);
export const Check = /* @__PURE__ */ createIcon(faCheck);
export const Plus = /* @__PURE__ */ createIcon(faPlus);
export const X = /* @__PURE__ */ createIcon(faXmark);
export const Menu = /* @__PURE__ */ createIcon(faBars);
export const CheckCircle = /* @__PURE__ */ createIcon(faCircleCheck);
export const XCircle = /* @__PURE__ */ createIcon(faCircleXmark);
export const AlertCircle = /* @__PURE__ */ createIcon(faCircleExclamation);
export const AlertTriangle = /* @__PURE__ */ createIcon(faTriangleExclamation);
export const Info = /* @__PURE__ */ createIcon(faCircleInfo);
export const Search = /* @__PURE__ */ createIcon(faMagnifyingGlass);
export const ExternalLink = /* @__PURE__ */ createIcon(faArrowUpRightFromSquare);
export const Download = /* @__PURE__ */ createIcon(faDownload);
export const Upload = /* @__PURE__ */ createIcon(faUpload);
export const Loader = /* @__PURE__ */ createIcon(faSpinner, "fa-spin");
export const Clock = /* @__PURE__ */ createIcon(faClock);
export const Calendar = /* @__PURE__ */ createIcon(faCalendarDays);
export const MapPin = /* @__PURE__ */ createIcon(faLocationDot);
export const Compass = /* @__PURE__ */ createIcon(faCompass);
export const Target = /* @__PURE__ */ createIcon(faBullseye);
export const Globe = /* @__PURE__ */ createIcon(faGlobe);
export const Mail = /* @__PURE__ */ createIcon(faEnvelope);
export const MailOpen = /* @__PURE__ */ createIcon(faEnvelopeOpen);
export const Send = /* @__PURE__ */ createIcon(faPaperPlane);
export const MessageCircle = /* @__PURE__ */ createIcon(faComment);
export const MessageSquare = /* @__PURE__ */ createIcon(faMessage);
export const MessageSquareQuote = /* @__PURE__ */ createIcon(faCommentDots);
export const Reply = /* @__PURE__ */ createIcon(faReply);
export const Quote = /* @__PURE__ */ createIcon(faQuoteLeft);
export const Heart = /* @__PURE__ */ createIcon(faHeart, "fa-beat");
export const Star = /* @__PURE__ */ createIcon(faStar);
export const Sparkles = /* @__PURE__ */ createIcon(faWandMagicSparkles, "fa-fade");
export const Flame = /* @__PURE__ */ createIcon(faFire);
export const Zap = /* @__PURE__ */ createIcon(faBolt);
export const Award = /* @__PURE__ */ createIcon(faAward);
export const Trophy = /* @__PURE__ */ createIcon(faTrophy);
export const GraduationCap = /* @__PURE__ */ createIcon(faGraduationCap);
export const BookOpen = /* @__PURE__ */ createIcon(faBookOpen);
export const Briefcase = /* @__PURE__ */ createIcon(faBriefcase);
export const Coffee = /* @__PURE__ */ createIcon(faMugHot);
export const Sprout = /* @__PURE__ */ createIcon(faSeedling);
export const Palette = /* @__PURE__ */ createIcon(faPalette);
export const Code = /* @__PURE__ */ createIcon(faCode);
export const Braces = /* @__PURE__ */ createIcon(faCode);
export const Terminal = /* @__PURE__ */ createIcon(faTerminal);
export const Monitor = /* @__PURE__ */ createIcon(faDesktop);
export const Smartphone = /* @__PURE__ */ createIcon(faMobileScreenButton);
export const Layout = /* @__PURE__ */ createIcon(faTableColumns);
export const LayoutDashboard = /* @__PURE__ */ createIcon(faGaugeHigh);
export const Layers = /* @__PURE__ */ createIcon(faLayerGroup);
export const FolderOpen = /* @__PURE__ */ createIcon(faFolderOpen);
export const FileText = /* @__PURE__ */ createIcon(faFileLines);
export const FileJson = /* @__PURE__ */ createIcon(faFileCode);
export const FileEdit = /* @__PURE__ */ createIcon(faFilePen);
export const ClipboardList = /* @__PURE__ */ createIcon(faClipboardList);
export const Edit = /* @__PURE__ */ createIcon(faPenToSquare);
export const PenLine = /* @__PURE__ */ createIcon(faPen);
export const Paintbrush = /* @__PURE__ */ createIcon(faPaintbrush);
export const Wrench = /* @__PURE__ */ createIcon(faWrench);
export const Settings = /* @__PURE__ */ createIcon(faGear);
export const Lightbulb = /* @__PURE__ */ createIcon(faLightbulb);
export const Brain = /* @__PURE__ */ createIcon(faBrain);
export const Puzzle = /* @__PURE__ */ createIcon(faPuzzlePiece);
export const Rocket = /* @__PURE__ */ createIcon(faRocket);
export const Bug = /* @__PURE__ */ createIcon(faBug);
export const Camera = /* @__PURE__ */ createIcon(faCamera);
export const Image = /* @__PURE__ */ createIcon(faImage);
export const User = /* @__PURE__ */ createIcon(faUser);
export const Users = /* @__PURE__ */ createIcon(faUsers);
export const Eye = /* @__PURE__ */ createIcon(faEye);
export const EyeOff = /* @__PURE__ */ createIcon(faEyeSlash);
export const Lock = /* @__PURE__ */ createIcon(faLock);
export const LogIn = /* @__PURE__ */ createIcon(faRightToBracket);
export const LogOut = /* @__PURE__ */ createIcon(faRightFromBracket);
export const Link = /* @__PURE__ */ createIcon(faLink);
export const Copy = /* @__PURE__ */ createIcon(faCopy);
export const Save = /* @__PURE__ */ createIcon(faFloppyDisk);
export const Trash2 = /* @__PURE__ */ createIcon(faTrashCan);
export const Archive = /* @__PURE__ */ createIcon(faBoxArchive);
export const ArchiveRestore = /* @__PURE__ */ createIcon(faBoxOpen);
export const Inbox = /* @__PURE__ */ createIcon(faInbox);
export const Bell = /* @__PURE__ */ createIcon(faBell);
export const RotateCcw = /* @__PURE__ */ createIcon(faRotateLeft);
export const BarChart3 = /* @__PURE__ */ createIcon(faChartColumn);
export const List = /* @__PURE__ */ createIcon(faList);
export const GripVertical = /* @__PURE__ */ createIcon(faGripVertical);
export const Filter = /* @__PURE__ */ createIcon(faFilter);
export const GitBranch = /* @__PURE__ */ createIcon(faCodeBranch);
export const MousePointer = /* @__PURE__ */ createIcon(faArrowPointer);
export const MousePointerClick = /* @__PURE__ */ createIcon(faHandPointer);
export const Hand = /* @__PURE__ */ createIcon(faHand);
export const FaFacebookF = /* @__PURE__ */ createIcon(faFacebookF);
export const FaGithub = /* @__PURE__ */ createIcon(faGithub);
export const FaLinkedinIn = /* @__PURE__ */ createIcon(faLinkedinIn);
export const FaBehance = /* @__PURE__ */ createIcon(faBehance);
export const FaCodepen = /* @__PURE__ */ createIcon(faCodepen);
export const FaDev = /* @__PURE__ */ createIcon(faDev);
export const FaDiscord = /* @__PURE__ */ createIcon(faDiscord);
export const FaDribbble = /* @__PURE__ */ createIcon(faDribbble);
export const FaFigma = /* @__PURE__ */ createIcon(faFigma);
export const FaMedium = /* @__PURE__ */ createIcon(faMedium);
export const FaPinterestP = /* @__PURE__ */ createIcon(faPinterestP);
export const FaStackOverflow = /* @__PURE__ */ createIcon(faStackOverflow);
export const FaTelegram = /* @__PURE__ */ createIcon(faTelegram);
export const FaThreads = /* @__PURE__ */ createIcon(faThreads);
export const FaYoutube = /* @__PURE__ */ createIcon(faYoutube);
export const FaWhatsapp = /* @__PURE__ */ createIcon(faWhatsapp);
export const FaXTwitter = /* @__PURE__ */ createIcon(faXTwitter);
export const FiInstagram = /* @__PURE__ */ createIcon(faInstagram);
export const SiCss = /* @__PURE__ */ createIcon(faCss);
export const SiFigma = /* @__PURE__ */ createIcon(faFigma);
export const SiHtml5 = /* @__PURE__ */ createIcon(faHtml5);
export const SiJavascript = /* @__PURE__ */ createIcon(faJs);
export const SiNextdotjs = /* @__PURE__ */ createIcon(faN);
export const SiReact = /* @__PURE__ */ createIcon(faReact);
export const SiTailwindcss = /* @__PURE__ */ createIcon(faTailwindCss);
export const SiVercel = /* @__PURE__ */ createIcon(faPlay);
export const SiVite = /* @__PURE__ */ createIcon(faBoltLightning);
export const VscVscode = /* @__PURE__ */ createIcon(faLaptopCode);
export const Code2 = Code;
export const Pen = Edit;
export const Link2 = Link;
export const HiMenu = Menu;
export const HiX = X;
export const FiGithub = FaGithub;
export const FiLinkedin = FaLinkedinIn;
export const SiGithub = FaGithub;
export const SiGit = /* @__PURE__ */ createIcon(faGitAlt);
export const FiArrowRight = ArrowRight;
export const FiArrowUp = ArrowUp;
export const FiChevronDown = ChevronDown;
export const FiDownload = Download;
export const FiExternalLink = ExternalLink;
export const FiGlobe = Globe;
export const FiMail = Mail;
export const FiMapPin = MapPin;
export const FiSend = Send;
