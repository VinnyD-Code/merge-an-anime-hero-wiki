import { useState } from "react";
import { asset, formatNum, raritiesTopDown, rarityStyle, wiki } from "../lib/wiki";

export function SummonPage() {
  const [level, setLevel] = useState(1);
  const altar = wiki.altar[level - 1];
  const odds = altar.odds as Record<string, number>;
  return (
    <>
      <h1>Summon Altar</h1>
      <p>Spend Summon Stars to summon heroes. Coins unlock higher altar levels, which have better odds and cost more Stars per summon.</p>
      <div className="filters altar-tabs" role="group" aria-label="Altar level">
        {wiki.altar.map((a) => (
          <button key={a.level} type="button" className="filter" aria-pressed={level === a.level} onClick={() => setLevel(a.level)}>
            <img src={asset(`altar${a.level}.png`)} alt="" />
            LV{a.level}
          </button>
        ))}
      </div>
      <section className="card altar-card">
        <img className="altar-art" src={asset(`altar${level}.png`)} alt={`Altar level ${level}`} />
        <h2>Altar LV{level}</h2>
        <p>
          {altar.coins === 0 ? "Unlocked from the start" : `Unlock: ${formatNum(altar.coins)} coins`} · ★ {altar.stars} per summon
        </p>
        {raritiesTopDown.map((r) => (
          <div key={r.name} className="bar odds" style={rarityStyle(r.name)}>
            <span>{r.name}</span>
            <i>
              <em style={{ width: `${odds[r.name]}%` }} />
            </i>
            <b>{odds[r.name]}%</b>
          </div>
        ))}
      </section>
      <h2>Guarantees</h2>
      <ul className="facts">
        <li>
          An Epic or better within <strong>{wiki.pity.epic} Stars</strong> spent.
        </li>
        <li>
          A Legendary within <strong>{wiki.pity.legendary} Stars</strong> spent.
        </li>
      </ul>
      <p className="note">The ODDS button in game shows each hero's exact chance.</p>
    </>
  );
}
