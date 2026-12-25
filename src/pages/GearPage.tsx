import { wiki } from "../lib/wiki";

export function GearPage() {
  return (
    <>
      <h1>Gear and Upgrades</h1>
      <p className="lead">{wiki.gear.tip}</p>
      <section className="note">
        The live config names gear and ore, and it lists daily ore rewards. It does not list gear slots, gear rarities, or ore upgrade costs, so this page does not invent those numbers.
      </section>

      <section className="section">
        <h2>Ore from the 7-day login</h2>
        <p className="lead">{wiki.gear.oreNote} A missed day pauses the run and does not start it over.</p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th className="num">Stars</th>
                <th className="num">Coin units</th>
                <th className="num">Ore</th>
                <th>Hero</th>
              </tr>
            </thead>
            <tbody>
              {wiki.daily.days.map((day, i) => (
                <tr key={i}>
                  <td>Day {i + 1}</td>
                  <td className="num">{day.Stars}</td>
                  <td className="num">{day.CoinUnits}</td>
                  <td className="num">{day.Ore}</td>
                  <td>{"Hero" in day && day.Hero ? "Epic hero" : "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="muted">
          One coin unit is {wiki.daily.coinUnitKills} kills of coins at your furthest stage. After week 1, day 7 gives an Epic hero every {wiki.daily.heroEvery} week; on other weeks it gives {wiki.daily.noHero.Stars} Stars and {wiki.daily.noHero.Ore} Ore.
        </p>
      </section>
    </>
  );
}
