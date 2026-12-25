import { Link } from "react-router-dom";
import { CodesBox } from "../components/CodesBox";
import { HeroCard } from "../components/HeroCard";
import { PageIcon } from "../components/PageIcon";
import { Sprite } from "../components/Sprite";
import { asset, heroesByRarity, pages, rarityStyle, raritiesTopDown, wiki } from "../lib/wiki";

const chapters = new Set(wiki.stages.map((s) => s.chapter)).size;
const tiles = [
  { n: wiki.heroes.length, label: "heroes", to: "/heroes" },
  { n: wiki.rarities.length, label: "rarities", to: "/heroes" },
  { n: wiki.altar.length, label: "altar levels", to: "/summon" },
  { n: wiki.stages.length, label: "World 1 stages", to: "/stages" },
  { n: wiki.teamSize, label: "heroes per team", to: "/guide" },
];

export function HomePage() {
  return (
    <>
      <section className="home-hero" style={{ backgroundImage: `url(${asset("pier.png")})` }}>
        <div className="home-copy">
          <h1>Merge an Anime Guardian Wiki</h1>
          <p>Summon heroes, merge copies and hold the gate. Every hero, form, odds table and stage in one place.</p>
          <p className="ctas">
            <Link className="btn gold" to="/heroes">Browse heroes</Link>
            <Link className="btn" to="/summon">Summon odds</Link>
            <Link className="btn" to="/codes">Codes</Link>
          </p>
        </div>
        <div className="showcase">
          {["aura", "veil", "bald"].map((id) => {
            const hero = wiki.heroes.find((h) => h.id === id)!;
            return (
              <Link key={id} to={`/heroes/${id}`} className="show-card" style={rarityStyle(hero.rarity)}>
                <Sprite id={id} form="base" />
                <strong>{hero.name}</strong>
                <small>{hero.rarity}</small>
              </Link>
            );
          })}
        </div>
      </section>

      <h2>Codes</h2>
      <CodesBox />

      <div className="tiles">
        {tiles.map((t) => (
          <Link key={t.label} to={t.to} className="card tile">
            <b>{t.n}</b>
            {t.label}
          </Link>
        ))}
      </div>

      <h2>Guides</h2>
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

      <div className="split">
        <section>
          <h2>Legendary heroes</h2>
          <div className="hero-grid">
            {heroesByRarity
              .filter((h) => h.rarity === "Legendary")
              .map((h) => (
                <HeroCard key={h.id} hero={h} />
              ))}
          </div>
          <p>
            <Link to="/heroes">See all {wiki.heroes.length} heroes →</Link>
          </p>
        </section>
        <section>
          <h2>At a glance</h2>
          <table>
            <thead>
              <tr>
                <th>Rarity</th>
                <th className="num">Heroes</th>
                <th className="num">LV1 odds</th>
                <th className="num">LV5 odds</th>
              </tr>
            </thead>
            <tbody>
              {raritiesTopDown.map((r) => (
                <tr key={r.name} style={rarityStyle(r.name)}>
                  <th>
                    <Link className="rarity" to={`/heroes?rarity=${r.name}`}>{r.name}</Link>
                  </th>
                  <td className="num">{wiki.heroes.filter((h) => h.rarity === r.name).length}</td>
                  <td className="num">{(wiki.altar[0].odds as Record<string, number>)[r.name]}%</td>
                  <td className="num">{(wiki.altar[4].odds as Record<string, number>)[r.name]}%</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">
            World 1 has {chapters} chapters. An Epic or better is guaranteed within {wiki.pity.epic} Stars.
          </p>
        </section>
      </div>
    </>
  );
}
