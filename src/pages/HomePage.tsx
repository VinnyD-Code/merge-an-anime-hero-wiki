import { Link } from "react-router-dom";
import { CodesBox } from "../components/CodesBox";
import { OddsMix } from "../components/OddsMix";
import { PageIcon } from "../components/PageIcon";
import { Resources } from "../components/Resources";
import { Sprite } from "../components/Sprite";
import { asset, pages, rarityStyle, wiki } from "../lib/wiki";

export function HomePage() {
  return (
    <>
      <section className="home-hero" style={{ backgroundImage: `url(${asset("area-1.png")})` }}>
        <h1>Merge an Anime Hero Wiki</h1>
        <p>Heroes, summon odds, stages and codes.</p>
        <div className="ctas">
          <Link className="btn gold" to="/heroes">Browse Heroes</Link>
          <Link className="btn" to="/codes">Active Codes</Link>
        </div>
      </section>

      <h2>Active codes</h2>
      <CodesBox />

      <h2>Awakened heroes</h2>
      <div className="showcase">
        {["aura", "veil", "orange", "moon", "robot", "telepath"].map((id) => {
          const hero = wiki.heroes.find((h) => h.id === id)!;
          return (
            <Link key={id} to={`/heroes/${id}`} className="show-card" style={rarityStyle(hero.rarity)}>
              <Sprite id={id} form="final" />
              <strong>{hero.name}</strong>
              <small>{hero.rarity}</small>
            </Link>
          );
        })}
      </div>
      <p>
        <Link to="/heroes">See all {wiki.heroes.length} heroes →</Link>
      </p>

      <h2>Explore</h2>
      <div className="guide-grid">
        {pages.map((p) => (
          <Link key={p.to} to={p.to} className="card guide-card">
            <PageIcon page={p} size={64} />
            <span>
              <strong>{p.title}</strong>
              <small>{p.text}</small>
            </span>
          </Link>
        ))}
      </div>

      <h2>What you collect</h2>
      <Resources />

      <h2>Summon odds by altar level</h2>
      <OddsMix />
      <p>
        <Link to="/summon">Full odds and guarantees →</Link>
      </p>
    </>
  );
}
