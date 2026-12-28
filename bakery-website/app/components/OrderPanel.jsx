import OrderLink from "./OrderLink";

// Dark call-to-action panel used at the end of pages.
// headingLevel keeps the outline correct: h3 inside a titled section, h2 when
// the panel stands on its own. `action` replaces the default order button.
export default function OrderPanel({ title, text, headingLevel = 2, action }) {
  const Heading = `h${headingLevel}`;

  return (
    <div className="order-panel">
      <div>
        <Heading className="order-panel__title">{title}</Heading>
        <p className="order-panel__text">{text}</p>
      </div>
      {action ?? <OrderLink variant="gold" />}
    </div>
  );
}
