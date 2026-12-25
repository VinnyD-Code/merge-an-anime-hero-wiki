import { useMemo, useState } from "react";
import { formatNum, rarityColor, wiki } from "../lib/wiki";

export function SummonPage() {
  const [level, setLevel] = useState(4);
  const [pulls, setPulls] = useState(10);
  const altar = wiki.altar[level - 1];

  const cost = useMemo(() => pulls * altar.stars, [pulls, altar.stars]);
  const expected = useMemo(() => {
    return wiki.rarities.map((rarity) => ({
      name: rarity.name,
      count: (pulls * (altar.odds[rarity.name as keyof typeof altar.odds] ?? 0)) / 100,
    }));
  }, [pulls, altar]);

  return (
    <>
      <h1>Summon Altar</h1>
      <p className="lead">
        The altar is bought with coins. A higher level costs more Summon Stars per roll and has better odds. You can roll on any level you have unlocked.
      </p>

      <div className="summon-cards">
        {wiki.altar.map((row) => (
          <article className="card" key={row.level}>
            <strong>LV{row.level}</strong>
            <div className="muted">
              {formatNum(row.price)} coins to unlock · {row.stars} stars a summon
            </div>
            <div className="stats-row">
              <span className="pill">Common {row.odds.Common}%</span>
              <span className="pill">Uncommon {row.odds.Uncommon}%</span>
              <span className="pill">Rare {row.odds.Rare}%</span>
              <span className="pill">Epic {row.odds.Epic}%</span>
              <span className="pill">Legendary {row.odds.Legendary}%</span>
            </div>
            <div className="stats-row">
              <span className="pill">x1 {row.summon1}</span>
              <span className="pill">x10 {row.summon10}</span>
              <span className="pill">x50 {row.summon50Unlocked ? row.summon50 : `needs LV${wiki.economy.rollBigAltar}`}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="table-wrap summon-table">
        <table>
          <thead>
            <tr>
              <th>Level</th>
              <th className="num">Upgrade coins</th>
              <th className="num">Stars / roll</th>
              <th className="num">Common</th>
              <th className="num">Uncommon</th>
              <th className="num">Rare</th>
              <th className="num">Epic</th>
              <th className="num">Legendary</th>
              <th className="num">x10</th>
              <th className="num">x50</th>
            </tr>
          </thead>
          <tbody>
            {wiki.altar.map((row) => (
              <tr key={row.level}>
                <td>LV{row.level}</td>
                <td className="num">{formatNum(row.price)}</td>
                <td className="num">{row.stars}</td>
                <td className="num">{row.odds.Common}%</td>
                <td className="num">{row.odds.Uncommon}%</td>
                <td className="num">{row.odds.Rare}%</td>
                <td className="num">{row.odds.Epic}%</td>
                <td className="num">{row.odds.Legendary}%</td>
                <td className="num">{row.summon10}</td>
                <td className="num">{row.summon50Unlocked ? row.summon50 : `LV${wiki.economy.rollBigAltar}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="section grid two">
        <article className="panel calc" style={{ padding: 16 }}>
          <h2>Odds and pull cost</h2>
          <label htmlFor="altar-level">Altar level</label>
          <select id="altar-level" value={level} onChange={(e) => setLevel(Number(e.target.value))}>
            {wiki.altar.map((row) => (
              <option key={row.level} value={row.level}>
                LV{row.level} · {row.stars} stars a summon
              </option>
            ))}
          </select>
          <label htmlFor="pulls">How many summons</label>
          <input
            id="pulls"
            type="number"
            min={1}
            max={500}
            value={pulls}
            onChange={(e) => setPulls(Math.max(1, Number(e.target.value) || 1))}
          />
          <p>
            Cost: <strong>{formatNum(cost)} Summon Stars</strong>
          </p>
          <div className="odds">
            {wiki.rarities.map((rarity) => {
              const pct = altar.odds[rarity.name as keyof typeof altar.odds];
              return (
                <div className="odd" key={rarity.name}>
                  <span style={{ color: rarityColor(rarity.name) }}>{rarity.name}</span>
                  <span className="bar">
                    <i style={{ width: `${pct}%`, background: rarityColor(rarity.name) }} />
                  </span>
                  <span>{pct}%</span>
                </div>
              );
            })}
          </div>
          <p className="muted">
            In {pulls} summons you would expect about{" "}
            {expected.map((row) => `${row.count.toFixed(1)} ${row.name}`).join(", ")}.
          </p>
        </article>

        <article className="panel" style={{ padding: 16 }}>
          <h2>Pity and merges</h2>
          <p>Epic or better is guaranteed within {wiki.pity.Epic} Summon Stars spent.</p>
          <p>A Legendary is guaranteed within {wiki.pity.Legendary} Summon Stars spent. The count is shared by every altar level and resets when you hit.</p>
          <p>
            x10 costs 10 rolls. x{wiki.economy.rollBig} unlocks at altar LV{wiki.economy.rollBigAltar}.
          </p>
          <p>
            Waves pay {wiki.economy.starsPerWave} Star, and a boss gate pays {wiki.economy.starsPerBoss}. Replaying a cleared story stage pays 1 Star every {wiki.economy.replayWavesPerStar} waves.
          </p>
          <p>{wiki.tips.merge} MERGE ALL on the summon screen merges every ready copy. The config lists no coin or star price for merging.</p>
          <h3>Hero pool</h3>
          <ul>
            {wiki.rarities.map((rarity) => (
              <li key={rarity.name}>
                {rarity.name}: {rarity.heroes.length} heroes
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  );
}
