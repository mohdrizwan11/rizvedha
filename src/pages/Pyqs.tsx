import { useMemo, useState } from "react";
import littleBoyBank from "../data/pyqs/littleBoyBank.json";
import { PageHead } from "../components/Layout";
import { Icon } from "../components/Icon";
import { QuizDeck } from "../components/Quiz";
import { useStore } from "../lib/store";
import type { Question } from "../lib/content";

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
  const { recordQuiz } = useStore();
  const [subject, setSubject] = useState("All");
  const [exam, setExam] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [sprint, setSprint] = useState<Question[] | null>(null);
  const [sprintKey, setSprintKey] = useState(0);

  const filtered = useMemo(() => {
    const qLower = query.trim().toLowerCase();
    return ALL_PYQS.filter((item) => {
      const subOk = subject === "All" || item.subject === subject;
      const exOk = exam === "All" || (item.exam || "").toUpperCase().includes(exam);
      const txtOk =
        !qLower ||
        item.question.toLowerCase().includes(qLower) ||
        (item.exam || "").toLowerCase().includes(qLower) ||
        item.explanation.toLowerCase().includes(qLower);
      return subOk && exOk && txtOk;
    });
  }, [subject, exam, query]);

  const startSprint = () => {
    const pool = filtered.length >= 5 ? filtered : ALL_PYQS;
    const chosen = [...pool]
      .sort(() => Math.random() - 0.5)
      .slice(0, 20)
      .map((item) => ({
        q: `[${item.exam}] ${item.question}`,
        options: item.options,
        answer: item.correct,
        source: `${item.explanation} (${item.exam})`,
        subject: item.subject,
      }));
    setSprintKey((k) => k + 1);
    setSprint(chosen);
  };

  if (sprint) {
    return (
      <div className="page">
        <div className="row spread" style={{ marginBottom: 16 }}>
          <button className="btn btn--ghost btn--sm" onClick={() => setSprint(null)}>
            <Icon name="ArrowLeft" /> Back to PYQ Bank
          </button>
          <span className="chip chip--accent">{subject} · {sprint.length} PYQs</span>
        </div>
        <QuizDeck
          key={sprintKey}
          questions={sprint}
          title={`Little Boy PYQ Sprint (${subject})`}
          onRestart={startSprint}
        />
      </div>
    );
  }

  const pageSize = 15;
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const slice = filtered.slice(page * pageSize, (page + 1) * pageSize);

  return (
    <div className="page">
      <PageHead
        eyebrow="Parmar SSC Little Boy · Real Exam Archive"
        title={`PYQ Arena (${ALL_PYQS.length} Questions)`}
        sub="Real SSC CGL, CHSL, CPO, MTS, NDA & CDS previous year questions with verified answers and solutions."
        right={
          <button className="btn btn--accent" onClick={startSprint}>
            <Icon name="Zap" /> Start 20-Q PYQ Sprint
          </button>
        }
      />

      <div className="card card--pad stack" style={{ gap: 12, marginBottom: 18 }}>
        <div className="searchbar" style={{ width: "100%" }}>
          <Icon name="Search" />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(0);
            }}
            placeholder="Search PYQs (e.g., Ashoka, Solar System, Article 32, CGL 2024)..."
            style={{ width: "100%", border: 0, background: "transparent", outline: "none", color: "inherit" }}
          />
        </div>

        <div className="row wrap" style={{ gap: 6 }}>
          {SUBJECTS_LIST.map((s) => (
            <button
              key={s}
              className={`chip${subject === s ? " chip--accent" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => {
                setSubject(s);
                setPage(0);
              }}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="row wrap" style={{ gap: 6 }}>
          {EXAMS_LIST.map((ex) => (
            <button
              key={ex}
              className={`chip${exam === ex ? " chip--accent" : ""}`}
              style={{ cursor: "pointer" }}
              onClick={() => {
                setExam(ex);
                setPage(0);
              }}
            >
              {ex === "All" ? "All Exams" : ex}
            </button>
          ))}
          <span className="tiny muted" style={{ marginLeft: "auto" }}>
            Showing {filtered.length} matching PYQs
          </span>
        </div>
      </div>

      <div className="stack" style={{ gap: 14 }}>
        {slice.map((item, idx) => {
          const userPick = picked[item.id];
          return (
            <div key={item.id} className="card card--pad stack" style={{ gap: 12 }}>
              <div className="row spread wrap" style={{ gap: 8 }}>
                <span className="chip">
                  Q{page * pageSize + idx + 1} · {item.subject}
                </span>
                <span className="chip chip--accent">{item.exam}</span>
              </div>
              <p className="quiz__q" style={{ margin: 0 }}>{item.question}</p>
              <div className="quiz__opts">
                {item.options.map((opt, oIdx) => {
                  let cls = "opt";
                  if (userPick !== undefined) {
                    if (opt === item.correct) cls += " ok";
                    else if (userPick === opt) cls += " bad";
                  }
                  return (
                    <button
                      key={oIdx}
                      className={cls}
                      disabled={userPick !== undefined}
                      onClick={() => {
                        setPicked((p) => ({ ...p, [item.id]: opt }));
                        recordQuiz(item.subject, opt === item.correct);
                      }}
                    >
                      <span className="opt__k">{String.fromCharCode(65 + oIdx)}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
              {userPick !== undefined && (
                <div className="fact" style={{ fontSize: ".88rem" }}>
                  <b>{userPick === item.correct ? "Correct (+XP)" : `Answer: ${item.correct}`}</b> — {item.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {pageCount > 1 && (
        <div className="row spread" style={{ marginTop: 18 }}>
          <button
            className="btn btn--ghost btn--sm"
            disabled={page === 0}
            onClick={() => setPage((p) => Math.max(0, p - 1))}
          >
            <Icon name="ChevronLeft" /> Previous 15
          </button>
          <span className="tiny muted">Page {page + 1} of {pageCount}</span>
          <button
            className="btn btn--sm"
            disabled={page + 1 >= pageCount}
            onClick={() => setPage((p) => p + 1)}
          >
            Next 15 <Icon name="ChevronRight" />
          </button>
        </div>
      )}
    </div>
  );
}
