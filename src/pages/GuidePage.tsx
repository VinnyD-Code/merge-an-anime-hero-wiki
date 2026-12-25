import { raritiesTopDown, rarityStyle, wiki } from "../lib/wiki";

export function GuidePage() {
  return (
    <>
      <h1>How to play</h1>
      <ul className="facts">
        <li>Summon heroes at the Altar with Summon Stars.</li>
        <li>Copies of the same hero merge and give it stars.</li>
        <li>Your team holds up to {wiki.teamSize} heroes. Mix tanks, which soak up hits, with fighters, which hit hard.</li>
        <li>Each hero upgrades twice, then can be Awakened for a bigger jump and its own special skill.</li>
      </ul>
      <h2>Copies you need</h2>
      <p>Total copies of one hero, counting the first.</p>
      {raritiesTopDown.map((r) => (
        <section key={r.name} className="card copy-card" style={rarityStyle(r.name)}>
          <h3>{r.name}</h3>
          <dl>
            <div>
              <dt>First upgrade</dt>
              <dd>{r.copies[0]}</dd>
            </div>
            <div>
              <dt>Final upgrade</dt>
              <dd>{r.copies[1]}</dd>
            </div>
            <div>
              <dt>Awakened</dt>
              <dd>{r.copies[2]}</dd>
            </div>
          </dl>
        </section>
      ))}
    </>
  );
}
