import { useMemo, useState } from "react";
import { HeroCard } from "../components/HeroBits";
import { RARITY_ORDER, wiki } from "../lib/wiki";

const filters = ["All", ...RARITY_ORDER];

export function HeroesPage() {
  const [rarity, setRarity] = useState("All");
  const [query, setQuery] = useState("");

  const heroes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return wiki.heroes
      .filter((hero) => (rarity === "All" ? true : hero.rarity === rarity))
      .filter((hero) => {
        if (!q) return true;
        const hay = `${hero.name} ${hero.awakenedSkill.name} ${hero.awakenedSkill.desc} ${hero.line.map((j) => j.title).join(" ")}`.toLowerCase();
        return hay.includes(q);
      })
      .slice()
      .sort((a, b) => RARITY_ORDER.indexOf(a.rarity as (typeof RARITY_ORDER)[number]) - RARITY_ORDER.indexOf(b.rarity as (typeof RARITY_ORDER)[number]));
  }, [rarity, query]);

  return (
    <>
      <h1>Heroes</h1>
      <p className="lead">{wiki.heroCount} anime heroes. Filter by rarity, or search a name or skill.</p>
      <div className="toolbar" role="tablist" aria-label="Rarity">
        {filters.map((name) => (
          <button
            key={name}
            className={`chip${rarity === name ? " active" : ""}`}
            data-rarity={name}
            onClick={() => setRarity(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <form className="search" onSubmit={(e) => e.preventDefault()}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name or skill" aria-label="Search heroes" />
      </form>
      <p className="muted">{heroes.length} shown</p>
      <div className="grid hero-grid">
        {heroes.map((hero) => (
          <HeroCard key={hero.id} hero={hero} />
        ))}
      </div>
    </>
  );
}
