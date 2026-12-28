import { Link } from "react-router-dom";
import { Page } from "../components/Page";
import { Resources } from "../components/Resources";
import { Sprite } from "../components/Sprite";
import { heroesByRarity, raritiesTopDown, rarityStyle, supportOf, wiki, type FormKey } from "../lib/wiki";

const example = wiki.heroes.find((h) => h.id === "aura")!;
const supports = heroesByRarity.filter(supportOf);

const toc = [
  { id: "basics", label: "The basics" },
  { id: "collect", label: "What you collect" },
  { id: "path", label: "How a hero grows" },
  { id: "copies", label: "Copies you need" },
  { id: "roles", label: "Hero roles" },
  { id: "support", label: "The supports" },
];

export function GuidePage() {
  return (
    <Page title="How to play" toc={toc} intro="Summon heroes, merge copies and build a team that can beat the bosses.">
      <h2 id="basics">The basics</h2>
      <ol>
        <li>Summon heroes at the <Link to="/summon">Altar</Link> with Summon Stars.</li>
        <li>Copies of the same hero merge and give it stars.</li>
        <li>Each hero upgrades twice. Every upgrade changes its look and strengthens its skill.</li>
        <li>After that it can be Awakened for a bigger jump and its own special skill.</li>
        <li>Take up to {wiki.teamSize} heroes into the <Link to="/stages">stages</Link>.</li>
      </ol>
      <h2 id="collect">What you collect</h2>
      <Resources />
      <p className="note">
        A hero below your fifth highest hero level gains 2x XP. A copy you can no longer use turns into coins.
      </p>
      <h2 id="path">How a hero grows</h2>
      <ol className="path">
        {example.forms.map((f, i) => (
          <li key={f.key} className="card">
            <Sprite id={example.id} form={f.key as FormKey} size={96} />
            <strong>{f.title}</strong>
            <small>{i === 0 ? "1 copy" : `${f.copies} copies`}</small>
          </li>
        ))}
      </ol>
      <p className="note">Shown: {example.name}, a {example.rarity} hero. Other rarities need other numbers of copies.</p>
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
      <h2 id="roles">Attackers, defenders and supports</h2>
      <p>Every hero has one of three roles. A team wants a mix.</p>
      <ul>
        <li>
          <strong>Attacker</strong>: hits hard. <Link to="/heroes?role=Attacker">See the attackers</Link>
        </li>
        <li>
          <strong>Defender</strong> (tank): soaks up hits. <Link to="/heroes?role=Defender">See the defenders</Link>
        </li>
        <li>
          <strong>Support</strong>: heals or shields the team, from the first upgrade. <Link to="/heroes?role=Support">See the supports</Link>
        </li>
      </ul>
      <h2 id="support">The supports</h2>
      <ul className="support-list">
        {supports.map((h) => (
          <li key={h.id}>
            <Link to={`/heroes/${h.id}`} className="card" style={rarityStyle(h.rarity)}>
              <Sprite id={h.id} form="final" size={64} />
              <span>
                <strong>{h.name}</strong>
                <small>{supportOf(h)} the team</small>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}
