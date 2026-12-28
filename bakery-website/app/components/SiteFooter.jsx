import { Link } from "react-router";
import { developerCredit, navigation, site } from "../content/site";
import Wordmark from "./Wordmark";

const PLACEHOLDER = "To be confirmed";

const contactRows = [
  { label: "Address", value: site.contact.address },
  { label: "Phone & WhatsApp", value: site.contact.phone },
  { label: "Email", value: site.contact.email },
  { label: "Opening hours", value: site.contact.openingHours },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <Wordmark />
          <p className="site-footer__tagline">{site.tagline}</p>
        </div>

        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="site-footer__heading">
            Explore
          </h2>
          <ul className="site-footer__list" role="list">
            {navigation.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <section aria-labelledby="footer-contact">
          <h2 id="footer-contact" className="site-footer__heading">
            Contact
          </h2>
          <dl className="site-footer__details">
            {contactRows.map((row) => (
              <div key={row.label}>
                <dt>{row.label}</dt>
                <dd className={row.value ? undefined : "is-placeholder"}>
                  {row.value ?? PLACEHOLDER}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="footer-follow">
          <h2 id="footer-follow" className="site-footer__heading">
            Follow
          </h2>
          <ul className="site-footer__list" role="list">
            {site.socialLinks.map((social) => (
              <li key={social.platform}>
                {social.url ? (
                  <a href={social.url} rel="noopener noreferrer" target="_blank">
                    {social.platform}
                  </a>
                ) : (
                  <span className="is-placeholder">{social.platform}: link to be added</span>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="container site-footer__bottom">
        {/* The year is set at build time; the warning flag avoids a hydration
            mismatch if the site is visited in a later year than it was built. */}
        <p suppressHydrationWarning>
          &copy; {new Date().getFullYear()} {site.name}
        </p>
        <p>{developerCredit}</p>
      </div>
    </footer>
  );
}
