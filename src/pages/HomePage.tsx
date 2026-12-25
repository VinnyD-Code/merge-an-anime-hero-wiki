import { Link } from "react-router-dom";
import { SearchBox } from "../components/SearchBox";
import { wiki } from "../lib/wiki";

const jumps = [
  { to: "/heroes", title: "Heroes", text: `${wiki.heroCount} anime guardians` },
  { to: "/summon", title: "Summon Altar", text: "LV1–LV5 odds and costs" },
  { to: "/gear", title: "Gear", text: "Ore, drops, and what the config lists" },
  { to: "/stages", title: "World 1 Stages", text: `${wiki.stageCount} stages and bosses` },
  { to: "/guides", title: "Awakening Guide", text: "Stars, forms, and Awakened skills" },
  { to: "/codes", title: "Active Codes", text: "Redeem codes when they go live" },
];

export function HomePage() {
  return (
    <>
      <section className="hero-banner">
        <div className="kicker">ROBLOX PIXEL ANIME AUTO-BATTLER</div>
        <h1>Merge an Anime Guardian</h1>
        <p className="lead">
          Summon heroes, merge copies into stars, and Awaken a team of {wiki.teamSize}. Every number on this wiki is read from the live game config.
        </p>
        <SearchBox />
      </section>

      <section className="section">
        <h2>Jump in</h2>
        <div className="grid jump">
          {jumps.map((jump) => (
            <Link key={jump.to} to={jump.to} className="card">
              <strong>{jump.title}</strong>
              <span>{jump.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>How to play</h2>
        <div className="grid steps">
          <article className="card">
            <strong>1. Summon</strong>
            <span className="muted">{wiki.tips.roll}</span>
          </article>
          <article className="card">
            <strong>2. Merge stars</strong>
            <span className="muted">{wiki.tips.merge} {wiki.tips.job}</span>
          </article>
          <article className="card">
            <strong>3. Awaken</strong>
            <span className="muted">
              After the final form, more copies light purple stars. The last purple star Awakens the hero and unlocks a new skill.
            </span>
          </article>
        </div>
      </section>
    </>
  );
}
