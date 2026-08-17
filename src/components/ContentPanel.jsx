import { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { doc, setDoc, arrayUnion } from "firebase/firestore";

export default function ContentPanel({
  open,
  chapter,
  onClose,
  onNextChapter,
  onCompleteChapter
}) {
  const [mode, setMode] = useState("content");
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [showReview, setShowReview] = useState(false);

  useEffect(() => {
    if (chapter) {
      setMode("content");
      setAnswers({});
      setResult(null);
      setShowReview(false);

      const user = auth.currentUser;
      if (user) {
        setDoc(
          doc(db, "os_progress", user.uid),
          {
            openedChapters: arrayUnion(Number(chapter.order)),
            lastOpened: Number(chapter.order),
          },
          { merge: true }
        );
      }
    }
  }, [chapter]);

  if (!chapter) return null;

  // ================= OPEN QUIZ =================
  const handleStartQuiz = () => {
    setMode("quiz");
  };

  // ================= QUIZ DATA =================
const quizzes = {
  1: [
    {
      question: "What is an Operating System?",
      options: ["Hardware", "System Software", "Application Software", "CPU"],
      answer: 1,
      explanation: "Operating System is system software."
    },
    {
      question: "OS works as?",
      options: ["Compiler", "Interface", "Hardware", "Language"],
      answer: 1,
      explanation: "OS acts as interface between user and hardware."
    },
    {
      question: "Which is an example of OS?",
      options: ["Windows", "Mouse", "Keyboard", "Monitor"],
      answer: 0,
      explanation: "Windows is an Operating System."
    },
    {
      question: "Kernel is?",
      options: ["Application", "Core of OS", "Hardware", "File"],
      answer: 1,
      explanation: "Kernel is the core part of OS."
    },
    {
      question: "OS manages?",
      options: ["CPU", "Memory", "Files", "All"],
      answer: 3,
      explanation: "OS manages all system resources."
    },
    {
      question: "Process is?",
      options: ["Program", "Program in execution", "File", "Memory"],
      answer: 1,
      explanation: "Process = program in execution."
    },
    {
      question: "Scheduler does?",
      options: ["Memory allocation", "CPU allocation", "File handling", "Input"],
      answer: 1,
      explanation: "Scheduler allocates CPU to processes."
    },
    {
      question: "Deadlock means?",
      options: ["Error", "Waiting forever", "Crash", "Restart"],
      answer: 1,
      explanation: "Deadlock is infinite waiting state."
    },
    {
      question: "RAM is?",
      options: ["Secondary memory", "Primary memory", "Disk", "File"],
      answer: 1,
      explanation: "RAM is primary memory."
    },
    {
      question: "Types of OS?",
      options: ["Batch", "Real-time", "Distributed", "All"],
      answer: 3,
      explanation: "All are types of OS."
    }
  ]
};

  const quiz = quizzes[chapter.order];

  // ================= SUBMIT QUIZ =================
  const handleSubmitQuiz = async () => {
    let score = 0;

    quiz.forEach((q, i) => {
      if (answers[i] === q.answer) score++;
    });

    setResult(`🎯 Score: ${score} / ${quiz.length}`);
    setShowReview(true);

    const user = auth.currentUser;

    if (user) {
      // SAVE SCORE
      await setDoc(
        doc(db, "os_progress", user.uid),
        {
          quizScores: {
            [chapter.order]: score,
          },
        },
        { merge: true }
      );

      // MARK COMPLETE
      await setDoc(
        doc(db, "os_progress", user.uid),
        {
          completed: arrayUnion(Number(chapter.order)),
          lastCompleted: Number(chapter.order),
        },
        { merge: true }
      );
    }

    // UPDATE UI (tick + unlock next)
    onCompleteChapter && onCompleteChapter(chapter.order);
  };

  return (
    <div className={`content-panel ${open ? "active" : ""}`}>

      {/* BACKGROUND */}
      <div className="panel-bg"></div>

      {/* HEADER */}
      <div className="content-header">
        <h3>{chapter.title}</h3>
        <button className="close-btn" onClick={onClose}>✖</button>
      </div>

      {/* BODY */}
      <div className="content-body glass">

        {/* CONTENT */}
        {mode === "content" && (
          <div className="chapter-card-content">
            <h1>{chapter.title}</h1>

            {chapter.content?.map((sec, i) => (
              <div key={i} className="chapter-section">
                <h3>{i + 1}. {sec.heading}</h3>
                <p>{sec.text}</p>
              </div>
            ))}

            <button className="open-btn" onClick={handleStartQuiz}>
              Take Quiz 💡
            </button>
          </div>
        )}

        {/* QUIZ */}
        {mode === "quiz" && quiz && (
          <div>
            <h2>Chapter {chapter.order} Quiz</h2>

            {quiz.map((q, i) => (
              <div key={i} className="quiz-box">
                <h3>{i + 1}. {q.question}</h3>

                {q.options.map((opt, j) => (
                  <label key={j} className="quiz-option">
                    <input
                      type="radio"
                      name={`q${i}`}
                      onChange={() =>
                        setAnswers({ ...answers, [i]: j })
                      }
                    />
                    {opt}
                  </label>
                ))}

                {showReview && (
                  <p
                    style={{
                      color: answers[i] === q.answer ? "green" : "red",
                    }}
                  >
                    {answers[i] === q.answer
                      ? "✅ Correct"
                      : `❌ Correct: ${q.options[q.answer]}`}
                    <br />
                    <small>{q.explanation}</small>
                  </p>
                )}
              </div>
            ))}

            {!showReview && (
              <button className="submit-btn" onClick={handleSubmitQuiz}>
                SUBMIT
              </button>
            )}

            {result && <h3>{result}</h3>}

            {showReview && (
              <div style={{ marginTop: 20 }}>
                <button
                  className="open-btn"
                  onClick={() => onNextChapter(chapter.order)}
                >
                  Continue {"→"}
                </button>

                <button onClick={onClose} style={{ marginLeft: 10 }}>
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}