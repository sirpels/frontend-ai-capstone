import { useRef } from "react";
import { Link } from "react-router";
import ContactForm from "./components/ContactForm";
import PageIntro from "./components/PageIntro";
import SplitText from "./components/SplitText";
import { pageContent } from "./content/pages";
import { site } from "./content/site";
import useScrollReveal from "./hooks/useScrollReveal";
// contact.css pulls in the shared motion.css itself (as about.css does).
import "./styles/contact.css";

const content = pageContent.contact;
const { contact } = site;
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

// The details card, in reading order.
const details = [
  { label: "Phone", value: <a href={contact.phone.href}>{contact.phone.display}</a> },
  {
    label: "WhatsApp",
    value: (
      <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">
        {contact.whatsapp.display}
        {NEW_TAB}
      </a>
    ),
  },
  {
    label: "Email",
    value: (
      <a className="contact-list__email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
    ),
  },
  { label: "Opening hours", value: contact.openingHours },
];

export function meta() {
  return [{ title: content.metaTitle }, { name: "description", content: content.metaDescription }];
}

// Layout: the contact details, the contact form and the enquiry guidance.
// Side by side on wide screens, the form takes the right-hand column.
//
// Motion markers used below (see styles/motion.css and styles/contact.css):
// - The intro is animated by CSS alone, from the first paint; data-replay
//   replays it when it comes back into view.
// - data-reveal: revealed when scrolled into view (or, if already on screen
//   at load, rising in just after the intro): the details and form cards
//   ("card") and the enquiry guidance ("text": only its children animate).
// - reveal-item with --item: children that follow one another in order.
export default function Contact() {
  const { form, enquiry } = content;
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef} className="contact-page">
      <PageIntro
        eyebrow={content.eyebrow}
        title={<SplitText text={content.title} />}
        intro={content.intro}
        replay="intro"
      />

      <div className="contact">
        <div className="container contact__grid">
          <section className="contact-card contact__details" aria-labelledby="contact-details-title" data-reveal="card">
            <h2 id="contact-details-title" className="contact-card__title" style={{ "--item": 0 }}>
              <SplitText text={content.details.title} />
            </h2>
            <dl className="contact-list">
              {details.map((row, index) => (
                <div key={row.label} className="contact-list__row reveal-item" style={{ "--item": 1 + index }}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="contact-form-card contact__form" aria-labelledby="contact-form-title" data-reveal="card">
            <h2 id="contact-form-title" className="contact-card__title" style={{ "--item": 0 }}>
              <SplitText text={form.title} />
            </h2>
            <p className="contact-form-card__lead reveal-item" style={{ "--item": 1 }}>
              {form.lead}
            </p>
            <p className="placeholder-note contact-form-card__status reveal-item" style={{ "--item": 2 }}>
              {form.status}
            </p>
            <ContactForm labelledBy="contact-form-title" firstItem={3} />
          </section>

          <section className="contact-enquiry contact__guidance" aria-labelledby="enquiry-title" data-reveal="text">
            <p className="eyebrow reveal-item" style={{ "--item": 0 }}>
              {enquiry.eyebrow}
            </p>
            <h2 id="enquiry-title" className="section-title" style={{ "--item": 1 }}>
              <SplitText text={enquiry.title} />
            </h2>
            <p className="contact-enquiry__intro reveal-item" style={{ "--item": 3 }}>
              {enquiry.intro}
            </p>
            <ul className="checklist" role="list">
              {enquiry.checklist.map((item, index) => (
                <li key={item} className="reveal-item" style={{ "--item": 4 + index }}>
                  {item}
                </li>
              ))}
            </ul>
            <p
              className="contact-enquiry__follow-up reveal-item"
              style={{ "--item": 4 + enquiry.checklist.length }}
            >
              {enquiry.followUp}
            </p>
            <Link
              className="text-link contact-enquiry__link reveal-item"
              to="/menu"
              style={{ "--item": 5 + enquiry.checklist.length }}
            >
              Browse the menu
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
