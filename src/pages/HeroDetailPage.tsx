import { Link, useParams } from "react-router-dom";
import { HeroAvatar, RarityBadge } from "../components/HeroBits";
import { formatNum, heroById, wiki } from "../lib/wiki";

export function HeroDetailPage() {
  const { id } = useParams();
  const hero = id ? heroById(id) : undefined;
  if (!hero) {
    return (
      <section className="panel" style={{ padding: 16 }}>
        <h1>Hero not found</h1>
        <p>
          <Link to="/heroes">Back to heroes</Link>
        </p>
      </section>
    );
  }

  const forms = [
    { label: "New hero", stars: "1 star", stats: hero.stats.base, copies: 1 },
    { label: "Star boost", stars: "2 stars", stats: hero.stats.star2, copies: hero.copies.star2 },
    { label: hero.line[0].title, stars: "3 stars", stats: hero.stats.firstJob, copies: hero.copies.firstJob },
    { label: "Star boost", stars: "4 stars", stats: hero.stats.star4, copies: hero.copies.star4 },
    { label: hero.line[1].title, stars: "5 stars", stats: hero.stats.finalForm, copies: hero.copies.finalJob },
    { label: hero.line[1].awakenedTitle, stars: "Awakened", stats: hero.stats.awakened, copies: hero.copies.awakened },
  ];

  return (
    <>
      <p>
        <Link to="/heroes">← All heroes</Link>
      </p>
      <section className="panel" style={{ padding: 16 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <HeroAvatar hero={hero} />
          <div>
            <RarityBadge rarity={hero.rarity} />
            <h1>{hero.name}</h1>
            <p className="lead" style={{ margin: 0 }}>
              {hero.roleLine}
            </p>
          </div>
        </div>
        <div className="stats-row">
          <span className="pill">Base HP {formatNum(hero.stats.base.hp)}</span>
          <span className="pill">Base ATK {formatNum(hero.stats.base.damage)}</span>
          <span className="pill">Speed {wiki.guardianBase.speed}</span>
          <span className="pill">Range {wiki.guardianBase.range}</span>
          <span className="pill">Attack every {wiki.guardianBase.attackInterval}s</span>
        </div>
      </section>

      <section className="section">
        <h2>Forms and copies</h2>
        <p className="lead">
          Stats below are coin level 1. A new {hero.rarity} needs {hero.copies.firstJob} copies for the first job, {hero.copies.finalJob} for the final job, and {hero.copies.awakened} to Awaken.
        </p>
        <div className="form-list">
          {forms.map((form) => (
            <article className="card form-row" key={form.stars + form.label}>
              <div>
                <strong>{form.label}</strong>
                <div className="muted">{form.stars}</div>
              </div>
              <div className="stats-row">
                <span className="pill">{form.copies} copies</span>
                <span className="pill">HP {formatNum(form.stats.hp)}</span>
                <span className="pill">ATK {formatNum(form.stats.damage)}</span>
              </div>
            </article>
          ))}
        </div>
        <p className="muted">
          Purple stars after the final job light at copies {hero.purpleCopies.join(", ")}. The fifth purple star is the Awaken.
          Awakened HP and ATK apply the config Awakened multiplier ({wiki.awakened.hpMul.toFixed(4)}) to the final-form stats.
        </p>
      </section>

      <section className="section grid two">
        <article className="card">
          <h2>3-star skill</h2>
          <p>{hero.line[0].ability?.desc}</p>
          <p className="muted">Half strength until the final form.</p>
        </article>
        <article className="card">
          <h2>5-star skill</h2>
          <p>{hero.line[1].ability?.desc}</p>
        </article>
      </section>

      <section className="skill">
        <div className="kicker">AWAKENED SKILL</div>
        <h3>{hero.awakenedSkill.name}</h3>
        {hero.awakenedSkill.bench && <div className="always">ALWAYS ON</div>}
        <p>{hero.awakenedSkill.desc}</p>
        <p className="muted">
          {hero.awakenedSkill.bench
            ? "This skill still works when the hero is not on your team."
            : "This skill works while the hero is on your team."}
        </p>
      </section>
    </>
  );
}
