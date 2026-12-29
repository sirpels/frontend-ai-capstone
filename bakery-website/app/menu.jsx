import { useRef } from "react";
import MenuItem from "./components/MenuItem";
import OrderPanel from "./components/OrderPanel";
import PageIntro from "./components/PageIntro";
import SplitText from "./components/SplitText";
import { pageContent } from "./content/pages";
import { menuSections } from "./content/products";
import useScrollReveal from "./hooks/useScrollReveal";
// menu.css pulls in the shared motion.css itself (as about.css does).
import "./styles/menu.css";

const content = pageContent.menu;

export function meta() {
  return [{ title: content.metaTitle }, { name: "description", content: content.metaDescription }];
}

// Motion markers used below (see styles/motion.css and styles/menu.css):
// - The intro and the category links are animated by CSS alone, from the
//   first paint; data-replay replays the intro when it comes back into view.
//   The category bar stays put once shown, so it is always ready to use.
// - data-reveal: revealed when scrolled into view: each section heading
//   ("text": only its children animate), each menu entry ("item"), the
//   placeholder note and the closing panel ("scale").
// - reveal-item with --item: children that follow one another in order.
// - --reveal-delay: staggers the entries of a section.
export default function Menu() {
  const pageRef = useRef(null);
  useScrollReveal(pageRef);

  return (
    <div ref={pageRef} className="menu-page">
      <PageIntro
        eyebrow={content.eyebrow}
        title={<SplitText text={content.title} />}
        intro={content.intro}
        replay="intro"
      >
        <p className="menu-note" data-replay="intro">
          {content.note}
        </p>
      </PageIntro>

      {/* Sticky category links so visitors can jump between sections on mobile. */}
      <nav className="category-nav" aria-label="Menu categories">
        <div className="container">
          <ul className="category-nav__list" role="list">
            {menuSections.map((section, index) => (
              <li key={section.id}>
                <a className="category-nav__link" href={`#${section.id}`} style={{ "--item": index }}>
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
              <div data-reveal="text">
                <h2 id={`${section.id}-title`} className="menu-section__title">
                  <SplitText text={section.title} />
                </h2>
                <p className="menu-section__description reveal-item" style={{ "--item": 2 }}>
                  {section.description}
                </p>
              </div>
              <ul className="menu-section__items" role="list">
                {section.products.map((product, index) => (
                  <li
                    key={product.id}
                    className="menu-section__item"
                    data-reveal="item"
                    style={{ "--reveal-delay": `${index * 70}ms` }}
                  >
                    <MenuItem product={product} />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      <div className="container page-cta">
        <p className="placeholder-note menu-placeholder" data-reveal="note">
          {content.placeholder}
        </p>
        <div data-reveal="scale">
          <OrderPanel title={<SplitText text={content.cta.title} />} text={content.cta.text} />
        </div>
      </div>
    </div>
  );
}
