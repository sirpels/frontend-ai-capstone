import { Link } from "react-router";
import OrderPanel from "./components/OrderPanel";
import PageIntro from "./components/PageIntro";
import { pageContent } from "./content/pages";
import "./styles/about.css";

const content = pageContent.about;

export function meta() {
  return [{ title: content.metaTitle }, { name: "description", content: content.metaDescription }];
}

export default function About() {
  const { banner, approach, craft, cta } = content;

  return (
    <>
      <PageIntro eyebrow={content.eyebrow} title={content.title} intro={content.intro}>
        {/* Art direction: a wide crop on tablets and desktops, 3:2 on phones.
            This is the largest image on the page, so it loads with high priority. */}
        <picture className="about-banner">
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
          <div className="section-heading">
            <p className="eyebrow">{approach.eyebrow}</p>
            <h2 id="approach-title" className="section-title">
              {approach.title}
            </h2>
          </div>
          <ul className="pillars" role="list">
            {approach.pillars.map((pillar) => (
              <li key={pillar.title} className="pillar">
                <h3 className="pillar__title">{pillar.title}</h3>
                <p>{pillar.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="craft-title">
        <div className="container about-split">
          <div>
            <p className="eyebrow">{craft.eyebrow}</p>
            <h2 id="craft-title" className="section-title">
              {craft.title}
            </h2>
            <div className="about-split__body">
              {craft.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <Link className="text-link about-split__link" to="/menu">
              Explore the menu
            </Link>
          </div>
          <div className="about-split__media">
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
        </div>
      </section>

      <div className="container page-cta">
        <OrderPanel
          title={cta.title}
          text={cta.text}
          action={
            <Link className="button button--gold" to="/menu">
              View the menu
            </Link>
          }
        />
      </div>
    </>
  );
}
