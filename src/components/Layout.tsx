import { Link, NavLink, Outlet } from "react-router-dom";
import { asset, pages, PLAY_URL, UPDATED, wiki } from "../lib/wiki";
import { PageIcon } from "./PageIcon";
import { Search } from "./Search";

export function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="topbar">
        <div className="shell">
          <Link to="/" className="brand">
            <span className="icon" style={{ backgroundImage: `url(${asset("crab-king.png")})` }} />
            <span>
              <strong>Merge an Anime Guardian</strong>
              <small>Wiki</small>
            </span>
          </Link>
          <nav className="top-links" aria-label="Primary">
            {pages.map((p) => (
              <NavLink key={p.to} to={p.to}>
                {p.title}
              </NavLink>
            ))}
          </nav>
          <Search />
          {PLAY_URL && (
            <a className="btn gold play" href={PLAY_URL} target="_blank" rel="noreferrer">
              Play<span className="long"> on Roblox</span>
            </a>
          )}
        </div>
      </header>
      <main id="main" className="shell">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="shell">
          <div>
            <strong>Merge an Anime Guardian Wiki</strong>
            <p>A guide to the Roblox game. Numbers can change with game updates.</p>
            <p>Last updated {UPDATED}</p>
            {PLAY_URL && (
              <a href={PLAY_URL} target="_blank" rel="noreferrer">
                Play on Roblox
              </a>
            )}
          </div>
          <div>
            <b>Pages</b>
            {pages.map((p) => (
              <Link key={p.to} to={p.to}>
                {p.title}
              </Link>
            ))}
          </div>
          <div>
            <b>Heroes by rarity</b>
            {[...wiki.rarities].reverse().map((r) => (
              <Link key={r.name} to={`/heroes?rarity=${r.name}`}>
                {r.name}
              </Link>
            ))}
          </div>
        </div>
      </footer>
      <nav className="bottom-nav" aria-label="Sections">
        {pages.map((p) => (
          <NavLink key={p.to} to={p.to}>
            <PageIcon page={p} size={32} />
            {p.title}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
