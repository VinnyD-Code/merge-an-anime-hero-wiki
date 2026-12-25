import { useMemo, useState } from "react";
import { formatNum, wiki } from "../lib/wiki";

export function StagesPage() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("All");

  const stages = useMemo(() => {
    const q = query.trim().toLowerCase();
    return wiki.stages.filter((stage) => {
      if (kind === "Boss" && !stage.isBoss) return false;
      if (kind === "Elite" && !stage.elite) return false;
      if (kind === "Plain" && (stage.isBoss || stage.elite)) return false;
      if (!q) return true;
      const hay = `${stage.label} ${stage.chapter} ${stage.variety?.tag ?? ""} ${stage.variety?.desc ?? ""}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, kind]);

  const endless = wiki.endless;

  return (
    <>
      <h1>World 1 Stages</h1>
      <p className="lead">
        World 1 has {wiki.stageCount} stages, eight chapters of five. Every 5th stage is a boss gate. Clearing {wiki.endlessUnlockStage} unlocks Endless.
      </p>
      <div className="toolbar">
        {["All", "Boss", "Elite", "Plain"].map((name) => (
          <button key={name} className={`chip${kind === name ? " active" : ""}`} onClick={() => setKind(name)}>
            {name}
          </button>
        ))}
      </div>
      <form className="search" onSubmit={(e) => e.preventDefault()}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search stage, boss, or mix" aria-label="Search stages" />
      </form>
      <div className="table-wrap section">
        <table>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Type</th>
              <th>Mix</th>
              <th className="num">Power</th>
              <th className="num">Slime HP</th>
              <th className="num">Slime ATK</th>
              <th>Waves</th>
              <th className="num">Gate HP</th>
              <th className="num">Coins / kill</th>
              <th className="num">Bonus stars</th>
            </tr>
          </thead>
          <tbody>
            {stages.map((stage) => (
              <tr key={stage.id} id={stage.label}>
                <td>{stage.label}</td>
                <td>{stage.isBoss ? "Boss" : stage.elite ? "Elite" : "Normal"}</td>
                <td>{stage.variety ? `${stage.variety.tag}: ${stage.variety.desc}` : "Plain"}</td>
                <td className="num">{formatNum(stage.power)}</td>
                <td className="num">{formatNum(stage.slimeHp)}</td>
                <td className="num">{formatNum(stage.slimeDamage)}</td>
                <td>{stage.waves.join(" / ")}</td>
                <td className="num">{formatNum(stage.gateHp)}</td>
                <td className="num">{formatNum(stage.coinPerKill)}</td>
                <td className="num">{stage.bonusStars}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="muted">
        Recommended power is a guide only. A team is shown as safe from {wiki.powerMargin}× that number. Stages 1-5 and 1-10 use the {wiki.stages[4].bossLook?.replace("_", " ")} boss look.
      </p>

      <section className="section panel" style={{ padding: 16 }}>
        <h2>Endless Mode</h2>
        {endless.enabled ? (
          <>
            <p>
              Endless opens after {wiki.endlessUnlockStage}. Waves keep going, and every {endless.bossEvery}th wave is a boss. A run starts at wave 1. Only the best wave is saved, up to {formatNum(endless.maxWave)}.
            </p>
            <ul>
              <li>Wave 1 starts from stage 1-{endless.baseStage} slimes, at {endless.hpFrom}× HP and {endless.damageFrom}× damage.</li>
              <li>Each wave, HP grows by {endless.hpGrowth}× and damage by {endless.damageGrowth}×.</li>
              <li>Wave 1 has {endless.count} slimes, plus 1 every {endless.countEvery} waves, up to {endless.maxCount}.</li>
              <li>Boss HP is the {wiki.endlessUnlockStage} gate × {endless.gateHpFrom}, and boss damage uses × {endless.gateDamageFrom}.</li>
              <li>Coins per kill match stage 1-{endless.coinStage}. A boss pays the coins of {endless.bossCoinSlimes} slimes.</li>
              <li>
                Stars: 1 Star every {endless.starEveryWaves} waves, and {endless.bossStars} Stars every {endless.bigStarEvery}th wave.
              </li>
              <li>
                Welcome-back coins add {endless.offlinePerWave} per best wave, capped at {endless.offlineMax} (double).
              </li>
            </ul>
          </>
        ) : (
          <p>Endless is turned off in the live config.</p>
        )}
      </section>
    </>
  );
}
