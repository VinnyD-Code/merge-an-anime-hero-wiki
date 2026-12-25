import { Link } from "react-router-dom";
import { CodesBox } from "../components/CodesBox";
import { HeroCard } from "../components/HeroCard";
import { Sprite } from "../components/Sprite";
import { asset, wiki } from "../lib/wiki";

const menu = [
  { to: "/heroes", title: "Heroes", text: `${wiki.heroes.length} heroes, every form`, img: null, hero: "straw" },
  { to: "/summon", title: "Summon Altar", text: "Odds for LV1 to LV5", img: "altar5.png", hero: null },
  { to: "/stages", title: "World 1", text: `${wiki.stages.length} stages and bosses`, img: "crab-king.png", hero: null },
  { to: "/guide", title: "How to play", text: "Merging, stars, Awakened", img: null, hero: "telepath" },
];

export function HomePage() {
  return (
    <>
      <section className="banner" style={{ backgroundImage: `url(${asset("pier.png")})` }}>
        <h1>Merge an Anime Guardian Wiki</h1>
        <p>Summon heroes, merge copies, hold the line.</p>
        <div className="banner-team" aria-hidden="true">
          {["straw", "aura", "bald", "veil", "moon"].map((id) => (
            <Sprite key={id} id={id} />
          ))}
        </div>
      </section>
      <nav className="menu-grid" aria-label="Sections">
        {menu.map((m) => (
          <Link key={m.to} to={m.to} className="card menu-card">
            {m.hero ? <Sprite id={m.hero} scale={1} /> : <img src={asset(m.img!)} alt="" />}
            <strong>{m.title}</strong>
            <small>{m.text}</small>
          </Link>
        ))}
      </nav>
      <CodesBox />
      <h2>Legendary heroes</h2>
      <div className="hero-grid">
        {wiki.heroes
          .filter((h) => h.rarity === "Legendary")
          .map((h) => (
            <HeroCard key={h.id} hero={h} />
          ))}
      </div>
    </>
  );
}
