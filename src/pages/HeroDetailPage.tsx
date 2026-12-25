import { Link, useParams } from "react-router-dom";
import { Sprite } from "../components/Sprite";
import { formatNum, rarityStyle, wiki } from "../lib/wiki";

const maxHp = Math.max(...wiki.heroes.map((h) => h.forms[3].hp));
const maxAtk = Math.max(...wiki.heroes.map((h) => h.forms[3].atk));
const steps = ["Start", "First upgrade", "Final upgrade", "Awakened"];

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className={`bar ${label.toLowerCase()}`}>
      <span>{label}</span>
      <i>
        <em style={{ width: `${Math.max(2, Math.sqrt(value / max) * 100)}%` }} />
      </i>
      <b>{formatNum(value)}</b>
    </div>
  );
}

export function HeroDetailPage() {
  const { id } = useParams();
  const index = wiki.heroes.findIndex((h) => h.id === id);
  const hero = wiki.heroes[index];
  if (!hero) {
    return (
      <>
        <h1>Hero not found</h1>
        <Link to="/heroes">Back to heroes</Link>
      </>
    );
  }
  const prev = wiki.heroes[(index + wiki.heroes.length - 1) % wiki.heroes.length];
  const next = wiki.heroes[(index + 1) % wiki.heroes.length];
  return (
    <div style={rarityStyle(hero.rarity)}>
      <Link to="/heroes">← All heroes</Link>
      <header className="card hero-head">
        <Sprite key={hero.id} id={hero.id} scale={3} label={`${hero.name} sprite`} />
        <h1>{hero.name}</h1>
        <p>
          <span className="chip">{hero.rarity}</span> <span className="chip plain">{hero.role}</span>
        </p>
      </header>
      <h2>Forms</h2>
      <div className="forms">
        {hero.forms.map((form, i) => (
          <article key={form.key} className="card form-card">
            <Sprite id={hero.id} form={form.key as "base"} />
            <small className="step">{steps[i]}</small>
            <h3>{form.title}</h3>
            <p className="copies">{form.copies === 1 ? "Your first copy" : `${form.copies} copies`}</p>
            <Bar label="HP" value={form.hp} max={maxHp} />
            <Bar label="ATK" value={form.atk} max={maxAtk} />
            {form.ability && <p className="ability">{form.ability.desc}</p>}
            {form.key === "awakened" && (
              <p className="ability awaken">
                <strong>{hero.skill.name}</strong> {hero.skill.desc}
              </p>
            )}
          </article>
        ))}
      </div>
      <p className="note">Starting HP and ATK for each form. In-game boosts add to them. Bars compare against the strongest hero.</p>
      <nav className="pager">
        <Link to={`/heroes/${prev.id}`}>← {prev.name}</Link>
        <Link to={`/heroes/${next.id}`}>{next.name} →</Link>
      </nav>
    </div>
  );
}
