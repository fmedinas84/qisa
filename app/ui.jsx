import Image from "next/image";
import logo from "../public/qisa-logo.png";
import { content } from "./content";

const paths = {
  arrow: "M4 12h15m-6-6 6 6-6 6",
  chart: "M4 4v16h16M8 16v-4m4 4V9m4 7V6",
  heart: "M20.8 8.5c0 4.5-8.8 9.7-8.8 9.7S3.2 13 3.2 8.5a4.5 4.5 0 0 1 8.8-1.3 4.5 4.5 0 0 1 8.8 1.3Z",
  lock: "M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3",
  path: "M4 19h5v-5h5V9h6M16 5l4 4-4 4",
  people: "M15 10a3 3 0 1 0-6 0 3 3 0 0 0 6 0ZM5 20v-1a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v1M18 6a3 3 0 0 1 0 6M6 6a3 3 0 0 0 0 6",
  search: "M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 5 5 5",
};

export function Icon({ name }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>;
}

export function Brand({ href }) {
  return <a className="brand" href={href} aria-label="Qisa, inicio"><Image src={logo} alt="" unoptimized /></a>;
}

export function Action({ action = "information", placement, secondary = false, href }) {
  const attributes = {
    id: `cta-${placement}-${action}`,
    className: secondary ? "action action-secondary" : "action",
    "data-cta": action,
    "data-cta-placement": placement,
  };
  const label = <>{content.actions[action]}<Icon name="arrow" /></>;
  return href ? <a {...attributes} href={href}>{label}</a> : <button {...attributes} type="button" disabled>{label}</button>;
}

export function Feature({ item }) {
  return <><span className="feature-icon"><Icon name={item.icon} /></span><h3>{item.title}</h3><p>{item.text}</p></>;
}
