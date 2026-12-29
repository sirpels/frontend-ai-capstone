import { useEffect, useRef, useState } from "react";
import { site } from "../content/site";
import {
  CONTACT_ENDPOINT,
  CONTACT_FIELDS,
  CONTACT_HONEYPOT,
  CONTACT_LIMITS,
  CONTACT_MIN_FILL_MS,
  validateContact,
} from "../lib/contact";

// The contact form. It sends the message to the Worker (worker/contact.js),
// which validates it again and emails it through Resend. Success is only
// shown once the Worker confirms the email was accepted.
//
// - Without JavaScript it is a normal form: the browser checks the required
//   fields, posts to the same endpoint and gets a simple result page back.
// - With JavaScript it is checked here first (same rules as the Worker, from
//   lib/contact.js), sent in the background, and the result is announced in
//   place. What the visitor typed is kept unless the message was sent.
// - While sending, a second submit is ignored. Retrying an unchanged message
//   reuses its id, so the email service never delivers it twice.

const { contact } = site;
const EMPTY = { name: "", email: "", phone: "", subject: "", message: "" };
const REQUEST_TIMEOUT = 20000;

const FIELDS = [
  { name: "name", label: "Full name", autoComplete: "name", maxLength: CONTACT_LIMITS.name, required: true },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    inputMode: "email",
    spellCheck: false,
    maxLength: CONTACT_LIMITS.email,
    required: true,
  },
  { name: "phone", label: "Phone", type: "tel", autoComplete: "tel", inputMode: "tel", maxLength: CONTACT_LIMITS.phone },
  { name: "subject", label: "Subject", autoComplete: "off", maxLength: CONTACT_LIMITS.subject },
  {
    name: "message",
    label: "Message",
    multiline: true,
    maxLength: CONTACT_LIMITS.message,
    minLength: CONTACT_LIMITS.messageMin,
    required: true,
    hint: `At least ${CONTACT_LIMITS.messageMin} characters.`,
  },
];

const newSubmissionId = () =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Sends the message and reports what happened, never throwing.
async function send(payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
  try {
    const response = await fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    return { ok: response.ok && data?.ok === true, data };
  } catch (error) {
    return { ok: false, timedOut: error?.name === "AbortError", offline: true };
  } finally {
    clearTimeout(timer);
  }
}

function failureMessage(result) {
  if (result.timedOut) return "Sending took too long, so your message may not have been sent. Please try again.";
  if (result.offline) return "Your message could not be sent. Please check your internet connection and try again.";
  return result.data?.message ?? "Your message could not be sent right now. Please try again later.";
}

