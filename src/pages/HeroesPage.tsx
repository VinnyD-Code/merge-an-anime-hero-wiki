import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { HeroCard } from "../components/HeroCard";
import { Page } from "../components/Page";
import { Sprite } from "../components/Sprite";
import { formatNum, heroesByRarity, raritiesTopDown, rarityOf, rarityStyle, wiki, type Hero } from "../lib/wiki";

type Key = "rarity" | "name" | "role" | "hp" | "atk" | "copies";
const rank = (h: Hero) => heroesByRarity.indexOf(h);
const sorts: Record<Key, (a: Hero, b: Hero) => number> = {
  rarity: (a, b) => rank(a) - rank(b),
  name: (a, b) => a.name.localeCompare(b.name),
  role: (a, b) => a.role.localeCompare(b.role) || rank(a) - rank(b),
  hp: (a, b) => b.forms[3].hp - a.forms[3].hp,
  atk: (a, b) => b.forms[3].atk - a.forms[3].atk,
  copies: (a, b) => a.forms[3].copies - b.forms[3].copies || rank(a) - rank(b),
};
const roles = [...new Set(wiki.heroes.map((h) => h.role))].sort();

function Head({ id, label, num, sort, reverse, onSort }: { id: Key; label: string; num?: boolean; sort: Key; reverse: boolean; onSort: (id: Key) => void }) {
  return (
    <th className={num ? "num" : ""} aria-sort={sort === id ? (reverse ? "descending" : "ascending") : undefined}>
      <button type="button" onClick={() => onSort(id)}>
        {label}
        {sort === id ? (reverse ? " ▲" : " ▼") : ""}
      </button>
    </th>
  );
}

export function HeroesPage() {
  const [params, setParams] = useSearchParams();
  const rarity = params.get("rarity") ?? "All";
  const role = params.get("role") ?? "All";
  const view = params.get("view") === "table" ? "table" : "cards";
  const sort = (params.get("sort") ?? "rarity") as Key;
  const [reverse, setReverse] = useState(false);
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "All" || (key === "view" && value === "cards")) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const shown = heroesByRarity
    .filter((h) => (rarity === "All" || h.rarity === rarity) && (role === "All" || h.role === role))
    .sort(sorts[sort] ?? sorts.rarity);
  if (reverse) shown.reverse();

  const onSort = (id: Key) => {
    setReverse(sort === id ? !reverse : false);
    set("sort", id);
  };
  const head = { sort, reverse, onSort };
  // Cards are grouped under rarity headings while they are in rarity order.
  const groups: { name: string | null; list: Hero[] }[] =
    sort === "rarity"
      ? [...new Set(shown.map((h) => h.rarity))].map((name) => ({ name, list: shown.filter((h) => h.rarity === name) }))
      : [{ name: null, list: shown }];

  return (
    <Page title="Heroes" intro={`All ${wiki.heroes.length} heroes. HP and ATK shown here are the Awakened form's.`}>
      <div className="toolbar">
        <div className="filters" role="group" aria-label="Rarity">
          {["All", ...raritiesTopDown.map((r) => r.name)].map((name) => (
            <button key={name} type="button" className="filter" style={rarityStyle(name)} aria-pressed={rarity === name} onClick={() => set("rarity", name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="filters">
          <label>
            Role
            <select value={role} onChange={(e) => set("role", e.target.value)}>
              {["All", ...roles].map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label>
            Sort
            <select
              value={sort}
              onChange={(e) => {
                setReverse(false);
                set("sort", e.target.value);
              }}
            >
              <option value="rarity">Rarity</option>
              <option value="name">Name</option>
              <option value="hp">Most HP</option>
              <option value="atk">Most ATK</option>
              <option value="role">Role</option>
              <option value="copies">Fewest copies</option>
            </select>
          </label>
          {(["cards", "table"] as const).map((v) => (
            <button key={v} type="button" className="filter" aria-pressed={view === v} onClick={() => set("view", v)}>
              {v === "cards" ? "Cards" : "Table"}
            </button>
          ))}
        </div>
      </div>

      {view === "cards" ? (
        groups.map((g) => (
          <section key={g.name ?? "all"}>
            {g.name && (
              <h2 className="rarity-head" style={rarityStyle(g.name)}>
                {g.name} <span>{g.list.length}</span>
              </h2>
            )}
            <div className="hero-grid">
              {g.list.map((h) => (
                <HeroCard key={h.id} hero={h} />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="scroll">
          <table className="hero-table">
            <thead>
              <tr>
                <Head {...head} id="name" label="Hero" />
                <Head {...head} id="rarity" label="Rarity" />
                <Head {...head} id="role" label="Role" />
                <Head {...head} id="hp" label="HP" num />
                <Head {...head} id="atk" label="ATK" num />
                <Head {...head} id="copies" label="Copies" num />
                <th>Awakened skill</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((h) => (
                <tr key={h.id} style={rarityStyle(h.rarity)}>
                  <th>
                    <Link to={`/heroes/${h.id}`} className="row-hero">
                      <Sprite id={h.id} size={48} />
                      {h.name}
                    </Link>
                  </th>
                  <td className="rarity">{rarityOf(h.rarity).name}</td>
                  <td>{h.role}</td>
                  <td className="num">{formatNum(h.forms[3].hp)}</td>
                  <td className="num">{formatNum(h.forms[3].atk)}</td>
                  <td className="num">{h.forms[3].copies}</td>
                  <td className="skill">
                    <b>{h.skill.name}</b> {h.skill.desc}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {shown.length === 0 && <p>No hero matches those filters.</p>}
    </Page>
  );
}
