import { Link } from "react-router-dom";
import { formatNum, rarityStyle, supportOf, type Hero } from "../lib/wiki";
import { Sprite } from "./Sprite";

export function HeroCard({ hero }: { hero: Hero }) {
  const top = hero.forms[3];
  const support = supportOf(hero);
  return (
    <Link to={`/heroes/${hero.id}`} className="card hero-card" style={rarityStyle(hero.rarity)}>
      <Sprite id={hero.id} />
      <strong>{hero.name}</strong>
      <span className="tags">
        <small>{hero.role}</small>
        {support && <small className="support">{support}</small>}
      </span>
      <small className="stats">
        HP {formatNum(top.hp)} · ATK {formatNum(top.atk)}
      </small>
    </Link>
  );
}
