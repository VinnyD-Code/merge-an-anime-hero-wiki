import { useState } from "react";
/** Public codes only. Add one here once it has been announced. */
const codes: string[] = [];

export function CodesBox() {
  const [copied, setCopied] = useState("");
  return (
    <section className="codes-box">
      <h2>Codes</h2>
      {codes.length === 0 ? (
        <p>
          <strong>No codes yet.</strong> Check back here, or look under MORE → CODES in the game.
        </p>
      ) : (
        <ul>
          {codes.map((code) => (
            <li key={code}>
              <code>{code}</code>
              <button type="button" onClick={() => navigator.clipboard.writeText(code).then(() => setCopied(code))}>
                {copied === code ? "Copied" : "Copy"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
