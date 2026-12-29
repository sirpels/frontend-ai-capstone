import OrderLink from "./OrderLink";

// Compact, horizontal menu entry: a small photo beside the name, description
// and enquiry link. Uses the same product data as the homepage cards.
// - The media wrapper clips the photo, so its reveal zoom and hover zoom stay
//   inside the rounded frame.
// - reveal-item and --item make the text follow the photo when the entry is
//   revealed on scroll (styles/motion.css). Without motion they do nothing.
const IMAGE_SIZES = "(min-width: 48rem) 13rem, 7.5rem";

export default function MenuItem({ product }) {
  const { name, description, image } = product;

  return (
    <article className="menu-item">
      <div className="menu-item__media">
        <img
          className="menu-item__image"
          src={image.src}
          srcSet={image.srcSet}
          sizes={IMAGE_SIZES}
          width={image.width}
          height={image.height}
          alt={image.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="menu-item__body">
        <h3 className="menu-item__name reveal-item" style={{ "--item": 1 }}>
          {name}
        </h3>
        <p className="menu-item__description reveal-item" style={{ "--item": 2 }}>
          {description}
        </p>
        <OrderLink variant="text" className="reveal-item" style={{ "--item": 3 }}>
          Enquire
          {/* Gives screen readers context, since every item has this link. */}
          <span className="visually-hidden"> about {name}</span>
        </OrderLink>
      </div>
    </article>
  );
}
