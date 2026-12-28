import { useState } from "react";
import { UPDATED } from "../lib/wiki";

/** Public codes only. Add one here once its exact name and reward have been announced. */
const codes = [
  { code: "RELEASE", reward: "20 Summon Stars (10 summons at Altar LV1)" },
  { code: "HERO", reward: "Starter coins and Hero Lunch XP food" },
];

export function CodesBox() {
  const [copied, setCopied] = useState("");
  return (
    <section className="codes-box">
      <div>
        <ul>
          {codes.map(({ code, reward }) => (
            <li key={code}>
              <div>
                <code>{code}</code>
                <span>{reward}</span>
              </div>
              <button type="button" className="btn gold" aria-label={`Copy ${code}`} onClick={() => navigator.clipboard.writeText(code).then(() => setCopied(code))}>
                {copied === code ? "Copied" : "Copy"}
              </button>
            </li>
          ))}
        </ul>
        <p className="checked">Each code works once per player, after the tutorial. Last checked {UPDATED}.</p>
      </div>
      <div>
        <b>How to redeem</b>
      <ol className="redeem">
        <li>
          In the game, tap <kbd>REWARDS</kbd>
        </li>
        <li>
          Open the <kbd>CODES</kbd> tab
        </li>
        <li>Type the code</li>
        <li>
          Press <kbd>REDEEM</kbd>
        </li>
      </ol>
      </div>
    </section>
  );
}
