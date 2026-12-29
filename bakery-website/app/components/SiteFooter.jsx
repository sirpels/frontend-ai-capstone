import { Link } from "react-router";
import { developerCredit, navigation, site } from "../content/site";
import Icon from "./Icon";
import Wordmark from "./Wordmark";

const { contact } = site;
const NEW_TAB = <span className="visually-hidden"> (opens in a new tab)</span>;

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
            <div>
              <dt>Address</dt>
              <dd className="site-footer__with-icon">
                <Icon name="Monitor" size={18} />
                {contact.address}
              </dd>
            </div>
            <div>
              <dt>Phone &amp; WhatsApp</dt>
              <dd className="site-footer__stack">
                <a href={contact.phone.href}>{contact.phone.display}</a>
                <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  Message on WhatsApp{NEW_TAB}
                </a>
              </dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>
                <a className="site-footer__email" href={`mailto:${contact.email}`}>
                  {contact.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>Opening hours</dt>
              <dd>{contact.openingHours}</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="footer-follow">
          <h2 id="footer-follow" className="site-footer__heading">
            Follow
          </h2>
          <ul className="site-footer__list" role="list">
            {site.socialLinks.map((social) => (
              <li key={social.platform}>
                <a
                  className="site-footer__social-link"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${social.handle} on ${social.platform}`}
                >
                  <Icon name={social.platform} size={18} />
                  {social.platform}
                  {NEW_TAB}
                </a>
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
