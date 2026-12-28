import OrderLink from "./OrderLink";

// Compact, horizontal menu entry: a small photo beside the name, description
// and enquiry link. Uses the same product data as the homepage cards.
const IMAGE_SIZES = "(min-width: 48rem) 13rem, 7.5rem";

export default function MenuItem({ product }) {
  const { name, description, image } = product;

  return (
    <article className="menu-item">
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
      <div className="menu-item__body">
        <h3 className="menu-item__name">{name}</h3>
        <p className="menu-item__description">{description}</p>
        <OrderLink variant="text">
          Enquire
          {/* Gives screen readers context, since every item has this link. */}
          <span className="visually-hidden"> about {name}</span>
        </OrderLink>
      </div>
    </article>
  );
}
