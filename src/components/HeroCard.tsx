import { Link } from "react-router-dom";
import { rarityStyle, type Hero } from "../lib/wiki";
import { Sprite } from "./Sprite";

export function HeroCard({ hero }: { hero: Hero }) {
  return (
    <Link to={`/heroes/${hero.id}`} className="card hero-card" style={rarityStyle(hero.rarity)}>
      <Sprite id={hero.id} />
      <strong>{hero.name}</strong>
      <span className="chip">{hero.rarity}</span>
      <small>{hero.role}</small>
    </Link>
  );
}
