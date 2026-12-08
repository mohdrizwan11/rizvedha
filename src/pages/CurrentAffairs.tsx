import { useMemo, useState } from "react";
import { CA_CATEGORIES, CA_EVENTS, CA_MCQS, CA_ONE_LINERS } from "../data/currentAffairs/events2026";
import { PageHead } from "../components/Layout";
import { Icon } from "../components/Icon";
import { QuizDeck } from "../components/Quiz";

export default function CurrentAffairs() {
  const [tab, setTab] = useState<"digest" | "oneliners" | "quiz">("digest");
  const [cat, setCat] = useState("all");
  const [query, setQuery] = useState("");
  const [revealAll, setRevealAll] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [quizKey, setQuizKey] = useState(0);

  const events = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CA_EVENTS.filter((e) => {
      const catOk = cat === "all" || e.category === cat;
      const qOk =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.examAngle.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [cat, query]);

  return (
    <div className="page">
      <PageHead
        eyebrow="Year-End Edition · 2025–2026"
        title="Current Affairs 2026"
        sub="Union Budget 2026–27, Income Tax Act 2025, Nobel & Padma 2026, ISRO launches, Summits & Sports Vision 2036."
        right={
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              className={`btn btn--sm${tab === "digest" ? " btn--accent" : " btn--ghost"}`}
              onClick={() => setTab("digest")}
            >
              <Icon name="BookOpen" /> Digest ({CA_EVENTS.length})
            </button>
            <button
              className={`btn btn--sm${tab === "oneliners" ? " btn--accent" : " btn--ghost"}`}
              onClick={() => setTab("oneliners")}
            >
              <Icon name="Zap" /> One-Liners ({CA_ONE_LINERS.length})
            </button>
            <button
              className={`btn btn--sm${tab === "quiz" ? " btn--accent" : " btn--ghost"}`}
              onClick={() => setTab("quiz")}
            >
              <Icon name="ListChecks" /> 2026 Quiz ({CA_MCQS.length})
            </button>
          </div>
        }
      />

      {tab === "digest" && (
        <>
          <div className="card card--pad stack" style={{ gap: 12, marginBottom: 18 }}>
            <div className="searchbar" style={{ width: "100%" }}>
              <Icon name="Search" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 2026 events (Budget, Nobel, Padma, ISRO, BRICS, Income Tax Act)..."
                style={{ width: "100%", border: 0, background: "transparent", outline: "none", color: "inherit" }}
              />
            </div>
            <div className="row wrap" style={{ gap: 6 }}>
              {CA_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  className={`chip${cat === c.id ? " chip--accent" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCat(c.id)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="stack" style={{ gap: 16 }}>
            {events.map((ev) => (
              <article key={ev.id} className="card card--pad stack" style={{ gap: 12 }}>
                <div className="row spread wrap" style={{ gap: 8 }}>
                  <span className="chip chip--accent">{ev.date} · {ev.importance}</span>
                  <span className="tiny muted">{ev.category.toUpperCase()}</span>
                </div>
                <h2 style={{ margin: 0, fontSize: "1.2rem" }}>{ev.title}</h2>
                <p style={{ margin: 0, lineHeight: 1.6 }}>{ev.summary}</p>
                <div className="fact">
                  <b>SSC Exam Angle: </b>{ev.examAngle}
                </div>
                <div className="table-wrap">
                  <table>
                    <tbody>
                      {ev.keyFacts.map(([k, v], i) => (
                        <tr key={i}>
                          <td style={{ fontWeight: 700, width: "38%" }}>{k}</td>
                          <td>{v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      {tab === "oneliners" && (
        <div className="card card--pad stack" style={{ gap: 14 }}>
          <div className="row spread wrap">
            <div>
              <div className="eyebrow">Active Recall</div>
              <h2 style={{ margin: 0 }}>Rapid-Fire 2026 One-Liners</h2>
            </div>
            <button className="btn btn--sm" onClick={() => setRevealAll((v) => !v)}>
              <Icon name={revealAll ? "EyeOff" : "Eye"} />
              {revealAll ? "Cover all" : "Reveal all"}
            </button>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            {CA_ONE_LINERS.map((item, idx) => {
              const shown = revealAll || !!revealed[idx];
              return (
                <div
                  key={idx}
                  className="fact"
                  style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}
                  onClick={() => setRevealed((r) => ({ ...r, [idx]: !r[idx] }))}
                >
                  <b>{idx + 1}. {item.q}</b>
                  <span style={{ filter: shown ? "none" : "blur(6px)", transition: "filter .15s", fontWeight: 700 }}>
                    {item.a}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === "quiz" && (
        <QuizDeck
          key={quizKey}
          questions={CA_MCQS}
          title="Current Affairs 2026"
          onRestart={() => setQuizKey((k) => k + 1)}
        />
      )}
    </div>
  );
}
