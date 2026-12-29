// Contact form rules, shared by the browser (app/components/ContactForm.jsx)
// and the Worker that sends the email (worker/contact.js), so both validate
// a message in exactly the same way. The Worker always validates again: the
// browser checks are only there to help the visitor.

export const CONTACT_ENDPOINT = "/api/contact";

export const CONTACT_FIELDS = ["name", "email", "phone", "subject", "message"];

// Spam trap: a field people never see or fill in (hidden from view and from
// screen readers). Anything in it came from a script.
export const CONTACT_HONEYPOT = "reference";

// A person cannot fill in the form faster than this (milliseconds from the
// form appearing to sending it); scripts usually do. The browser waits out
// any remainder before sending, so a quick visitor is never mistaken for one.
export const CONTACT_MIN_FILL_MS = 2500;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  phone: 30,
  subject: 150,
  messageMin: 10,
  message: 5000,
};

// Deliberately simple: something@something.something, with no spaces.
// The real test of an address is whether a reply reaches it.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Digits with the usual separators, and an optional leading +.
const PHONE_PATTERN = /^\+?[\d\s().-]{6,30}$/;
// Control characters (line breaks are allowed in the message only).
const CONTROL_CHARS = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
const LINE_BREAKS = /[\r\n]+/g;

const text = (value) => (typeof value === "string" ? value : "");

// Trims every field, removes control characters, and keeps line breaks only
// in the message (so no header can be smuggled in through the subject).
export function cleanContact(input = {}) {
  const single = (value) => text(value).replace(CONTROL_CHARS, "").replace(LINE_BREAKS, " ").trim();
  return {
    name: single(input.name),
    email: single(input.email),
    phone: single(input.phone),
    subject: single(input.subject),
    message: text(input.message).replace(CONTROL_CHARS, "").replace(/\r\n?/g, "\n").trim(),
  };
}

// Returns { values, errors }: the cleaned values, and a message for each
// field that needs attention (empty when the form is ready to send).
export function validateContact(input) {
  const values = cleanContact(input);
  const errors = {};

  if (!values.name) errors.name = "Please enter your name.";
  else if (values.name.length > CONTACT_LIMITS.name)
    errors.name = `Please keep your name under ${CONTACT_LIMITS.name} characters.`;

  if (!values.email) errors.email = "Please enter your email address.";
  else if (values.email.length > CONTACT_LIMITS.email || !EMAIL_PATTERN.test(values.email))
    errors.email = "Please enter a valid email address, like name@example.com.";

  if (values.phone && (!PHONE_PATTERN.test(values.phone) || values.phone.replace(/\D/g, "").length < 6))
    errors.phone = "Please enter a phone number using digits, spaces and an optional +.";

  if (values.subject.length > CONTACT_LIMITS.subject)
    errors.subject = `Please keep the subject under ${CONTACT_LIMITS.subject} characters.`;

  if (!values.message) errors.message = "Please enter your message.";
  else if (values.message.length < CONTACT_LIMITS.messageMin)
    errors.message = `Please write at least ${CONTACT_LIMITS.messageMin} characters.`;
  else if (values.message.length > CONTACT_LIMITS.message)
    errors.message = `Please keep your message under ${CONTACT_LIMITS.message} characters.`;

  return { values, errors };
}
