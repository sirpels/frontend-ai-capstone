import { Link, NavLink } from "react-router";
import { navigation, site } from "../content/site";
import Wordmark from "./Wordmark";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label={`${site.name} home`}>
          <Wordmark />
        </Link>

        <nav aria-label="Main navigation">
          <ul className="site-nav" role="list">
            {navigation.map((item) => (
              <li key={item.to}>
                {/* NavLink sets aria-current="page" on the active link. */}
                <NavLink to={item.to} end={item.to === "/"} className="site-nav__link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
