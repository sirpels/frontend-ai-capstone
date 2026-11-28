import { index, route } from "@react-router/dev/routes";

export default [
  index("./home.jsx"),
  route("about", "./about.jsx"),
  route("menu", "./menu.jsx"),
  route("contact", "./contact.jsx"),
];
