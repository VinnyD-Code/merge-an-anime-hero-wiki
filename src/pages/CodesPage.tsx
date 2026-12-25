import { wiki } from "../lib/wiki";

export function CodesPage() {
  return (
    <>
      <h1>Active Codes</h1>
      {wiki.codes.length === 0 ? (
        <section className="note">
          Launch codes coming soon — check MORE → CODES in-game!
        </section>
      ) : (
        <ul>
          {wiki.codes.map((code) => (
            <li key={code}>{code}</li>
          ))}
        </ul>
      )}
      <p className="lead">This page only lists codes that are present in the live game config.</p>
    </>
  );
}
