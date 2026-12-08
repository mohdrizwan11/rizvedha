import { useMemo, useState } from "react";
import { CA_CATEGORIES, CA_EVENTS, CA_MCQS, CA_ONE_LINERS } from "../data/currentAffairs/events2026";
import { PageHead } from "../components/Layout";
import { Icon } from "../components/Icon";
import { RankedQuiz, type RankedQuestion } from "../components/RankedQuiz";

const CA_RANKED_QS: RankedQuestion[] = CA_MCQS.map((q, i) => ({
  id: `ca-2026-${i}`,
  question: q.q,
  options: q.options,
  correct: q.answer,
  explanation: q.source,
  subject: q.subject,
  exam: "Year-End 2026",
}));

export default function CurrentAffairs() {
  const [tab, setTab] = useState<"briefs" | "cards" | "quiz">("briefs");
  const [cat, setCat] = useState("all");
  const [briefIdx, setBriefIdx] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [quizMode, setQuizMode] = useState<"ranked" | "practice">("ranked");
  const [quizKey, setQuizKey] = useState(0);

  const filtered = useMemo(() => {
    return CA_EVENTS.filter((e) => cat === "all" || e.category === cat);
  }, [cat]);

  const currentBrief = filtered[Math.min(briefIdx, Math.max(0, filtered.length - 1))];
  const currentCard = CA_ONE_LINERS[cardIdx];

  return (
    <div className="page">
      <PageHead
        eyebrow="Year-End Edition · 2025–2026"
        title="Current Affairs 2026"
        sub="Structured by exam pillar: read 1 brief at a time, flip rapid flashcards, or take the Ranked 2026 Mock Test."
        right={
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              className={`btn btn--sm${tab === "briefs" ? " btn--accent" : " btn--ghost"}`}
              onClick={() => setTab("briefs")}
            >
              <Icon name="BookOpen" /> Topic Briefs ({CA_EVENTS.length})
            </button>
            <button
              className={`btn btn--sm${tab === "cards" ? " btn--accent" : " btn--ghost"}`}
              onClick={() => setTab("cards")}
            >
              <Icon name="Layers" /> Flashcards ({CA_ONE_LINERS.length})
            </button>
            <button
              className={`btn btn--sm${tab === "quiz" ? " btn--accent" : " btn--ghost"}`}
              onClick={() => setTab("quiz")}
            >
              <Icon name="Trophy" /> Ranked Quiz ({CA_MCQS.length})
            </button>
          </div>
        }
      />

      {/* TAB 1: ORGANIZED TOPIC BRIEFS (1 CARD AT A TIME, ZERO LONG SCROLL) */}
      {tab === "briefs" && (
        <div className="stack" style={{ gap: 14 }}>
          <div className="row wrap" style={{ gap: 6 }}>
            {CA_CATEGORIES.map((c) => (
              <button
                key={c.id}
                className={`chip${cat === c.id ? " chip--accent" : ""}`}
                style={{ cursor: "pointer" }}
                onClick={() => {
                  setCat(c.id);
                  setBriefIdx(0);
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="row wrap" style={{ gap: 6 }}>
            {filtered.map((ev, i) => (
              <button
                key={ev.id}
                className={`cbt-num${i === briefIdx ? " is-current is-answered" : ""}`}
                style={{ width: "auto", padding: "0 10px" }}
                onClick={() => setBriefIdx(i)}
              >
                {i + 1}. {ev.date}
              </button>
            ))}
          </div>

          {currentBrief && (
            <article className="card card--pad stack" style={{ gap: 14 }}>
              <div className="row spread wrap" style={{ gap: 8 }}>
                <span className="chip chip--accent">
                  {currentBrief.date} · {currentBrief.importance}
                </span>
                <span className="tiny muted">
                  Brief {briefIdx + 1} of {filtered.length}
                </span>
              </div>

              <h2 style={{ margin: 0 }}>{currentBrief.title}</h2>
              <p style={{ margin: 0, lineHeight: 1.6 }}>{currentBrief.summary}</p>

              <div className="fact">
                <b>SSC Exam Angle: </b>{currentBrief.examAngle}
              </div>

              <div className="table-wrap">
                <table>
                  <tbody>
                    {currentBrief.keyFacts.map(([k, v], i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 700, width: "36%" }}>{k}</td>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="row spread" style={{ paddingTop: 6, borderTop: "1px solid var(--line)" }}>
                <button
                  className="btn btn--ghost btn--sm"
                  disabled={briefIdx === 0}
                  onClick={() => setBriefIdx((i) => Math.max(0, i - 1))}
                >
                  <Icon name="ChevronLeft" /> Previous Brief
                </button>
                <button
                  className="btn btn--sm"
                  onClick={() => setTab("quiz")}
                >
                  Test Yourself in Quiz <Icon name="Trophy" />
                </button>
                <button
                  className="btn btn--accent btn--sm"
                  disabled={briefIdx + 1 >= filtered.length}
                  onClick={() => setBriefIdx((i) => i + 1)}
                >
                  Next Brief <Icon name="ChevronRight" />
                </button>
              </div>
            </article>
          )}
        </div>
      )}

      {/* TAB 2: RAPID ONE-LINER FLASHCARDS (1 AT A TIME) */}
      {tab === "cards" && currentCard && (
        <div className="stack" style={{ gap: 14 }}>
          <div className="row spread">
            <div>
              <div className="eyebrow">Active Recall · 2026 Rapid Deck</div>
              <h2 style={{ margin: 0 }}>Tap card to reveal answer</h2>
            </div>
            <span className="chip chip--accent">{cardIdx + 1} / {CA_ONE_LINERS.length}</span>
          </div>

          <div className="flash-wrap">
            <div className={`flash${flipped ? " flipped" : ""}`} onClick={() => setFlipped((f) => !f)}>
              <div className="flash__face">
                <div className="flash__label">Year-End 2026 Prompt</div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem" }}>{currentCard.q}</p>
                <div className="tiny muted" style={{ marginTop: "auto" }}>
                  <Icon name="Eye" size={13} /> Tap to flip
                </div>
              </div>
              <div className="flash__face flash__face--back">
                <div className="flash__label">Verified Answer</div>
                <p style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 800, color: "var(--accent)" }}>
                  {currentCard.a}
                </p>
                <div className="tiny muted">{currentCard.q}</div>
              </div>
            </div>
          </div>

          <div className="row" style={{ justifyContent: "center", gap: 10 }}>
            <button
              className="btn btn--ghost btn--sm"
              disabled={cardIdx === 0}
              onClick={() => { setCardIdx((i) => Math.max(0, i - 1)); setFlipped(false); }}
            >
              <Icon name="ChevronLeft" /> Prev
            </button>
            <button
              className="btn btn--accent btn--sm"
              onClick={() => { setFlipped(false); setCardIdx((i) => (i + 1) % CA_ONE_LINERS.length); }}
            >
              Next Card <Icon name="ChevronRight" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: RANKED 2026 QUIZ (CBT + PERCENTILE RANKING) */}
      {tab === "quiz" && (
        <div className="stack" style={{ gap: 12 }}>
          <div className="row spread wrap">
            <span className="tiny muted">Switch quiz mode:</span>
            <div className="row" style={{ gap: 6 }}>
              <button
                className={`chip${quizMode === "ranked" ? " chip--accent" : ""}`}
                style={{ cursor: "pointer" }}
                onClick={() => { setQuizMode("ranked"); setQuizKey((k) => k + 1); }}
              >
                Ranked CBT (+2 / -0.5)
              </button>
              <button
                className={`chip${quizMode === "practice" ? " chip--accent" : ""}`}
                style={{ cursor: "pointer" }}
                onClick={() => { setQuizMode("practice"); setQuizKey((k) => k + 1); }}
              >
                Instant Check
              </button>
            </div>
          </div>
          <RankedQuiz
            key={`${quizMode}-${quizKey}`}
            title="Current Affairs 2026"
            questions={CA_RANKED_QS}
            mode={quizMode}
            minutes={8}
            onExit={() => setTab("briefs")}
            onRestart={() => setQuizKey((k) => k + 1)}
          />
        </div>
      )}
    </div>
  );
}
