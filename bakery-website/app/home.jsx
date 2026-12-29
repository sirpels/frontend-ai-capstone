import { useRef } from "react";
import { Link } from "react-router";
import OrderLink from "./components/OrderLink";
import OrderPanel from "./components/OrderPanel";
import ProductCard from "./components/ProductCard";
import SplitText from "./components/SplitText";
import { homeContent } from "./content/home";
import { featuredProducts } from "./content/products";
import useAfterLoad from "./hooks/useAfterLoad";
import usePauseOffscreen from "./hooks/usePauseOffscreen";
import usePointerTilt from "./hooks/usePointerTilt";
import useScrollReveal from "./hooks/useScrollReveal";
import "./styles/motion.css";
import "./styles/home.css";

// Rendered widths of the hero and welcome images at each layout, so the
// browser can pick the smallest file that stays sharp. Small phones: the
// full width less the 1.25rem gutters.
const HERO_SIZES =
  "(min-width: 80rem) 34rem, (min-width: 48rem) 43vw, (min-width: 30rem) 30rem, calc(100vw - 2.5rem)";
const WELCOME_SIZES = "(min-width: 56rem) 34rem, 92vw";

export function meta() {
  return [
    { title: "Crumb & Bloom | Artisan bakery" },
    {
      name: "description",
      content:
        "Crumb & Bloom bakes sourdough, pastries and cakes with care. Browse the menu and get in touch to place your order.",
    },
  ];
}

// Motion markers used below (see styles/motion.css and styles/home.css):
// - data-reveal: revealed when scrolled into view. The value picks the style:
//   "text" (only its children animate), "side", "card", "draw", "scale".
// - reveal-item with --item: children that follow one another in order.
// - --reveal-delay: staggers sibling groups, such as the cards.
// - data-tilt: pointer depth effect on mouse and trackpad.
// - data-replay: the hero's CSS entrance (text, photo, buttons) replays when
//   it comes back into view.
export default function Home() {
  const { hero, welcome, featured, ordering } = homeContent;
  const pageRef = useRef(null);
  const heroFrameRef = useRef(null);
  useScrollReveal(pageRef);
  usePointerTilt(pageRef);
  usePauseOffscreen(heroFrameRef);
  const steamReady = useAfterLoad();
  const titleWordCount = hero.title.split(" ").length;

  return (
    <div ref={pageRef}>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__inner">
          <div className="hero__content" data-replay="hero-text">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1 id="hero-title" className="hero__title">
              <span className="hero__line">
                <SplitText text={hero.title} />
              </span>{" "}
              <span className="hero__line hero__title-accent">
                <SplitText text={hero.titleAccent} offset={titleWordCount} />
              </span>
            </h1>
            <p className="hero__intro">{hero.intro}</p>
          </div>

          <div className="hero__media">
            {/* The frame clips the photo and steam to the arch and takes the
                pointer tilt. */}
            <div className="hero__frame" ref={heroFrameRef} data-tilt data-replay="hero-photo">
              {/* The hero image is the largest element on first load, so it
                  is fetched eagerly and with high priority. Browsers that
                  support AVIF take the smaller AVIF file; others use WebP. */}
              <picture>
                <source type="image/avif" srcSet={hero.image.avifSrcSet} sizes={HERO_SIZES} />
                <img
                  className="hero__image"
                  src={hero.image.src}
                  srcSet={hero.image.srcSet}
                  sizes={HERO_SIZES}
                  width={hero.image.width}
                  height={hero.image.height}
                  alt={hero.image.alt}
                  fetchPriority="high"
                />
              </picture>
              {/* Decorative steam: five plumes, each holding two textures
                  that CSS moves and fades. The textures are real elements
                  rather than ::before/::after, because Chrome repaints
                  animated pseudo-elements inside an animated parent on every
                  frame instead of moving them on the compositor. */}
              <div className="hero__steam" aria-hidden="true" data-ready={steamReady || undefined}>
                {Array.from({ length: 5 }, (_, index) => (
                  <span className="hero__plume" key={index}>
                    <span className="hero__wisp hero__wisp--strands" />
                    <span className="hero__wisp hero__wisp--haze" />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* After the photo in the source, so phones show text, photo, then
              buttons. Side by side, the grid places them under the text. */}
          <div className="button-group hero__actions" data-replay="hero-actions">
            <OrderLink />
            <Link className="button button--secondary" to="/menu">
              View the menu
            </Link>
          </div>
        </div>
      </section>

      <section className="section welcome" aria-labelledby="welcome-title">
        <div className="container welcome__inner">
          <div className="welcome__content" data-reveal="text">
            <p className="eyebrow reveal-item" style={{ "--item": 0 }}>
              {welcome.eyebrow}
            </p>
            <h2 id="welcome-title" className="section-title" style={{ "--item": 1 }}>
              <SplitText text={welcome.title} />
            </h2>
            <div className="welcome__body">
              {welcome.body.map((paragraph, index) => (
                <p key={paragraph} className="reveal-item" style={{ "--item": index + 4 }}>
                  {paragraph}
                </p>
              ))}
            </div>
            <Link className="text-link welcome__link reveal-item" to="/about" style={{ "--item": 6 }}>
              Read our story
            </Link>
          </div>

          {/* The outer box is revealed on scroll; the frame inside clips the
              image and takes the pointer tilt, so the two never collide. */}
          <div className="welcome__media" data-reveal="side">
            <div className="welcome__frame" data-tilt>
              <picture>
                <source type="image/avif" srcSet={welcome.image.avifSrcSet} sizes={WELCOME_SIZES} />
                <img
                  className="welcome__image"
                  src={welcome.image.src}
                  srcSet={welcome.image.srcSet}
                  sizes={WELCOME_SIZES}
                  width={welcome.image.width}
                  height={welcome.image.height}
                  alt={welcome.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--beige" aria-labelledby="featured-title">
        <div className="container">
          <div className="featured__header" data-reveal="text">
            <div className="section-heading">
              <p className="eyebrow reveal-item" style={{ "--item": 0 }}>
                {featured.eyebrow}
              </p>
              <h2 id="featured-title" className="section-title" style={{ "--item": 1 }}>
                <SplitText text={featured.title} />
              </h2>
              <p className="section-heading__intro reveal-item" style={{ "--item": 3 }}>
                {featured.intro}
              </p>
            </div>
            <Link className="text-link reveal-item" to="/menu" style={{ "--item": 4 }}>
              View the full menu
            </Link>
          </div>

          <ul className="featured__grid" role="list">
            {featuredProducts.map((product, index) => (
              <li
                key={product.id}
                className="featured__item"
                data-reveal="card"
                style={{ "--reveal-delay": `${index * 90}ms` }}
              >
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="ordering-title">
        <div className="container">
          <div className="section-heading" data-reveal="text">
            <p className="eyebrow reveal-item" style={{ "--item": 0 }}>
              {ordering.eyebrow}
            </p>
            <h2 id="ordering-title" className="section-title" style={{ "--item": 1 }}>
              <SplitText text={ordering.title} />
            </h2>
          </div>

          <ol className="ordering__steps" role="list">
            {ordering.steps.map((step, index) => (
              <li
                key={step.title}
                className="ordering__step"
                data-reveal="draw"
                style={{ "--reveal-delay": `${index * 110}ms` }}
              >
                <h3 className="ordering__step-title">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="ordering__panel" data-reveal="scale">
            <OrderPanel
              title={<SplitText text={ordering.panelTitle} />}
              text={ordering.panelText}
              headingLevel={3}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
