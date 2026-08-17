import { useEffect, useState } from "react";

import { db, auth } from "../firebase.js";
import {
  collection,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";

import Navbar from "../components/Navbar";
import ProgressBar from "../components/ProgressBar";
import ChapterCard from "../components/ChapterCard";
import ContentPanel from "../components/ContentPanel";
import SearchBar from "../components/SearchBar";

import "../styles/os.css";

export default function OSPage() {
  const [chapters, setChapters] = useState([]);
  const [completed, setCompleted] = useState([]);
  const [selectedChapter, setSelectedChapter] = useState(null);
  const [openPanel, setOpenPanel] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    let completedData = [];

    await new Promise((resolve) => {
      onAuthStateChanged(auth, async (user) => {
        if (user) {
          const snap = await getDoc(doc(db, "os_progress", user.uid));
          if (snap.exists()) {
            completedData = snap.data().completed || [];
          }
        }
        resolve();
      });
    });

    const snap = await getDocs(collection(db, "os_chapters"));
    const data = snap.docs.map((doc) => doc.data());

    data.sort((a, b) => a.order - b.order);

    setChapters(data);
    setCompleted(completedData);
  };

  // ✅ OPEN CHAPTER
  const handleOpen = (chapter) => {
    setSelectedChapter(chapter);
    setOpenPanel(true);
  };

  // ✅ NEXT CHAPTER (🔥 FIXED)
  const handleNextChapter = (currentOrder) => {
    const next = chapters.find((ch) => ch.order === currentOrder + 1);

    if (next) {
      setSelectedChapter(next);
      setOpenPanel(true);
    } else {
      alert("🎉 All chapters completed!");
      setOpenPanel(false);
    }
  };

  // ✅ UPDATE COMPLETED (🔥 IMPORTANT)
  const handleCompleteChapter = (order) => {
    setCompleted((prev) => [...new Set([...prev, order])]);
  };

  // ✅ SEARCH FILTER
  const filteredChapters = chapters.filter((ch) =>
    ch.title.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ PROGRESS
  const progress =
    chapters.length === 0
      ? 0
      : Math.round((completed.length / chapters.length) * 100);

  return (
    <>
      <Navbar />

      {/* 🔥 TOP SECTION (SHIFTABLE) */}
      <div className={`top-section ${openPanel ? "shift" : ""}`}>
        <SearchBar search={search} setSearch={setSearch} />
        <ProgressBar percent={progress} />
      </div>

      <div className="split-layout">
        {/* LEFT SIDE */}
        <div className={`left-side ${openPanel ? "shrink" : ""}`}>
          <div className="container">
            <h2 className="title">Operating System</h2>

            <div className="chapter-list">
              {filteredChapters.map((ch) => {
                const unlocked =
                  ch.order === 1 || completed.includes(ch.order - 1);

                return (
                  <ChapterCard
                    key={ch.order}
                    chapter={ch}
                    unlocked={unlocked}
                    onOpen={handleOpen}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <ContentPanel
          open={openPanel}
          chapter={selectedChapter}
          onClose={() => setOpenPanel(false)}
          onNextChapter={handleNextChapter}        // ✅ FIX
          onCompleteChapter={handleCompleteChapter} // ✅ FIX
        />
      </div>
    </>
  );
}