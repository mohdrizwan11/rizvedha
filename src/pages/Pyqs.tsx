import { useMemo, useState } from "react";
import littleBoyBank from "../data/pyqs/littleBoyBank.json";
import { PageHead } from "../components/Layout";
import { Icon } from "../components/Icon";
import { RankedQuiz, type RankedQuestion } from "../components/RankedQuiz";

type LittleBoyQ = {
  id: string;
  source: string;
  subject: string;
  exam: string;
  question: string;
  options: string[];
  correct: string;
  explanation: string;
};

const ALL_PYQS = (littleBoyBank.questions || []) as LittleBoyQ[];
const SUBJECTS_LIST = [
  "All",
  "Geography",
  "History",
  "Indian Polity & Constitution",
  "Economics",
  "General Science",
  "Static GK & Culture",
];
const EXAMS_LIST = ["All", "CGL", "CHSL", "CPO", "MTS", "NDA", "CDS"];

export default function Pyqs() {
  const [subject, setSubject] = useState("All");
  const [exam, setExam] = useState("All");
  const [count, setCount] = useState(25);
  const [mode, setMode] = useState<"ranked" | "practice">("ranked");
  const [session, setSession] = useState<{ questions: RankedQuestion[]; key: number; label: string; mode: "ranked" | "practice" } | null>(null);

  const filtered = useMemo(() => {
    return ALL_PYQS.filter((item) => {
      const subOk = subject === "All" || item.subject === subject;
      const exOk = exam === "All" || (item.exam || "").toUpperCase().includes(exam);
      return subOk && exOk;
    });
  }, [subject, exam]);

  const startTest = (overrideSubj?: string, overrideCount?: number, overrideMode?: "ranked" | "practice") => {
    const s = overrideSubj ?? subject;
    const m = overrideMode ?? mode;
    const pool = ALL_PYQS.filter((item) => {
      const subOk = s === "All" || item.subject === s;
      const exOk = exam === "All" || (item.exam || "").toUpperCase().includes(exam);
      return subOk && exOk;
    });
    const base = pool.length > 0 ? pool : ALL_PYQS;
    const n = overrideCount ?? count;
    const chosen = [...base]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(n, base.length))
      .map((q) => ({
        id: q.id,
        question: q.question,
        options: q.options,
        correct: q.correct,
        explanation: q.explanation,
        subject: q.subject,
        exam: q.exam,
      }));
    setSession((prev) => ({
      questions: chosen,
      key: (prev?.key || 0) + 1,
      label: `${s} PYQ ${m === "ranked" ? "Ranked Test" : "Practice"}`,
      mode: m,
    }));
  };

  if (session) {
    return (
      <div className="page">
        <RankedQuiz
          key={session.key}
          title={session.label}
          questions={session.questions}
          mode={session.mode}
          minutes={Math.max(5, Math.ceil(session.questions.length * 0.6))}
          onExit={() => setSession(null)}
          onRestart={() => startTest(subject, session.questions.length, session.mode)}
        />
      </div>
    );
  }

  return (
    <div className="page">
      <PageHead
        eyebrow="Parmar SSC Little Boy · CBT Test Engine"
        title={`PYQ Ranked Arena (${ALL_PYQS.length} PYQs)`}
        sub="Solve real SSC CGL, CHSL, CPO, MTS & Defence PYQs one question at a time with timer, question palette, and All-India Rank."
        right={
          <button className="btn btn--accent" onClick={() => startTest()}>
            <Icon name="Trophy" /> Start {Math.min(count, Math.max(1, filtered.length))}-Q {mode === "ranked" ? "Ranked Test" : "Practice"}
          </button>
        }
      />

      {/* Quick-launch presets */}
      <div className="game-grid" style={{ marginBottom: 18 }}>
        <button
          className="game-card"
          style={{ background: "linear-gradient(140deg,#0f172a,#0e7490 80%)", textAlign: "left", border: 0, cursor: "pointer" }}
          onClick={() => startTest("All", 25, "ranked")}
        >
          <div className="game-card__icon"><Icon name="Trophy" /></div>
          <b>SSC CGL 25-Q Ranked Mock</b>
          <span>15 mins · +2.0 / -0.5 marking · Percentile &amp; Rank</span>
        </button>

        <button
          className="game-card"
          style={{ background: "linear-gradient(140deg,#b45309,#ea580c 80%)", textAlign: "left", border: 0, cursor: "pointer" }}
          onClick={() => startTest("Geography", 20, "ranked")}
        >
          <div className="game-card__icon"><Icon name="Globe2" /></div>
          <b>Geography PYQ Test</b>
          <span>Solar System, Earth, Rivers, Passes &amp; Soils</span>
        </button>

        <button
          className="game-card"
          style={{ background: "linear-gradient(140deg,#4338ca,#7c3aed 80%)", textAlign: "left", border: 0, cursor: "pointer" }}
          onClick={() => startTest("History", 20, "ranked")}
        >
          <div className="game-card__icon"><Icon name="Landmark" /></div>
          <b>History PYQ Test</b>
          <span>Ancient, Medieval &amp; Freedom Struggle</span>
        </button>

        <button
          className="game-card"
          style={{ background: "linear-gradient(140deg,#15803d,#059669 80%)", textAlign: "left", border: 0, cursor: "pointer" }}
          onClick={() => startTest("All", 15, "practice")}
        >
          <div className="game-card__icon"><Icon name="Zap" /></div>
          <b>Instant Practice Mode</b>
          <span>15 PYQs · Immediate answer &amp; solution</span>
        </button>
      </div>

      {/* Custom Test Builder */}
      <div className="card card--pad stack" style={{ gap: 16 }}>
        <div className="row spread wrap">
          <div>
            <div className="eyebrow">Custom Test Builder</div>
            <h2 style={{ margin: 0 }}>Configure Your PYQ Test</h2>
          </div>
          <span className="chip chip--accent">{filtered.length} PYQs available</span>
        </div>

        <div className="stack" style={{ gap: 6 }}>
          <span className="tiny muted" style={{ fontWeight: 700 }}>1. SUBJECT</span>
          <div className="row wrap" style={{ gap: 6 }}>
            {SUBJECTS_LIST.map((s) => {
              const c = s === "All" ? ALL_PYQS.length : ALL_PYQS.filter((x) => x.subject === s).length;
              return (
                <button
                  key={s}
                  className={`chip${subject === s ? " chip--accent" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setSubject(s)}
                >
                  {s} ({c})
                </button>
              );
            })}
          </div>
        </div>

        <div className="stack" style={{ gap: 6 }}>
          <span className="tiny muted" style={{ fontWeight: 700 }}>2. EXAM FILTER</span>
          <div className="row wrap" style={{ gap: 6 }}>
            {EXAMS_LIST.map((ex) => (
              <button
                key={ex}
                className={`chip${exam === ex ? " chip--accent" : ""}`}
                style={{ cursor: "pointer" }}
                onClick={() => setExam(ex)}
              >
                {ex === "All" ? "All Exams" : ex}
              </button>
            ))}
          </div>
        </div>

        <div className="row wrap" style={{ gap: 18 }}>
          <div className="stack" style={{ gap: 6 }}>
            <span className="tiny muted" style={{ fontWeight: 700 }}>3. QUESTIONS</span>
            <div className="row" style={{ gap: 6 }}>
              {[10, 25, 50, 100].map((n) => (
                <button
                  key={n}
                  className={`chip${count === n ? " chip--accent" : ""}`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setCount(n)}
                >
                  {n} Qs
                </button>
              ))}
            </div>
          </div>

          <div className="stack" style={{ gap: 6 }}>
            <span className="tiny muted" style={{ fontWeight: 700 }}>4. MODE</span>
            <div className="row" style={{ gap: 6 }}>
              <button
                className={`chip${mode === "ranked" ? " chip--accent" : ""}`}
                style={{ cursor: "pointer" }}
                onClick={() => setMode("ranked")}
              >
                Ranked CBT (+2 / -0.5)
              </button>
              <button
                className={`chip${mode === "practice" ? " chip--accent" : ""}`}
                style={{ cursor: "pointer" }}
                onClick={() => setMode("practice")}
              >
                Instant Check
              </button>
            </div>
          </div>
        </div>

        <div className="row spread wrap" style={{ paddingTop: 10, borderTop: "1px solid var(--line)" }}>
          <span className="tiny muted">
            Single-question CBT view with question palette &amp; All-India percentile ranking.
          </span>
          <button className="btn btn--accent" disabled={filtered.length === 0} onClick={() => startTest()}>
            Launch Quiz ({Math.min(count, filtered.length)} Qs) <Icon name="ArrowRight" />
          </button>
        </div>
      </div>
    </div>
  );
}
