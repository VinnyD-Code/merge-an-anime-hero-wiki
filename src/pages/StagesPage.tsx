import { useEffect, type CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import { Page } from "../components/Page";
import { asset, formatNum, wiki } from "../lib/wiki";

type Stage = (typeof wiki.stages)[number];
const R = wiki.rewards;
const chapters = [...new Set(wiki.stages.map((s) => s.chapter))];
const toc = chapters.map((c) => ({ id: `chapter-${c}`, label: `Chapter ${c} (1-${c * 5 - 4} to 1-${c * 5})` }));

const SKY: Record<string, string> = {
  morning: "Morning",
  noon: "Noon",
  sunset: "Sunset",
  dusk: "Dusk",
  night: "Night",
  bloodmoon: "Blood moon",
};
// Names for the colour each chapter washes its enemies in.
const TINT: Record<number, string> = { 3: "Coral", 4: "Ice blue", 5: "Gold", 6: "Violet", 7: "Ember", 8: "Storm" };

// Coins and XP from beating every wave once; boss helpers are extra.
const coins = (s: Stage) => s.coinPerKill * s.waves.reduce((a, b) => a + b, 0);
const xp = (s: Stage) => Math.round(coins(s) * R.xpPerCoin);
const firstStars = (s: Stage) => s.waves.length * R.starsPerWave + R.starsPerBoss + s.bonusStars;

function theme(list: Stage[]) {
  const skies = [...new Set(list.map((s) => SKY[s.sky]))];
  return skies.length > 1 ? `${skies[0]} to ${skies[skies.length - 1].toLowerCase()}` : skies[0];
}

function Rewards({ s }: { s: Stage }) {
  return (
    <dl className="rewards">
      <div>
        <dt>Enemies per wave</dt>
        <dd>{s.waves.join(" · ")}</dd>
      </div>
      <div>
        <dt>Coins</dt>
        <dd>{formatNum(coins(s))}</dd>
      </div>
      <div>
        <dt>XP</dt>
        <dd>{formatNum(xp(s))}</dd>
      </div>
      <div>
        <dt>First clear</dt>
        <dd>{firstStars(s)} ★</dd>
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
        <img src={asset("crab-king.png")} alt="" />
        <div>
          <span className="chip boss-chip">BOSS</span>
          <h3>1-{s.id} Crab King</h3>
          <p>
            Boss HP <strong>{formatNum(s.bossHp!)}</strong> · PWR <strong className="pwr">{formatNum(s.power)}</strong>
          </p>
        </div>
      </header>
      {s.helpers && <p>Calls {s.helpers} helpers partway through the fight.</p>}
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
    <Page title="World 1 Stages" toc={toc} intro={`${wiki.stages.length} stages in ${chapters.length} chapters. Each chapter ends with a Crab King boss. PWR is the recommended team power.`}>
      <p className="note">
        Coins and XP are what a stage's waves drop; XP arrives as XP items. First clear counts every Star the first win pays:{" "}
        {R.starsPerWave} per wave, {R.starsPerBoss} for the gate or boss, plus any bonus. Replays pay {R.starsPerWave} Star per{" "}
        {R.replayWavesPerStar} waves and {R.starsPerBoss} for the gate.
      </p>
      <nav className="chapter-nav" aria-label="Jump to chapter">
        {chapters.map((c) => (
          <a key={c} href={`#chapter-${c}`}>Ch {c}</a>
        ))}
      </nav>
      {chapters.map((c) => {
        const list = wiki.stages.filter((s) => s.chapter === c);
        const tint = list[0].tint;
        return (
          <section key={c} id={`chapter-${c}`} className="chapter">
            <h2>Chapter {c}</h2>
            <p className="theme">
              <span>{theme(list)} sky</span>
              {tint && (
                <span>
                  <i style={{ background: tint }} />
                  {TINT[c]} enemies
                </span>
              )}
            </p>
            <ul className="stage-list">
              {list
                .filter((s) => !s.boss)
                .map((s) => (
                  <li key={s.id} id={`stage-${s.id}`} className="card">
                    <p>
                      <strong>1-{s.id}</strong>
                      {s.elite && <span className="chip elite-chip">ELITE</span>}
                      {s.variety && (
                        <span className="chip" style={{ "--rc": s.variety.color } as CSSProperties}>{s.variety.tag}</span>
                      )}
                      <span className="desc">{s.variety?.desc ?? (s.elite ? "Tougher enemies" : "Regular enemies")}</span>
                      <span className="pwr">PWR {formatNum(s.power)}</span>
                    </p>
                    <Rewards s={s} />
                  </li>
                ))}
            </ul>
            {list.filter((s) => s.boss).map((s) => (
              <BossCard key={s.id} s={s} />
            ))}
          </section>
        );
      })}
    </Page>
  );
}
