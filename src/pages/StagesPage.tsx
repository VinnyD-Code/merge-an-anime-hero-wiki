import { useEffect, type CSSProperties } from "react";
import { useLocation } from "react-router-dom";
import { Page } from "../components/Page";
import { asset, formatNum, wiki } from "../lib/wiki";

const chapters = [...new Set(wiki.stages.map((s) => s.chapter))];
const toc = chapters.map((c) => ({ id: `chapter-${c}`, label: `Chapter ${c} (1-${c * 5 - 4} to 1-${c * 5})` }));

export function StagesPage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);
  return (
    <Page title="World 1 Stages" toc={toc} intro={`${wiki.stages.length} stages in ${chapters.length} chapters. Every 5th stage is a boss. PWR is the recommended team power.`}>
      <section className="card boss-card">
        <img src={asset("crab-king.png")} alt="Crab King" />
        <div>
          <h2>Crab King</h2>
          <p>The boss guarding the gate on stages 1-5, 1-10, 1-15 and every 5th after.</p>
        </div>
      </section>
      <nav className="chapter-nav" aria-label="Jump to chapter">
        {chapters.map((c) => (
          <a key={c} href={`#chapter-${c}`}>Ch {c}</a>
        ))}
      </nav>
      {chapters.map((c) => (
        <section key={c} id={`chapter-${c}`}>
          <h2>Chapter {c}</h2>
          <table className="stage-table">
            <thead>
              <tr>
                <th>Stage</th>
                <th>What to expect</th>
                <th className="num wide">Waves</th>
                <th className="num wide">First clear bonus</th>
                <th className="num">PWR</th>
              </tr>
            </thead>
            <tbody>
              {wiki.stages
                .filter((s) => s.chapter === c)
                .map((s) => (
                  <tr key={s.id} id={`stage-${s.id}`} className={s.boss ? "boss" : ""}>
                    <th>1-{s.id}</th>
                    <td>
                      {s.boss && <span className="chip boss-chip">BOSS</span>}
                      {s.elite && <span className="chip elite-chip">ELITE</span>}
                      {s.variety && (
                        <span className="chip" style={{ "--rc": s.variety.color } as CSSProperties}>{s.variety.tag}</span>
                      )}
                      <span>{s.variety?.desc ?? (s.boss ? "Crab King" : s.elite ? "A tougher stage" : "Regular enemies")}</span>
                    </td>
                    <td className="num wide">{s.waves}</td>
                    <td className="num wide">{s.bonusStars ? `+${s.bonusStars} ★` : "—"}</td>
                    <td className="num pwr">{formatNum(s.power)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      ))}
    </Page>
  );
}
