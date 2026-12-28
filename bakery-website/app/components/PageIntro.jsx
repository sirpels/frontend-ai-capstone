// Shared page heading block for the About, Menu and Contact pages.
// Optional children (for example a note or banner) render below the intro.
export default function PageIntro({ eyebrow, title, intro, placeholder, children }) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1 id="page-title" className="page-intro__title">
          {title}
        </h1>
        <p className="page-intro__text">{intro}</p>
        {placeholder && <p className="placeholder-note">{placeholder}</p>}
        {children}
      </div>
    </section>
  );
}
