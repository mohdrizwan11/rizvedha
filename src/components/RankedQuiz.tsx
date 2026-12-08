import { useEffect, useMemo, useState } from "react";
import { Icon } from "./Icon";
import { useStore } from "../lib/store";

export type RankedQuestion = {
  id: string;
  question: string;
  options: string[];
  correct: string;
  explanation: string;
  subject: string;
  exam?: string;
};

type Props = {
  title: string;
  questions: RankedQuestion[];
  mode: "ranked" | "practice";
  minutes?: number;
  positiveMark?: number;
  negativeMark?: number;
  onExit: () => void;
  onRestart: () => void;
};

function fmtTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function estimateRank(pct: number) {
  // Deterministic SSC Tier-1/2 benchmark curve out of 1,000 test-takers
  const clamped = Math.max(0, Math.min(100, pct));
  const percentile = Math.min(99.8, Math.max(4.5, +(12 + clamped * 0.87).toFixed(1)));
  const rank = Math.max(1, Math.round(((100 - percentile) / 100) * 1000));
  const tier =
    pct >= 85
      ? "Tier-2 Topper"
      : pct >= 68
        ? "Cut-off Cleared"
        : pct >= 48
          ? "Strong Contender"
          : "Needs Revision";
  return { percentile, rank, tier };
}

