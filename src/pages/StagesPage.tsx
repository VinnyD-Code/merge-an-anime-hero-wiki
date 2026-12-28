import { useEffect, type CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import { EnemyArt } from "../components/Enemy";
import { Icon } from "../components/Icon";
import { Page } from "../components/Page";
import { asset, ENEMY, formatNum, wiki } from "../lib/wiki";

type Stage = (typeof wiki.stages)[number];
const R = wiki.rewards;
// The places are named after their art; the game shows the picture, not a name.
const PLACES = ["Training Ground", "Dark Forest", "Rooftops", "Waterfall Valley"];
const areas = PLACES.map((name, i) => ({ n: i + 1, name, list: wiki.stages.filter((s) => s.area === i + 1) }));
const range = (list: Stage[]) => `1-${list[0].id} to 1-${list[list.length - 1].id}`;
const toc = areas.map((a) => ({ id: `area-${a.n}`, label: `${a.name} (${range(a.list)})` }));

const SKY: Record<string, string> = {
  day: "Day",
  evening: "Evening",
  dusk: "Dusk",
  gloom: "Gloom",
  night: "Night",
  bloodmoon: "Blood moon",
};
const chapterBosses = wiki.stages.filter((s) => s.id % 10 === 0);
const captain = wiki.stages.find((s) => s.holder === "cloud")!;

// Coins and XP from beating every wave once; boss helpers are extra.
const coins = (s: Stage) => s.coinPerKill * s.waves.reduce((a, b) => a + b, 0);
const xp = (s: Stage) => Math.round(coins(s) * R.xpPerCoin);
const firstStars = (s: Stage) => s.waves.length * R.starsPerWave + R.starsPerBoss + s.bonusStars;
const title = (name: string) => name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());

function Rewards({ s }: { s: Stage }) {
  return (
    <dl className="rewards">
      <div>
        <dt>Enemies per wave</dt>
        <dd>{s.waves.join(" · ")}</dd>
      </div>
      <div>
        <dt>Coins</dt>
        <dd>
          <Icon name="coin" size={16} /> {formatNum(coins(s))}
        </dd>
      </div>
      <div>
        <dt>XP</dt>
        <dd>{formatNum(xp(s))}</dd>
      </div>
      <div>
        <dt>First clear</dt>
        <dd>
          <Icon name="star" size={16} /> {firstStars(s)}
        </dd>
      </div>
    </dl>
  );
}

function BossCard({ s }: { s: Stage }) {
  const extra = [
    s.id === R.giftStage && `New players also get ${R.giftLevels} free levels for every team hero.`,
    s.id === R.endlessStage && "Clearing it unlocks Endless.",
  ].filter(Boolean);
  return (
    <article className="card boss-stage" id={`stage-${s.id}`}>
      <header>
        <EnemyArt id={s.holder} size={96} />
        <div>
          <span className="chip boss-chip">{s.id % 10 === 0 ? "CHAPTER BOSS" : "BOSS"}</span>
          <h3>
            1-{s.id} {title(s.holderName)}
          </h3>
          <p>
            HP <strong>{formatNum(s.hp)}</strong> · PWR <strong className="pwr">{formatNum(s.power)}</strong>
          </p>
        </div>
      </header>
      <p>
        Waves: {s.enemies.map((e) => ENEMY[e].toLowerCase()).join(", ")}.{s.helpers ? ` Calls ${s.helpers} helpers partway through the fight.` : ""}
      </p>
      <Rewards s={s} />
      {extra.map((line) => (
        <p key={String(line)} className="note">{line}</p>
      ))}
    </article>
  );
}

export function StagesPage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <Page title="World 1 Stages" toc={toc} intro={`${wiki.stages.length} stages in ${areas.length} places. Every 5th stage is a boss, and every 10th is a chapter boss. PWR is the recommended team power.`}>
      <p className="note">
        Coins and XP are what a stage's waves drop; XP arrives as Hero Lunch. First clear counts every Star the first win pays:{" "}
        {R.starsPerWave} per wave, {R.starsPerBoss} for the big enemy at the end, plus any bonus. Replays pay {R.starsPerWave} Star per{" "}
        {R.replayWavesPerStar} waves and {R.starsPerBoss} for the big enemy.
      </p>
      <h2 id="enemies">Enemies and bosses</h2>
      <ul className="roster">
        {Object.entries(ENEMY).map(([id, name]) => (
          <li key={id} className="card">
            <EnemyArt id={id} />
            <strong>{name}</strong>
            <small>{id === "serpent" ? "Giant Serpent at the end of most stages" : id === "cloud" ? `Storm Captain on 1-${captain.id}, 1-15, 1-25, 1-35` : "In the waves"}</small>
          </li>
        ))}
        {chapterBosses.map((s) => (
          <li key={s.holder} className="card">
            <EnemyArt id={s.holder} />
            <strong>{title(s.holderName)}</strong>
            <small>Chapter boss on 1-{s.id}</small>
          </li>
        ))}
      </ul>
      <nav className="chapter-nav" aria-label="Jump to stages">
        {areas.map((a) => (
          <a key={a.n} href={`#area-${a.n}`}>
            {a.list[0].id} to {a.list[a.list.length - 1].id}
          </a>
        ))}
      </nav>
      {areas.map((a) => {
        const skies = [...new Set(a.list.map((s) => SKY[s.sky]))];
        return (
          <section key={a.n} id={`area-${a.n}`} className="chapter">
            <h2>{a.name}</h2>
            <figure className="area">
              <img src={asset(`area-${a.n}.png`)} alt={`${a.name} backdrop`} />
              <figcaption>
                Stages {range(a.list)} · {skies[0]} to {skies[skies.length - 1].toLowerCase()} sky
              </figcaption>
            </figure>
            <ul className="stage-list">
              {a.list.map((s) =>
                s.boss ? (
                  <li key={s.id}>
                    <BossCard s={s} />
                  </li>
                ) : (
                  <li key={s.id} id={`stage-${s.id}`} className="card">
                    <p>
                      <strong>1-{s.id}</strong>
                      {s.elite && <span className="chip elite-chip">ELITE</span>}
                      {s.variety && (
                        <span className="chip" style={{ "--rc": s.variety.color } as CSSProperties}>{s.variety.tag}</span>
                      )}
                      <span className="desc">
                        {s.variety ? `${s.variety.desc}: ` : ""}
                        {s.enemies.map((e) => ENEMY[e]).join(", ")}
                      </span>
                      <span className="pwr">PWR {formatNum(s.power)}</span>
                    </p>
                    <p className="holder">
                      <EnemyArt id={s.holder} size={40} />
                      {title(s.holderName)} HP <strong>{formatNum(s.hp)}</strong>
                    </p>
                    <Rewards s={s} />
                  </li>
                ),
              )}
            </ul>
          </section>
        );
      })}
    </Page>
  );
}
