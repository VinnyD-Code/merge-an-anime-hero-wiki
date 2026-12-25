import { NavLink, Outlet } from "react-router-dom";
import { wiki } from "../lib/wiki";

const links = [
  { to: "/", label: "Home" },
  { to: "/heroes", label: "Heroes" },
  { to: "/summon", label: "Summon" },
  { to: "/stages", label: "Stages" },
  { to: "/guides", label: "Guides" },
  { to: "/gear", label: "Gear" },
  { to: "/codes", label: "Codes" },
];

export function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <NavLink to="/" className="brand">
          <strong>MERGE AN ANIME GUARDIAN</strong>
          <span>Wiki · {wiki.heroCount} heroes</span>
        </NavLink>
        <nav className="top-links" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" className="wrap">
        <Outlet />
        <p className="footer">
          Numbers come from the live game config. This wiki lists the {wiki.heroCount} anime heroes.
        </p>
      </main>
      <nav className="bottom-nav" aria-label="Mobile">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === "/"} className={({ isActive }) => (isActive ? "active" : "")}>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
