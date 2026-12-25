import { Link } from "react-router-dom";
import { formatNum, rarityColor, type Hero } from "../lib/wiki";

export function RarityBadge({ rarity }: { rarity: string }) {
  return (
    <span className="badge" style={{ background: rarityColor(rarity) }}>
      {rarity}
    </span>
  );
}

export function HeroAvatar({ hero }: { hero: Hero }) {
  const initials = hero.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2);
  return (
    <div className="avatar" style={{ background: hero.color }} aria-hidden="true">
      {initials}
    </div>
  );
}

export function HeroCard({ hero }: { hero: Hero }) {
  return (
    <Link to={`/heroes/${hero.id}`} className="card hero-card" style={{ borderColor: rarityColor(hero.rarity) }}>
      <header>
        <HeroAvatar hero={hero} />
        <div>
          <RarityBadge rarity={hero.rarity} />
          <h3>{hero.name}</h3>
          <div className="muted">{hero.roleLine}</div>
        </div>
      </header>
      <div className="stats-row">
        <span className="pill">HP {formatNum(hero.stats.base.hp)}</span>
        <span className="pill">ATK {formatNum(hero.stats.base.damage)}</span>
      </div>
      <p className="muted" style={{ margin: "8px 0 0" }}>
        Awakened: {hero.awakenedSkill.name}
      </p>
    </Link>
  );
}
