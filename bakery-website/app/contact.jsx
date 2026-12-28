import { Link } from "react-router";
import PageIntro from "./components/PageIntro";
import { pageContent } from "./content/pages";
import { site } from "./content/site";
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

export default function Contact() {
  const { details, enquiry } = content;

  return (
    <>
      <PageIntro eyebrow={content.eyebrow} title={content.title} intro={content.intro} />

      <div className="contact">
        <div className="container contact__grid">
          <section className="contact-card" aria-labelledby="contact-details-title">
            <h2 id="contact-details-title" className="contact-card__title">
              {details.title}
            </h2>
            <p className="placeholder-note">{details.placeholder}</p>

            <dl className="contact-list">
              {contactDetails.map((row) => (
                <div key={row.label} className="contact-list__row">
                  <dt>{row.label}</dt>
                  <dd className={row.value ? undefined : "is-placeholder"}>
                    {row.value ?? PLACEHOLDER}
                  </dd>
                </div>
              ))}
            </dl>

            <h3 className="contact-card__subtitle">{details.socialTitle}</h3>
            <ul className="contact-social" role="list">
              {site.socialLinks.map((social) => (
                <li key={social.platform}>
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

          <section className="contact-enquiry" aria-labelledby="enquiry-title">
            <p className="eyebrow">{enquiry.eyebrow}</p>
            <h2 id="enquiry-title" className="section-title">
              {enquiry.title}
            </h2>
            <p className="contact-enquiry__intro">{enquiry.intro}</p>
            <ul className="checklist" role="list">
              {enquiry.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="contact-enquiry__follow-up">{enquiry.followUp}</p>
            <p className="placeholder-note">{enquiry.whatsappPlaceholder}</p>
            <Link className="text-link contact-enquiry__link" to="/menu">
              Browse the menu
            </Link>
          </section>
        </div>
      </div>
    </>
  );
}
