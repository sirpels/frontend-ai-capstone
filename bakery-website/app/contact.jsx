import { useRef } from "react";
import { Link } from "react-router";
import PageIntro from "./components/PageIntro";
import SplitText from "./components/SplitText";
import { pageContent } from "./content/pages";
import { site } from "./content/site";
import useScrollReveal from "./hooks/useScrollReveal";
// contact.css pulls in the shared motion.css itself (as about.css does).
import "./styles/contact.css";

const content = pageContent.contact;
const PLACEHOLDER = "To be confirmed";

// Unconfirmed details are null in site.js and shown as placeholders here.
// There is deliberately no contact form: the site has no backend to send it.
const contactDetails = [
  { label: "Address", value: site.contact.address },
  { label: "Phone", value: site.contact.phone },
  { label: "WhatsApp", value: site.whatsappNumber },
  { label: "Email", value: site.contact.email },
  { label: "Opening hours", value: site.contact.openingHours },
];

export function meta() {
  return [{ title: content.metaTitle }, { name: "description", content: content.metaDescription }];
}

// Motion markers used below (see styles/motion.css and styles/contact.css):
// - The intro is animated by CSS alone, from the first paint; data-replay
//   replays it when it comes back into view.
// - data-reveal: revealed when scrolled into view (or, if already on screen
//   at load, rising in just after the intro): the details card ("card") and
//   the enquiry guidance ("text": only its children animate).
// - reveal-item with --item: children that follow one another in order,
//   from the card's title down to its last link.
export default function Contact() {
  const { details, enquiry } = content;
  const pageRef = useRef(null);
  useScrollReveal(pageRef);
  // Items of the details card, in reading order.
  const rowItem = 2;
  const socialItem = rowItem + contactDetails.length + 1;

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
          <section className="contact-card" aria-labelledby="contact-details-title" data-reveal="card">
            <h2 id="contact-details-title" className="contact-card__title" style={{ "--item": 0 }}>
              <SplitText text={details.title} />
            </h2>
            <p className="placeholder-note reveal-item" style={{ "--item": 1 }}>
              {details.placeholder}
            </p>

            <dl className="contact-list">
              {contactDetails.map((row, index) => (
                <div
                  key={row.label}
                  className="contact-list__row reveal-item"
                  style={{ "--item": rowItem + index }}
                >
                  <dt>{row.label}</dt>
                  <dd className={row.value ? undefined : "is-placeholder"}>
                    {row.value ?? PLACEHOLDER}
                  </dd>
                </div>
              ))}
            </dl>

            <h3
              className="contact-card__subtitle reveal-item"
              style={{ "--item": socialItem - 1 }}
            >
              {details.socialTitle}
            </h3>
            <ul className="contact-social" role="list">
              {site.socialLinks.map((social, index) => (
                <li key={social.platform} className="reveal-item" style={{ "--item": socialItem + index }}>
                  {social.url ? (
                    <a href={social.url} rel="noopener noreferrer" target="_blank">
                      {social.platform}
                    </a>
                  ) : (
                    <>
                      <span className="contact-social__name">{social.platform}:</span>{" "}
                      <span className="is-placeholder">link to be added</span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="contact-enquiry" aria-labelledby="enquiry-title" data-reveal="text">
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
            <p className="placeholder-note reveal-item" style={{ "--item": 5 + enquiry.checklist.length }}>
              {enquiry.whatsappPlaceholder}
            </p>
            <Link
              className="text-link contact-enquiry__link reveal-item"
              to="/menu"
              style={{ "--item": 6 + enquiry.checklist.length }}
            >
              Browse the menu
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
