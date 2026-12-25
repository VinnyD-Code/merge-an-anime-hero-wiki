import { Link } from "react-router-dom";
import { Page } from "../components/Page";
import { raritiesTopDown, rarityStyle, wiki } from "../lib/wiki";

const toc = [
  { id: "basics", label: "The basics" },
  { id: "copies", label: "Copies you need" },
  { id: "roles", label: "Tanks and fighters" },
];

export function GuidePage() {
  return (
    <Page title="How to play" toc={toc} intro="Summon heroes, merge copies and build a team that can break the gate.">
      <h2 id="basics">The basics</h2>
      <ol>
        <li>Summon heroes at the <Link to="/summon">Altar</Link> with Summon Stars.</li>
        <li>Copies of the same hero merge and give it stars.</li>
        <li>Each hero upgrades twice. Every upgrade changes its look and strengthens its skill.</li>
        <li>After that it can be Awakened for a bigger jump and its own special skill.</li>
        <li>Take up to {wiki.teamSize} heroes into the <Link to="/stages">stages</Link>.</li>
      </ol>
      <h2 id="copies">Copies you need</h2>
      <p>Total copies of one hero, counting the first.</p>
      <table>
        <thead>
          <tr>
            <th>Rarity</th>
            <th className="num">First upgrade</th>
            <th className="num">Final upgrade</th>
            <th className="num">Awakened</th>
          </tr>
        </thead>
        <tbody>
          {raritiesTopDown.map((r) => (
            <tr key={r.name} style={rarityStyle(r.name)}>
              <th className="rarity">{r.name}</th>
              {r.copies.map((c, i) => (
                <td key={i} className="num">{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <h2 id="roles">Tanks and fighters</h2>
      <p>Tanks soak up hits. Fighters hit hard but have less health. A team wants both.</p>
      <p>
        <Link to="/heroes?role=Tank">See the tanks</Link> · <Link to="/heroes?role=Fighter">See the fighters</Link>
      </p>
    </Page>
  );
}
