import { useRef } from "react";
import { Link } from "react-router";
import ContactForm from "./components/ContactForm";
import PageIntro from "./components/PageIntro";
import SplitText from "./components/SplitText";
import { pageContent } from "./content/pages";
import { developer } from "./content/site";
import useScrollReveal from "./hooks/useScrollReveal";
// contact.css pulls in the shared motion.css itself (as about.css does).
import "./styles/contact.css";

const content = pageContent.contact;

export function meta() {
  return [{ title: content.metaTitle }, { name: "description", content: content.metaDescription }];
}

// Layout: the portfolio notice (with the developer's phone and WhatsApp),
// the contact form and the enquiry guidance. Side by side on wide screens,
// the form takes the right-hand column.
//
// Motion markers used below (see styles/motion.css and styles/contact.css):
// - The intro is animated by CSS alone, from the first paint; data-replay
//   replays it when it comes back into view.
// - data-reveal: revealed when scrolled into view (or, if already on screen
//   at load, rising in just after the intro): the notice and form cards
//   ("card") and the enquiry guidance ("text": only its children animate).
// - reveal-item with --item: children that follow one another in order.
export default function Contact() {
  const { notice, form, enquiry } = content;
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
          <section className="contact-card contact__notice" aria-labelledby="contact-notice-title" data-reveal="card">
            <h2 id="contact-notice-title" className="contact-card__title" style={{ "--item": 0 }}>
              <SplitText text={notice.title} />
            </h2>
            <p className="contact-card__text reveal-item" style={{ "--item": 1 }}>
              {notice.text}
            </p>

            <h3 className="contact-card__subtitle reveal-item" style={{ "--item": 2 }}>
              {notice.contactTitle}
            </h3>
            <dl className="contact-list">
              <div className="contact-list__row reveal-item" style={{ "--item": 3 }}>
                <dt>Phone</dt>
                <dd>
                  <a href={developer.phone.href}>{developer.phone.display}</a>
                </dd>
              </div>
              <div className="contact-list__row reveal-item" style={{ "--item": 4 }}>
                <dt>WhatsApp</dt>
                <dd>
                  <a href={developer.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    Message on WhatsApp<span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
            <p className="contact-card__note reveal-item" style={{ "--item": 5 }}>
              {notice.personalNote}
            </p>
          </section>

          <section className="contact-form-card contact__form" aria-labelledby="contact-form-title" data-reveal="card">
            <h2 id="contact-form-title" className="contact-card__title" style={{ "--item": 0 }}>
              <SplitText text={form.title} />
            </h2>
            <p className="contact-form-card__lead reveal-item" style={{ "--item": 1 }}>
              {form.lead}
            </p>
            <ContactForm labelledBy="contact-form-title" firstItem={2} />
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