export default function ContactForm({ labelledBy, firstItem = 0 }) {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  // state: "idle" | "sending" | "success" | "error"
  const [status, setStatus] = useState({ state: "idle" });
  // The browser's own checks are for visitors without JavaScript; once the
  // form is running, its own messages take over.
  const [enhanced, setEnhanced] = useState(false);

  const startedAt = useRef(0);
  const sending = useRef(false);
  const attempt = useRef(null);
  const fields = useRef({});
  const statusRef = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();
    setEnhanced(true);
  }, []);

  // Results that are not about one field are focused, so they are read out
  // and in view; field problems focus the first field instead.
  useEffect(() => {
    if (status.focus) statusRef.current?.focus();
  }, [status]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    // An error already shown updates as the visitor fixes it.
    if (errors[name]) {
      const { errors: next } = validateContact({ ...values, [name]: value });
      setErrors((current) => {
        const updated = { ...current };
        if (next[name]) updated[name] = next[name];
        else delete updated[name];
        return updated;
      });
    }
  };

  const showFieldErrors = (found, message) => {
    setErrors(found);
    setStatus({ state: "error", message });
    fields.current[CONTACT_FIELDS.find((name) => found[name])]?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (sending.current) return;
    // Read now: React clears currentTarget once this handler awaits.
    const trap = event.currentTarget.elements[CONTACT_HONEYPOT]?.value ?? "";

    const { values: clean, errors: found } = validateContact(values);
    if (Object.keys(found).length > 0) {
      showFieldErrors(found, "Please check the highlighted fields and try again.");
      return;
    }

    sending.current = true;
    setErrors({});
    setStatus({ state: "sending", message: "Sending your message…" });

    // A retry of the same message keeps its id; any change gets a new one.
    const key = JSON.stringify(clean);
    if (attempt.current?.key !== key) attempt.current = { key, id: newSubmissionId() };

    const elapsed = Date.now() - startedAt.current;
    if (elapsed < CONTACT_MIN_FILL_MS) await wait(CONTACT_MIN_FILL_MS - elapsed);

    const result = await send({
      ...clean,
      [CONTACT_HONEYPOT]: trap,
      elapsed: Date.now() - startedAt.current,
      submissionId: attempt.current.id,
    });
    sending.current = false;

    if (result.ok) {
      attempt.current = null;
      setValues(EMPTY);
      setStatus({
        state: "success",
        focus: true,
        message: `Thank you, ${clean.name}. Your message has been sent, and the reply will come to ${clean.email}.`,
      });
    } else if (result.data?.errors) {
      showFieldErrors(result.data.errors, result.data.message);
    } else {
      setStatus({ state: "error", focus: true, alternatives: true, message: failureMessage(result) });
    }
  };

  const isSending = status.state === "sending";

  return (
    <form
      className="contact-form"
      action={CONTACT_ENDPOINT}
      method="post"
      noValidate={enhanced}
      onSubmit={handleSubmit}
      aria-labelledby={labelledBy}
      aria-busy={isSending}
    >
      <div className="contact-form__fields">
        {FIELDS.map((field, index) => {
          const id = `contact-${field.name}`;
          const error = errors[field.name];
          const describedBy = [field.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
          const Control = field.multiline ? "textarea" : "input";
          return (
            <div
              key={field.name}
              className={`contact-form__field reveal-item${field.multiline ? " contact-form__field--wide" : ""}`}
              style={{ "--item": firstItem + index }}
            >
              <label className="contact-form__label" htmlFor={id}>
                {field.label}
                {!field.required && <span className="contact-form__optional"> (optional)</span>}
              </label>
              {field.hint && (
                <p id={`${id}-hint`} className="contact-form__hint">
                  {field.hint}
                </p>
              )}
              <Control
                ref={(element) => {
                  fields.current[field.name] = element;
                }}
                id={id}
                className="contact-form__control"
                name={field.name}
                type={field.multiline ? undefined : (field.type ?? "text")}
                rows={field.multiline ? 6 : undefined}
                value={values[field.name]}
                onChange={handleChange}
                readOnly={isSending}
                required={field.required}
                minLength={field.minLength}
                maxLength={field.maxLength}
                autoComplete={field.autoComplete}
                inputMode={field.inputMode}
                spellCheck={field.spellCheck}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy || undefined}
              />
              {error && (
                <p id={`${id}-error`} className="contact-form__error">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Spam trap: hidden from everyone, so only scripts fill it in. */}
      <div className="contact-form__trap" aria-hidden="true">
        <label htmlFor="contact-reference">Reference (leave this empty)</label>
        <input id="contact-reference" type="text" name={CONTACT_HONEYPOT} tabIndex={-1} autoComplete="off" />
      </div>

      <div className="contact-form__actions reveal-item" style={{ "--item": firstItem + FIELDS.length }}>
        <button
          type="submit"
          className="button button--primary contact-form__submit"
          aria-disabled={isSending || undefined}
        >
          {isSending ? "Sending…" : "Send message"}
        </button>
      </div>

      <div
        ref={statusRef}
        className={`contact-form__status contact-form__status--${status.state}`}
        role="status"
        tabIndex={-1}
      >
        {status.message && <p>{status.message}</p>}
        {status.alternatives && (
          <p>
            You can also call <a href={contact.phone.href}>{contact.phone.display}</a>,{" "}
            <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">
              send a WhatsApp message<span className="visually-hidden"> (opens in a new tab)</span>
            </a>{" "}
            or email <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>
        )}
      </div>
    </form>
  );
}
