import { Link } from "react-router-dom";
import { wiki } from "../lib/wiki";

export function GuidesPage() {
  return (
    <>
      <h1>Beginner Guide</h1>
      <p className="lead">A short path for a new team. The numbers are the live config values.</p>

      <section className="section card">
        <h2>Team of {wiki.teamSize}</h2>
        <p>You fight with up to {wiki.teamSize} heroes. Pick a mix of attackers and defenders. Defenders soak up hits. Attackers hit hard and have less health.</p>
      </section>

      <section className="section card">
        <h2>Merging copies raises stars</h2>
        <p>{wiki.tips.roll}</p>
        <p>{wiki.tips.merge}</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Rarity</th>
                <th className="num">First job</th>
                <th className="num">Final job</th>
                <th className="num">Awakened</th>
              </tr>
            </thead>
            <tbody>
              {wiki.rarities.map((rarity) => (
                <tr key={rarity.name}>
                  <td>{rarity.name}</td>
                  <td className="num">{rarity.copies[0]}</td>
                  <td className="num">{rarity.copies[1]}</td>
                  <td className="num">{rarity.copies[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted">Star 2 and star 4 are small boosts. Star 3 is the first job. Star 5 is the final job.</p>
      </section>

      <section className="section card">
        <h2>Coin levels</h2>
        <p>{wiki.tips.coin}</p>
        <p>
          Team coin level goes up to {wiki.coinLevel.MaxLevel}. Each level through {wiki.coinLevel.LinearTo} adds {wiki.coinLevel.PctPerLevel * 100}% of base team HP and damage. After that, each level multiplies both by {wiki.coinLevel.LateMul}. The first upgrade costs {wiki.coinLevel.BaseCost} coins.
        </p>
        <p className="muted">The live config tracks this team coin level. It does not list a separate per-hero XP table.</p>
      </section>

      <section className="section card" id="awakening">
        <h2>Awakening</h2>
        <p>
          After five gold stars, extra copies turn those stars purple, one at a time, across {wiki.scale.purpleSteps} steps. The fifth purple star Awakens the hero. The popup says AWAKENED.
        </p>
        <p>
          An Awakened hero keeps the final job, wears a {wiki.awakened.aura}, and gains a signature skill. HP and damage use the Awakened multiplier {wiki.awakened.hpMul.toFixed(4)} on top of the final form.
        </p>
        <p>
          After stage 1-40, further copies can turn purple stars red. Each red star adds {wiki.ascension.boostPct * 100}% HP and damage.
        </p>
        <p>
          <Link to="/heroes">See every Awakened skill</Link>
        </p>
      </section>
    </>
  );
}