export function RankedQuiz({
  title,
  questions,
  mode,
  minutes = 15,
  positiveMark = 2,
  negativeMark = 0.5,
  onExit,
  onRestart,
}: Props) {
  const { recordQuiz } = useStore();
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [marked, setMarked] = useState<Record<number, boolean>>({});
  const [visited, setVisited] = useState<Record<number, boolean>>({ 0: true });
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [elapsed, setElapsed] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | "correct" | "unattempted">("all");
  const [reviewIdx, setReviewIdx] = useState(0);

  useEffect(() => {
    if (submitted || mode !== "ranked") return;
    const t = setInterval(() => {
      setElapsed((e) => e + 1);
      setSecondsLeft((s) => {
        if (s <= 1) {
          setSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [submitted, mode]);

  useEffect(() => {
    if (submitted || mode !== "practice") return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [submitted, mode]);

  const q = questions[idx];
  const jumpTo = (nextIdx: number) => {
    setIdx(nextIdx);
    setVisited((v) => ({ ...v, [nextIdx]: true }));
  };

  const handleSelect = (opt: string) => {
    if (submitted) return;
    if (mode === "practice" && answers[idx] !== undefined) return;
    setAnswers((a) => ({ ...a, [idx]: opt }));
    if (mode === "practice") {
      recordQuiz(q.subject, opt === q.correct);
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    if (mode === "ranked") {
      questions.forEach((item, i) => {
        if (answers[i] !== undefined) {
          recordQuiz(item.subject, answers[i] === item.correct);
        }
      });
    }
    setSubmitted(true);
  };

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    const bySubj: Record<string, { total: number; correct: number }> = {};

    questions.forEach((item, i) => {
      const s = item.subject || "General";
      if (!bySubj[s]) bySubj[s] = { total: 0, correct: 0 };
      bySubj[s].total++;
      const ans = answers[i];
      if (ans === undefined) unattempted++;
      else if (ans === item.correct) {
        correct++;
        bySubj[s].correct++;
      } else {
        wrong++;
      }
    });

    const maxMarks = questions.length * positiveMark;
    const netScore = +(correct * positiveMark - wrong * negativeMark).toFixed(2);
    const pct = maxMarks > 0 ? Math.max(0, Math.round((netScore / maxMarks) * 100)) : 0;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
    const ranking = estimateRank(pct);
    return { correct, wrong, unattempted, maxMarks, netScore, pct, accuracy, bySubj, ...ranking };
  }, [questions, answers, positiveMark, negativeMark]);

  const reviewItems = useMemo(() => {
    return questions
      .map((item, i) => ({ item, i, picked: answers[i] }))
      .filter(({ item, picked }) => {
        if (reviewFilter === "wrong") return picked !== undefined && picked !== item.correct;
        if (reviewFilter === "correct") return picked === item.correct;
        if (reviewFilter === "unattempted") return picked === undefined;
        return true;
      });
  }, [questions, answers, reviewFilter]);

  if (!q) {
    return (
      <div className="card card--pad empty">
        <b>No questions match this filter</b>
        <button className="btn btn--sm" onClick={onExit}>Back</button>
      </div>
    );
  }

  if (submitted) {
    const activeRev = reviewItems[Math.min(reviewIdx, Math.max(0, reviewItems.length - 1))];
    return (
      <div className="stack" style={{ gap: 16 }}>
        <div className="row spread wrap" style={{ gap: 10 }}>
          <div>
            <div className="eyebrow">Test Ranking Scorecard · {title}</div>
            <h2 style={{ margin: 0 }}>{stats.tier}</h2>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button className="btn btn--ghost btn--sm" onClick={onExit}>
              <Icon name="ArrowLeft" /> Test Lobby
            </button>
            <button className="btn btn--accent btn--sm" onClick={onRestart}>
              <Icon name="RotateCcw" /> New Set
            </button>
          </div>
        </div>

        <div className="rank-hero">
          <div className="rank-stat">
            <b>#{stats.rank} <small style={{ fontSize: "0.95rem", opacity: 0.7 }}>/ 1,000</small></b>
            <span>Est. All-India Rank</span>
          </div>
          <div className="rank-stat">
            <b>{stats.percentile}%ile</b>
            <span>Percentile</span>
          </div>
          <div className="rank-stat">
            <b>{stats.netScore} <small style={{ fontSize: "0.95rem", opacity: 0.7 }}>/ {stats.maxMarks}</small></b>
            <span>Net Score (+{positiveMark}/-{negativeMark})</span>
          </div>
          <div className="rank-stat">
            <b>{stats.accuracy}%</b>
            <span>Accuracy · {fmtTime(elapsed)}</span>
          </div>
        </div>

        <div className="stats">
          <div className="stat"><b style={{ color: "#16a34a" }}>{stats.correct}</b><span>Correct</span></div>
          <div className="stat"><b style={{ color: "#dc2626" }}>{stats.wrong}</b><span>Wrong</span></div>
          <div className="stat"><b>{stats.unattempted}</b><span>Skipped</span></div>
          <div className="stat"><b>{stats.pct}%</b><span>Score %</span></div>
        </div>

        <div className="card card--pad stack" style={{ gap: 12 }}>
          <h3 style={{ margin: 0 }}>Subject-wise Accuracy</h3>
          <div className="bars">
            {Object.entries(stats.bySubj).map(([sub, s]) => {
              const p = s.total ? Math.round((s.correct / s.total) * 100) : 0;
              return (
                <div key={sub} className="bar-row">
                  <span style={{ fontWeight: 700, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{sub}</span>
                  <div className="bar-row__track"><i style={{ width: `${p}%` }} /></div>
                  <span style={{ textAlign: "right", fontWeight: 700 }}>{s.correct}/{s.total}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card card--pad stack" style={{ gap: 14 }}>
          <div className="row spread wrap" style={{ gap: 8 }}>
            <h3 style={{ margin: 0 }}>Solution Review (1 at a time)</h3>
            <div className="row wrap" style={{ gap: 6 }}>
              {(["all", "wrong", "correct", "unattempted"] as const).map((f) => (
                <button
                  key={f}
                  className={`chip${reviewFilter === f ? " chip--accent" : ""}`}
                  style={{ cursor: "pointer", textTransform: "capitalize" }}
                  onClick={() => { setReviewFilter(f); setReviewIdx(0); }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {activeRev ? (
            <div className="stack" style={{ gap: 10 }}>
              <div className="row spread wrap">
                <span className="chip">Q{activeRev.i + 1} · {activeRev.item.subject}</span>
                {activeRev.item.exam && <span className="chip chip--accent">{activeRev.item.exam}</span>}
              </div>
              <p className="quiz__q" style={{ fontSize: "1.12rem", margin: 0 }}>{activeRev.item.question}</p>
              <div className="quiz__opts">
                {activeRev.item.options.map((opt, oIdx) => {
                  let cls = "opt";
                  if (opt === activeRev.item.correct) cls += " correct";
                  else if (activeRev.picked === opt) cls += " wrong";
                  return (
                    <div key={oIdx} className={cls}>
                      <span className="opt__key">{String.fromCharCode(65 + oIdx)}</span>
                      <span>{opt}</span>
                    </div>
                  );
                })}
              </div>
              <div className="fact">
                <b>Answer: {activeRev.item.correct}</b> — {activeRev.item.explanation}
              </div>
              <div className="row spread">
                <button
                  className="btn btn--ghost btn--sm"
                  disabled={reviewIdx === 0}
                  onClick={() => setReviewIdx((r) => Math.max(0, r - 1))}
                >
                  <Icon name="ChevronLeft" /> Prev
                </button>
                <span className="tiny muted">{reviewIdx + 1} / {reviewItems.length}</span>
                <button
                  className="btn btn--sm"
                  disabled={reviewIdx + 1 >= reviewItems.length}
                  onClick={() => setReviewIdx((r) => r + 1)}
                >
                  Next <Icon name="ChevronRight" />
                </button>
              </div>
            </div>
          ) : (
            <div className="empty">No questions in this filter.</div>
          )}
        </div>
      </div>
    );
  }

  const userPick = answers[idx];
  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.values(marked).filter(Boolean).length;

  return (
    <div className="cbt-shell">
      {/* Main single-question stage */}
      <div className="card card--pad stack" style={{ gap: 16 }}>
        <div className="row spread wrap" style={{ gap: 8 }}>
          <div className="row wrap" style={{ gap: 6 }}>
            <button className="btn btn--ghost btn--sm" onClick={onExit}>
              <Icon name="ArrowLeft" /> Exit
            </button>
            <span className="chip chip--accent">Q {idx + 1} / {questions.length}</span>
            <span className="chip">{q.subject}</span>
            {q.exam && <span className="chip">{q.exam}</span>}
          </div>

          <div className="row wrap" style={{ gap: 8 }}>
            {mode === "ranked" ? (
              <span className="chip chip--accent">
                <Icon name="Timer" /> {fmtTime(secondsLeft)} · +{positiveMark}/-{negativeMark}
              </span>
            ) : (
              <span className="chip"><Icon name="Clock" /> {fmtTime(elapsed)}</span>
            )}
            <button className="btn btn--accent btn--sm" onClick={handleSubmit}>
              Submit Test
            </button>
          </div>
        </div>

        <div className="quiz__bar">
          <i style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
        </div>

        <p className="quiz__q" style={{ margin: "4px 0" }}>{q.question}</p>

        <div className="quiz__opts">
          {q.options.map((opt, oIdx) => {
            let cls = "opt";
            if (mode === "practice" && userPick !== undefined) {
              if (opt === q.correct) cls += " correct";
              else if (userPick === opt) cls += " wrong";
            } else if (userPick === opt) {
              cls += " selected";
            }
            return (
              <button
                key={oIdx}
                className={cls}
                disabled={mode === "practice" && userPick !== undefined}
                onClick={() => handleSelect(opt)}
              >
                <span className="opt__key">{String.fromCharCode(65 + oIdx)}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {mode === "practice" && userPick !== undefined && (
          <div className="fact">
            <b>{userPick === q.correct ? "Correct!" : `Answer: ${q.correct}`}</b> — {q.explanation}
          </div>
        )}

        <div className="row spread wrap" style={{ gap: 8, paddingTop: 6, borderTop: "1px solid var(--line)" }}>
          <div className="row wrap" style={{ gap: 6 }}>
            <button
              className="btn btn--ghost btn--sm"
              disabled={idx === 0}
              onClick={() => jumpTo(idx - 1)}
            >
              <Icon name="ChevronLeft" /> Prev
            </button>
            {mode === "ranked" && (
              <>
                <button
                  className="btn btn--ghost btn--sm"
                  onClick={() => {
                    setAnswers((a) => {
                      const n = { ...a };
                      delete n[idx];
                      return n;
                    });
                  }}
                >
                  Clear
                </button>
                <button
                  className="btn btn--ghost btn--sm"
                  onClick={() => {
                    setMarked((m) => ({ ...m, [idx]: !m[idx] }));
                    if (idx + 1 < questions.length) jumpTo(idx + 1);
                  }}
                >
                  <Icon name="Bookmark" /> {marked[idx] ? "Unmark" : "Review & Next"}
                </button>
              </>
            )}
          </div>

          {idx + 1 < questions.length ? (
            <button className="btn btn--accent btn--sm" onClick={() => jumpTo(idx + 1)}>
              Save &amp; Next <Icon name="ChevronRight" />
            </button>
          ) : (
            <button className="btn btn--accent btn--sm" onClick={handleSubmit}>
              Finish &amp; Rank <Icon name="Trophy" />
            </button>
          )}
        </div>
      </div>

      {/* Right Question Palette */}
      <aside className="cbt-palette">
        <div className="row spread">
          <b style={{ fontSize: ".9rem" }}>Question Palette</b>
          <span className="tiny muted">{answeredCount}/{questions.length} done</span>
        </div>

        <div className="cbt-grid">
          {questions.map((_, i) => {
            const isAns = answers[i] !== undefined;
            const isMark = !!marked[i];
            const isVis = !!visited[i];
            let cls = "cbt-num";
            if (isMark) cls += " is-marked";
            else if (isAns) cls += " is-answered";
            else if (isVis) cls += " is-visited";
            if (i === idx) cls += " is-current";
            return (
              <button key={i} className={cls} onClick={() => jumpTo(i)}>
                {i + 1}
              </button>
            );
          })}
        </div>

        <div className="stack tiny muted" style={{ gap: 4, borderTop: "1px solid var(--line)", paddingTop: 10 }}>
          <span>Green: Answered ({answeredCount})</span>
          <span>Purple: Marked for Review ({markedCount})</span>
          <span>Amber: Visited / Skipped</span>
        </div>

        <button className="btn btn--accent" style={{ width: "100%" }} onClick={handleSubmit}>
          Submit &amp; See Rank
        </button>
      </aside>
    </div>
  );
}
