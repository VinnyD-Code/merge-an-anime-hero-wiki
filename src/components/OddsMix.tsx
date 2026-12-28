import { Icon } from "./Icon";
import { raritiesTopDown, rarityStyle, wiki } from "../lib/wiki";

/** One stacked bar per altar level, rarest on the left. */
export function OddsMix() {
  return (
    <figure className="card mix">
      {wiki.altar.map((a) => {
        const odds = a.odds as Record<string, number>;
        return (
          <div key={a.level} className="mix-row">
            <b>LV{a.level}</b>
            <span role="img" aria-label={`Altar LV${a.level}: ${raritiesTopDown.map((r) => `${r.name} ${odds[r.name]}%`).join(", ")}`}>
              {raritiesTopDown.map((r) => (
                <i key={r.name} style={{ ...rarityStyle(r.name), flexGrow: odds[r.name] }} />
              ))}
            </span>
            <small>
              <Icon name="star" size={14} /> {a.stars}
            </small>
          </div>
        );
      })}
      <figcaption>
        {raritiesTopDown.map((r) => (
          <span key={r.name} style={rarityStyle(r.name)}>
            <i />
            {r.name}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
