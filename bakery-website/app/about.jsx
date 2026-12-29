import { useRef } from "react";
import { Link } from "react-router";
import OrderPanel from "./components/OrderPanel";
import PageIntro from "./components/PageIntro";
import SplitText from "./components/SplitText";
import { pageContent } from "./content/pages";
import usePointerTilt from "./hooks/usePointerTilt";
import useScrollReveal from "./hooks/useScrollReveal";
// about.css pulls in the shared motion.css itself (see the note at its top).
import "./styles/about.css";

const content = pageContent.about;

export function meta() {
  return [{ title: content.metaTitle }, { name: "description", content: content.metaDescription }];
}

// Motion markers used below (see styles/motion.css and styles/about.css):
// - data-reveal: revealed when scrolled into view. The value picks the style:
//   "text" (only its children animate), "rise" (the value cards), "unveil"
//   (the craft photo) and "scale" (the closing panel).
// - reveal-item with --item: children that follow one another in order.
// - data-tilt: pointer depth effect on mouse and trackpad.
// The intro is animated by CSS alone, from the first paint; data-replay
// (the intro text and the banner) replays it when it comes back into view.
export default function About() {
  const { banner, approach, craft, cta } = content;
  const pageRef = useRef(null);
  useScrollReveal(pageRef);
  usePointerTilt(pageRef);

  return (
    <div ref={pageRef} className="about-page">
      <PageIntro
        eyebrow={content.eyebrow}
        title={<SplitText text={content.title} />}
        intro={content.intro}
        replay="intro"
      >
        {/* Art direction: a wide crop on tablets and desktops, 3:2 on phones.
            This is the largest image on the page, so it loads with high priority. */}
        <picture className="about-banner" data-replay="banner">
          <source
            media="(min-width: 48rem)"
            srcSet={banner.wideSrcSet}
            sizes="(min-width: 72rem) 72rem, 92vw"
            width={1200}
            height={500}
          />
          <img
            className="about-banner__image"
            src={banner.src}
            srcSet={banner.srcSet}
            sizes="92vw"
            width={banner.width}
            height={banner.height}
            alt={banner.alt}
            fetchPriority="high"
          />
        </picture>
      </PageIntro>

      <section className="section section--beige" aria-labelledby="approach-title">
        <div className="container">
          <div className="section-heading" data-reveal="text">
            <p className="eyebrow reveal-item" style={{ "--item": 0 }}>
              {approach.eyebrow}
            </p>
            <h2 id="approach-title" className="section-title" style={{ "--item": 1 }}>
              <SplitText text={approach.title} />
            </h2>
          </div>
          <ul className="pillars" role="list">
            {approach.pillars.map((pillar) => (
              <li key={pillar.title} className="pillar" data-reveal="rise">
                <h3 className="pillar__title">{pillar.title}</h3>
                <p>{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="craft-title">
        <div className="container about-split">
          <div data-reveal="text">
            <p className="eyebrow reveal-item" style={{ "--item": 0 }}>
              {craft.eyebrow}
            </p>
            <h2 id="craft-title" className="section-title" style={{ "--item": 1 }}>
              <SplitText text={craft.title} />
            </h2>
            <div className="about-split__body">
              {craft.body.map((paragraph, index) => (
                <p key={paragraph} className="reveal-item" style={{ "--item": index + 3 }}>
                  {paragraph}
                </p>
              ))}
            </div>
            <Link className="text-link about-split__link reveal-item" to="/menu" style={{ "--item": 5 }}>
              Explore the menu
            </Link>
          </div>

          {/* The outer box is revealed on scroll; the frame inside clips the
              photo and takes the pointer tilt. The cover is purely decorative
              and sits outside the frame, so its edges never meet the photo's.
              It is only shown while a reveal is running (see about.css), so
              the photo can never be left covered. */}
          <div className="about-split__media" data-reveal="unveil">
            <div className="about-split__frame" data-tilt>
              <img
                className="about-split__image"
                src={craft.image.src}
                srcSet={craft.image.srcSet}
                sizes="(min-width: 48rem) 28rem, 92vw"
                width={craft.image.width}
                height={craft.image.height}
                alt={craft.image.alt}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="about-split__cover" aria-hidden="true" />
          </div>
        </div>
      </section>

      <div className="container page-cta" data-reveal="scale">
        <OrderPanel
          title={<SplitText text={cta.title} />}
          text={cta.text}
          action={
            <Link className="button button--gold" to="/menu">
              View the menu
            </Link>
          }
        />
      </div>
    </div>
  );
}
