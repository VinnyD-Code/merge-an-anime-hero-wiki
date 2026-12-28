import { asset, formatNum, wiki } from "../lib/wiki";

const xpFood = [
  { key: "s", name: "Rice Ball", xp: 100 },
  { key: "m", name: "Bento Box", xp: 1000 },
  { key: "l", name: "Hot Pot", xp: 10000 },
];

export function Resources() {
  return (
    <div className="res-grid">
      <article className="card res">
        <span className="res-mark star" aria-hidden="true">★</span>
        <h3>Summon Stars</h3>
        <p>
          Pay for summons. Earn {wiki.rewards.starsPerWave} for each wave and {wiki.rewards.starsPerBoss} for each gate or boss you beat.
        </p>
      </article>
      <article className="card res">
        <span className="res-mark coin" aria-hidden="true">C</span>
        <h3>Coins</h3>
        <p>Dropped by enemies. They unlock higher levels of the Summon Altar.</p>
      </article>
      <article className="card res food">
        <ul>
          {xpFood.map((f) => (
            <li key={f.key}>
              <img src={asset(`xp-${f.key}.png`)} alt="" />
              <strong>{f.name}</strong>
              <small>{formatNum(f.xp)} XP</small>
            </li>
          ))}
        </ul>
        <p>XP food drops from enemies. Use it on a hero with LEVEL UP.</p>
      </article>
    </div>
  );
}
