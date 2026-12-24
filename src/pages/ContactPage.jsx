import { useRef, useState } from "react";
import { GeometricMail, MapPin, Sparkles, Sprout } from "../components/icons/GeometricIcons";
import AnimatedSection from "../components/common/AnimatedSection";
import { iconFor } from "../components/common/platformIcons";
import TagButton from "../components/ui/TagButton";
import { contactApi } from "../services/api";
import { usePublicData } from "../hooks/usePublicData";
import { publicProfileService, publicSocialService } from "../admin/services/adminDataService";
import code from "../components/sections/Hero.module.css";
import styles from "./ContactPage.module.css";

const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "name", placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "What's this about?", wide: true },
  { name: "message", label: "Message", placeholder: "Tell me about your project or idea", wide: true },
];
const EMPTY = Object.fromEntries(FIELDS.map(({ name }) => [name, ""]));

function validate(values) {
  const errors = {};
  if (!values.name.trim()) errors.name = "Please add your name";
  if (!values.email.trim()) errors.email = "Please add your email, so I can reply";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = "This email doesn't look right";
  if (!values.subject.trim()) errors.subject = "Please add a subject";
  if (!values.message.trim()) errors.message = "Please write a message";
  return errors;
}

/** The message as the code it would be, changing as the form is filled in. */
function MessagePreview({ values, status }) {
  const lines = [
    <span className={code.comment}>{"// Your message, as you type it"}</span>,
    <><span className={code.keyword}>const</span> message = {"{"}</>,
    ...FIELDS.map(({ name }) => (
      <>{"  "}{name}: <span className={code.string}>{JSON.stringify(values[name])}</span>,</>
    )),
    <>{"};"}</>,
    "",
    <><span className={code.keyword}>await</span> send(message);</>,
    status === "sent" && <span className={code.comment}>{"// Sent. Thank you!"}</span>,
    status === "sending" && <span className={code.comment}>{"// Sending..."}</span>,
  ].filter((line) => line !== false);

  return (
    <div className={styles.preview} aria-hidden="true">
      <div className={code.editorBar}><span>message.js</span></div>
      <pre className={code.code}>
        {lines.map((line, i) => <span key={i} className={code.codeLine}><code>{line}</code></span>)}
      </pre>
    </div>
  );
}

export default function ContactPage() {
  const profile = usePublicData(() => publicProfileService.get());
  const socialLinks = usePublicData(() => publicSocialService.getAll());
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const formRef = useRef(null);

  const details = [
    profile.email && { icon: GeometricMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    ...socialLinks
      .filter((link) => link.platform.toLowerCase() !== "email")
      .map((link) => ({
        icon: iconFor(link.platform),
        label: link.platform,
        value: link.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
        href: link.url,
      })),
    { icon: MapPin, label: "Location", value: profile.location },
    { icon: Sprout, label: "Availability", value: profile.availabilityStatus },
  ].filter((detail) => detail?.value);

  // If the form can't send, the same message can go by email.
  const mailto = profile.email
    && `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(`${values.message}\n\n${values.name}`)}`;

  function change(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setStatus("idle");
  }

  async function submit(event) {
    event.preventDefault();
    if (status === "sending") return;
    const found = validate(values);
    setErrors(found);
    const [firstError] = Object.keys(found);
    if (firstError) {
      setStatus("idle");
      formRef.current.elements[firstError].focus();
      return;
    }
    setStatus("sending");
    try {
      await contactApi.submit(Object.fromEntries(Object.entries(values).map(([name, value]) => [name, value.trim()])));
      setValues(EMPTY);
      setStatus("sent");
    } catch (error) {
      console.error("The contact form could not send:", error);
      setStatus("failed");
    }
  }

  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1><GeometricMail size={64} greet /> Say hello</h1>
        <p>Have a role, a project or a question? Write to me here, or find me on any of the links below.</p>
      </header>

      <AnimatedSection>
        <div className={styles.window}>
          <form ref={formRef} className={styles.form} onSubmit={submit} noValidate>
            {FIELDS.map(({ name, label, wide, ...input }) => {
              const Control = name === "message" ? "textarea" : "input";
              return (
                <div key={name} className={styles.field} data-wide={wide}>
                  <label htmlFor={name}>{label}</label>
                  <Control
                    {...input}
                    id={name}
                    name={name}
                    className={styles.input}
                    value={values[name]}
                    onChange={change}
                    required
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `${name}-error` : undefined}
                  />
                  {errors[name] && <p id={`${name}-error`} className={styles.error}>{errors[name]}</p>}
                </div>
              );
            })}
            <div className={styles.send}>
              <TagButton type="submit" className={styles.submit} disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send message"}
              </TagButton>
              <div role="status">
                {status === "sent" && (
                  <p className={styles.sent}><Sparkles size={40} greet /> Thank you! Your message is on its way.</p>
                )}
                {status === "failed" && (
                  <p className={styles.failed}>
                    Your message couldn&apos;t be sent, but it&apos;s still here.{" "}
                    {mailto ? <a href={mailto}>Send it by email instead</a> : "Please try again in a moment."}
                  </p>
                )}
              </div>
            </div>
          </form>
          <MessagePreview values={values} status={status} />
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <h2 className="visually-hidden">Other ways to reach me</h2>
        <ul className={styles.details}>
          {details.map(({ icon: Icon, label, value, href }) => {
            const body = (
              <>
                <span className={styles.icon}><Icon size={44} /></span>
                <span className={styles.detail}>
                  <span className={styles.label}>{label}</span>
                  <span className={styles.value}>{value}</span>
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a className={styles.card} href={href} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
                    {body}
                  </a>
                ) : <div className={styles.card} data-character-host>{body}</div>}
              </li>
            );
          })}
        </ul>
      </AnimatedSection>
    </div>
  );
}
