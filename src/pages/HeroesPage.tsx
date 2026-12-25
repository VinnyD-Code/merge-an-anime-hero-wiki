import { useState } from "react";
import { HeroCard } from "../components/HeroCard";
import { raritiesTopDown, rarityStyle, wiki } from "../lib/wiki";

export function HeroesPage() {
  const [rarity, setRarity] = useState("All");
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = wiki.heroes.filter((h) =>
    [h.name, h.role, h.rarity, h.skill.name, ...h.forms.map((f) => `${f.title} ${f.ability?.desc ?? ""}`)]
      .join(" ")
      .toLowerCase()
      .includes(q),
  );
  const groups = raritiesTopDown
    .filter((r) => rarity === "All" || r.name === rarity)
    .map((r) => ({ ...r, heroes: shown.filter((h) => h.rarity === r.name) }))
    .filter((g) => g.heroes.length > 0);
  return (
    <>
      <h1>Heroes</h1>
      <input
        className="search"
        type="search"
        placeholder="Search name or skill"
        aria-label="Search heroes"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div className="filters" role="group" aria-label="Rarity">
        {["All", ...raritiesTopDown.map((r) => r.name)].map((name) => (
          <button
            key={name}
            type="button"
            className="filter"
            style={rarityStyle(name)}
            aria-pressed={rarity === name}
            onClick={() => setRarity(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {groups.map((g) => (
        <section key={g.name} style={rarityStyle(g.name)}>
          <h2 className="rarity-head">
            {g.name} <small>{g.heroes.length}</small>
          </h2>
          <div className="hero-grid">
            {g.heroes.map((h) => (
              <HeroCard key={h.id} hero={h} />
            ))}
          </div>
        </section>
      ))}
      {groups.length === 0 && <p>No hero matches that.</p>}
    </>
  );
}
