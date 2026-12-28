import MenuItem from "./components/MenuItem";
import OrderPanel from "./components/OrderPanel";
import PageIntro from "./components/PageIntro";
import { pageContent } from "./content/pages";
import { menuSections } from "./content/products";
import "./styles/menu.css";

const content = pageContent.menu;

export function meta() {
  return [{ title: content.metaTitle }, { name: "description", content: content.metaDescription }];
}

export default function Menu() {
  return (
    <>
      <PageIntro eyebrow={content.eyebrow} title={content.title} intro={content.intro}>
        <p className="menu-note">{content.note}</p>
      </PageIntro>

      {/* Sticky category links so visitors can jump between sections on mobile. */}
      <nav className="category-nav" aria-label="Menu categories">
        <div className="container">
          <ul className="category-nav__list" role="list">
            {menuSections.map((section) => (
              <li key={section.id}>
                <a className="category-nav__link" href={`#${section.id}`}>
                  {section.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="menu-sections">
        {menuSections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="menu-section"
            aria-labelledby={`${section.id}-title`}
          >
            <div className="container menu-section__inner">
              <div>
                <h2 id={`${section.id}-title`} className="menu-section__title">
                  {section.title}
                </h2>
                <p className="menu-section__description">{section.description}</p>
              </div>
              <ul className="menu-section__items" role="list">
                {section.products.map((product) => (
                  <li key={product.id}>
                    <MenuItem product={product} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="container page-cta">
        <p className="placeholder-note menu-placeholder">{content.placeholder}</p>
        <OrderPanel title={content.cta.title} text={content.cta.text} />
      </div>
    </>
  );
}
