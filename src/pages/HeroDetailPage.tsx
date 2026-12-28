import { Link, useParams } from "react-router-dom";
import { Page } from "../components/Page";
import { Sprite } from "../components/Sprite";
import { formatNum, heroesByRarity, rarityOf, rarityStyle, wiki, type FormKey } from "../lib/wiki";
import { NotFoundPage } from "./NotFoundPage";

const maxHp = Math.max(...wiki.heroes.map((h) => h.forms[3].hp));
const maxAtk = Math.max(...wiki.heroes.map((h) => h.forms[3].atk));
const steps = ["Start", "First upgrade", "Final upgrade", "Awakened"];

function Bar({ label, value, max }: { label: string; value: number; max: number }) {
  return (
    <div className={`bar ${label.toLowerCase()}`} title={`${label} compared with the highest of any hero`}>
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
  const index = heroesByRarity.findIndex((h) => h.id === id);
  const hero = heroesByRarity[index];
  if (!hero) return <NotFoundPage />;
  const prev = heroesByRarity[index - 1];
  const next = heroesByRarity[index + 1];
  const top = hero.forms[3];
  return (
    <div style={rarityStyle(hero.rarity)}>
      <Page title={hero.name} crumbs={[{ to: "/heroes", label: "Heroes" }]}>
        <div className="hero-layout">
          <aside className="card infobox">
            <div className="portrait">
              <Sprite key={hero.id} id={hero.id} size={256} label={`${hero.name} sprite`} />
            </div>
            <dl>
              <dt>Rarity</dt>
              <dd className="rarity">{hero.rarity}</dd>
              <dt>Role</dt>
              <dd>
                {hero.role}
                <small className="role-line">{hero.roleLine}</small>
              </dd>
              {hero.altar && (
                <>
                  <dt>How to get</dt>
                  <dd>
                    <Link to="/summon">Summon Altar</Link>
                  </dd>
                </>
              )}
              <dt>Copies to Awaken</dt>
              <dd>{top.copies}</dd>
              <dt>Awakened HP</dt>
              <dd>{formatNum(top.hp)}</dd>
              <dt>Awakened ATK</dt>
              <dd>{formatNum(top.atk)}</dd>
              <dt>Awakened skill</dt>
              <dd>{hero.skill.name}</dd>
            </dl>
          </aside>

          <div>
            <h2>Forms</h2>
            <div className="forms">
              {hero.forms.map((form, i) => (
                <article key={form.key} className="card form-card">
                  <header>
                    <Sprite id={hero.id} form={form.key as FormKey} />
                    <div>
                      <small className="step">{steps[i]}</small>
                      <h3>{form.title}</h3>
                      <small>{form.copies === 1 ? "Your first copy" : `${form.copies} copies`}</small>
                    </div>
                  </header>
                  <Bar label="HP" value={form.hp} max={maxHp} />
                  <Bar label="ATK" value={form.atk} max={maxAtk} />
                  <p className="ability">{form.ability ? form.ability.desc : "No skill yet. The first upgrade unlocks one."}</p>
                  {form.key === "awakened" && (
                    <p className="ability awaken">
                      <strong>{hero.skill.name}</strong> {hero.skill.desc}
                    </p>
                  )}
                </article>
              ))}
            </div>
            <p className="note">HP and ATK are each form's starting values; in-game boosts add to them. Bars compare with the highest of any hero.</p>

            {hero.altar && (
              <>
                <h2>Chance to summon a {hero.rarity} hero</h2>
                <div className="scroll">
                  <table>
                    <thead>
                      <tr>
                        {wiki.altar.map((a) => (
                          <th key={a.level} className="num">Altar LV{a.level}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {wiki.altar.map((a) => (
                          <td key={a.level} className="num">{(a.odds as Record<string, number>)[rarityOf(hero.rarity).name]}%</td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="note">This is the chance of any {hero.rarity} hero. The ODDS button in game shows each hero's own chance.</p>
              </>
            )}
          </div>
        </div>
        <nav className="pager">
          {prev && <Link className="btn" to={`/heroes/${prev.id}`}>← {prev.name}</Link>}
          {next && <Link className="btn next" to={`/heroes/${next.id}`}>{next.name} →</Link>}
        </nav>
      </Page>
    </div>
  );
}
