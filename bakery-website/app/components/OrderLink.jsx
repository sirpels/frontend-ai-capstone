import { Link } from "react-router";

// Every ordering link on the site uses this component, so switching orders
// to WhatsApp later is a change in one place. Until a WhatsApp number is
// configured, orders go through the Contact page.
//
// variant: "primary" | "secondary" | "gold" (buttons) or "text" (inline link)
export default function OrderLink({ variant = "primary", children = "Place an order" }) {
  const className = variant === "text" ? "text-link" : `button button--${variant}`;

  return (
    <Link className={className} to="/contact">
      {children}
    </Link>
  );
}
