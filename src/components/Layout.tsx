import { NavLink, Outlet } from "react-router-dom";

const links = [
  { to: "/heroes", label: "Heroes", icon: "⚔" },
  { to: "/summon", label: "Summon", icon: "★" },
  { to: "/stages", label: "Stages", icon: "⚑" },
  { to: "/guide", label: "Guide", icon: "?" },
  { to: "/codes", label: "Codes", icon: "#" },
];

export function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <NavLink to="/" className="brand">
          <strong>Merge an Anime Guardian</strong>
          <span>Fan wiki</span>
        </NavLink>
        <nav className="top-links" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>
      <main id="main" className="wrap">
        <Outlet />
        <p className="footer">A wiki for the Roblox game Merge an Anime Guardian. Numbers can change with game updates.</p>
      </main>
      <nav className="bottom-nav" aria-label="Primary">
        {links.map((link) => (
          <NavLink key={link.to} to={link.to}>
            <b aria-hidden="true">{link.icon}</b>
            {link.label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
