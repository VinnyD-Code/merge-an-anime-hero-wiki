import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { searchWiki } from "../lib/wiki";

export function SearchBox({ placeholder = "Search heroes, skills, stages…" }: { placeholder?: string }) {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchWiki(query), [query]);

  return (
    <div>
      <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          aria-label="Search the wiki"
        />
      </form>
      {query.trim() && (
        <ul className="results panel">
          {hits.length === 0 && <li className="muted" style={{ padding: 10 }}>No matches.</li>}
          {hits.map((hit) => (
            <li key={`${hit.kind}-${hit.href}-${hit.title}`}>
              <Link to={hit.href}>
                {hit.title}
                <small>
                  {hit.kind} · {hit.detail}
                </small>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
