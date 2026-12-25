import { asset, formatNum, wiki } from "../lib/wiki";

const chapters = [...new Set(wiki.stages.map((s) => s.chapter))];

export function StagesPage() {
  return (
    <>
      <h1>World 1</h1>
      <p>
        {wiki.stages.length} stages in {chapters.length} chapters. Every 5th stage is a boss. PWR is the recommended team power.
      </p>
      <section className="card boss-card">
        <img src={asset("crab-king.png")} alt="Crab King" />
        <div>
          <h2>Crab King</h2>
          <p>Guards the gate on every boss stage.</p>
        </div>
      </section>
      <div className="filters" aria-label="Jump to chapter">
        {chapters.map((c) => (
          <a key={c} className="filter" href={`#chapter-${c}`}>
            Ch {c}
          </a>
        ))}
      </div>
      {chapters.map((c) => (
        <section key={c} id={`chapter-${c}`} className="chapter">
          <h2>Chapter {c}</h2>
          <ol className="stages">
            {wiki.stages
              .filter((s) => s.chapter === c)
              .map((s) => (
                <li key={s.id} className={s.boss ? "card stage boss" : "card stage"}>
                  <strong>1-{s.id}</strong>
                  <div>
                    <p className="tags">
                      {s.boss && <span className="chip boss-chip">BOSS</span>}
                      {s.elite && <span className="chip elite-chip">ELITE</span>}
                      {s.variety && (
                        <span className="chip" style={{ "--rc": s.variety.color } as React.CSSProperties}>
                          {s.variety.tag}
                        </span>
                      )}
                    </p>
                    <small>
                      {[s.variety?.desc, `${s.waves} waves`, s.bonusStars ? `+${s.bonusStars} ★ first clear bonus` : ""].filter(Boolean).join(" · ")}
                    </small>
                  </div>
                  <span className="pwr">
                    {formatNum(s.power)}
                    <small>PWR</small>
                  </span>
                </li>
              ))}
          </ol>
        </section>
      ))}
    </>
  );
}
