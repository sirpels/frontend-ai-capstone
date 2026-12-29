// Shared page heading block for the About, Menu and Contact pages.
// Optional children (for example a note or banner) render below the intro.
// `replay` names the intro's entrance group for pages that animate it (see
// hooks/useScrollReveal.js); without it, no attribute is rendered.
export default function PageIntro({ eyebrow, title, intro, placeholder, replay, children }) {
  return (
    <section className="page-intro" aria-labelledby="page-title">
      <div className="container">
        <p className="eyebrow" data-replay={replay}>
          {eyebrow}
        </p>
        <h1 id="page-title" className="page-intro__title" data-replay={replay}>
          {title}
        </h1>
        <p className="page-intro__text" data-replay={replay}>
          {intro}
        </p>
        {placeholder && <p className="placeholder-note">{placeholder}</p>}
        {children}
      </div>
    </section>
  );
}
