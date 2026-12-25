import type { ReactNode } from "react";
import { Link } from "react-router-dom";

/** Breadcrumbs, title, and an optional "On this page" sidebar. */
export function Page({ title, crumbs = [], intro, toc, children }: {
  title: string;
  crumbs?: { to: string; label: string }[];
  intro?: ReactNode;
  toc?: { id: string; label: string }[];
  children: ReactNode;
}) {
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        {crumbs.map((c) => (
          <span key={c.to}>
            <Link to={c.to}>{c.label}</Link>
          </span>
        ))}
        <span aria-current="page">{title}</span>
      </nav>
      <h1>{title}</h1>
      {intro && <p className="intro">{intro}</p>}
      {toc ? (
        <div className="with-toc">
          <nav className="toc" aria-label="On this page">
            <b>On this page</b>
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`}>
                {t.label}
              </a>
            ))}
          </nav>
          <div>{children}</div>
        </div>
      ) : (
        children
      )}
    </>
  );
}
