import { Link } from "react-router";

// Image sizes match the featured grid: 1 column on phones, 2 on tablets,
// 4 on desktops (container max 72rem).
const IMAGE_SIZES = "(min-width: 64rem) 17rem, (min-width: 36rem) 45vw, 92vw";

// Featured product card (homepage).
// - The media wrapper clips the image, so zoom and drift stay in the frame.
// - data-tilt opts the card into the pointer depth effect (usePointerTilt).
// - reveal-item and --item stagger the text when the card is revealed on
//   scroll (styles/motion.css). Without motion these have no effect.
export default function ProductCard({ product }) {
  const { name, category, description, image } = product;

  return (
    <article className="product-card" data-tilt>
      <div className="product-card__media">
        {/* AVIF where supported (smaller), WebP otherwise. */}
        <picture>
          <source type="image/avif" srcSet={image.avifSrcSet} sizes={IMAGE_SIZES} />
          <img
            className="product-card__image"
            src={image.src}
            srcSet={image.srcSet}
            sizes={IMAGE_SIZES}
            width={image.width}
            height={image.height}
            alt={image.alt}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <div className="product-card__body">
        <p className="product-card__category reveal-item" style={{ "--item": 1 }}>
          {category}
        </p>
        <h3 className="product-card__title reveal-item" style={{ "--item": 2 }}>
          {name}
        </h3>
        <p className="product-card__description reveal-item" style={{ "--item": 3 }}>
          {description}
        </p>
        <Link className="text-link reveal-item" to="/menu" style={{ "--item": 4 }}>
          View menu
          {/* Gives screen readers context, since every card has this link. */}
          <span className="visually-hidden"> for {name}</span>
        </Link>
      </div>
    </article>
  );
}
