import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { heroesByRarity, pages, wiki } from "../lib/wiki";

const entries = [
  ...heroesByRarity.map((h) => ({
    to: `/heroes/${h.id}`,
    title: h.name,
    detail: `${h.rarity} ${h.role}`,
    words: [h.name, h.rarity, h.role, h.skill.name, h.skill.desc, ...h.forms.map((f) => `${f.title} ${f.ability?.desc ?? ""}`)].join(" "),
  })),
  ...wiki.stages.map((s) => ({
    to: `/stages#stage-${s.id}`,
    title: `Stage 1-${s.id}`,
    detail: s.boss ? `Boss: ${s.holderName.toLowerCase()}` : s.elite ? "Elite stage" : "World 1",
    words: `stage 1-${s.id} ${s.boss ? "boss" : ""} ${s.holderName} ${s.elite ? "elite" : ""} ${s.variety?.tag ?? ""}`,
  })),
  ...pages.map((p) => ({ to: p.to, title: p.title, detail: "Page", words: `${p.title} ${p.text} altar odds pity awakened redeem` })),
];

export function Search() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const q = query.trim().toLowerCase();
  const hits = q
    ? entries
        .filter((e) => e.words.toLowerCase().includes(q))
        .sort((a, b) => Number(b.title.toLowerCase().includes(q)) - Number(a.title.toLowerCase().includes(q)))
        .slice(0, 8)
    : [];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && !(e.target instanceof HTMLInputElement)) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (to: string) => {
    setQuery("");
    input.current?.blur();
    navigate(to);
  };

  return (
    <div className="search">
      <input
        ref={input}
        type="search"
        placeholder="Search heroes, skills, stages"
        aria-label="Search the wiki"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setActive(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") setActive(Math.min(active + 1, hits.length - 1));
          else if (e.key === "ArrowUp") setActive(Math.max(active - 1, 0));
          else if (e.key === "Enter" && hits[active]) go(hits[active].to);
          else if (e.key === "Escape") setQuery("");
          else return;
          e.preventDefault();
        }}
      />
      {q && (
        <ul className="results">
          {hits.map((hit, i) => (
            <li key={hit.to}>
              <button type="button" className={i === active ? "active" : ""} onClick={() => go(hit.to)}>
                <strong>{hit.title}</strong>
                <span>{hit.detail}</span>
              </button>
            </li>
          ))}
          {hits.length === 0 && <li className="none">No matches</li>}
        </ul>
      )}
    </div>
  );
}
