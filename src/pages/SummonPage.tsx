import { useState } from "react";
import { Icon } from "../components/Icon";
import { OddsMix } from "../components/OddsMix";
import { Page } from "../components/Page";
import { asset, formatNum, raritiesTopDown, rarityStyle, wiki } from "../lib/wiki";

const toc = [
  { id: "compare", label: "All altar levels" },
  { id: "level", label: "One level at a time" },
  { id: "guarantees", label: "Guarantees" },
];

export function SummonPage() {
  const [level, setLevel] = useState(1);
  const altar = wiki.altar[level - 1];
  const odds = altar.odds as Record<string, number>;
  return (
    <Page
      title="Summon Altar"
      toc={toc}
      intro="Spend Summon Stars to summon heroes. Coins unlock higher altar levels, which have better odds and cost more Stars per summon."
    >
      <h2 id="compare">All altar levels</h2>
      <OddsMix />
      <div className="scroll">
        <table className="odds-table">
          <thead>
            <tr>
              <th>Altar</th>
              {wiki.altar.map((a) => (
                <th key={a.level} className="num">
                  <img src={asset(`altar${a.level}.png`)} alt="" />
                  LV{a.level}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {raritiesTopDown.map((r) => (
              <tr key={r.name} style={rarityStyle(r.name)}>
                <th className="rarity">{r.name}</th>
                {wiki.altar.map((a) => (
                  <td key={a.level} className="num">{(a.odds as Record<string, number>)[r.name]}%</td>
                ))}
              </tr>
            ))}
            <tr>
              <th>Stars per summon</th>
              {wiki.altar.map((a) => (
                <td key={a.level} className="num">
                  <Icon name="star" size={14} /> {a.stars}
                </td>
              ))}
            </tr>
            <tr>
              <th>Coins to unlock</th>
              {wiki.altar.map((a) => (
                <td key={a.level} className="num">
                  {a.coins ? (
                    <>
                      <Icon name="coin" size={14} /> {formatNum(a.coins)}
                    </>
                  ) : (
                    "Free"
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="level">One level at a time</h2>
      <div className="filters" role="group" aria-label="Altar level">
        {wiki.altar.map((a) => (
          <button key={a.level} type="button" className="filter" aria-pressed={level === a.level} onClick={() => setLevel(a.level)}>
            LV{a.level}
          </button>
        ))}
      </div>
      <section className="card altar-card">
        <img src={asset(`altar${level}.png`)} alt={`Altar level ${level}`} />
        <div>
          {raritiesTopDown.map((r) => (
            <div key={r.name} className="bar odds" style={rarityStyle(r.name)}>
              <span>{r.name}</span>
              <i>
                <em style={{ width: `${Math.max(2, odds[r.name])}%` }} />
              </i>
              <b>{odds[r.name]}%</b>
            </div>
          ))}
        </div>
      </section>

      <h2 id="guarantees">Guarantees</h2>
      <ul>
        <li>An Epic or better within <strong>{wiki.pity.epic} Stars</strong> spent.</li>
        <li>A Legendary within <strong>{wiki.pity.legendary} Stars</strong> spent.</li>
        <li>The count is shared by every altar level and starts again after a hit.</li>
      </ul>
      <p className="note">The ODDS button in game shows each hero's exact chance.</p>
    </Page>
  );
}
