import { Link } from "react-router";

// Every ordering link on the site uses this component, so changing where
// orders go is a change in one place. For now, orders go through the
// Contact page.
//
// variant: "primary" | "secondary" | "gold" (buttons) or "text" (inline link)
// className and style are added to the link (for example to reveal it in
// sequence; see styles/motion.css).
export default function OrderLink({ variant = "primary", children = "Place an order", className, style }) {
  const base = variant === "text" ? "text-link" : `button button--${variant}`;

  return (
    <Link className={className ? `${base} ${className}` : base} style={style} to="/contact">
      {children}
    </Link>
  );
}
