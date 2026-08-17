export default function ChapterCard({ chapter, unlocked, onOpen }) {
  return (
    <div
      className="chapter-card"
      style={{ opacity: unlocked ? 1 : 0.5 }}
    >
      <span>
        {chapter.order}. {chapter.title}
      </span>

      <div className="chapter-buttons">
        {unlocked ? (
          <button
            className="open-btn"
            onClick={() => onOpen(chapter)}
          >
            Open
          </button>
        ) : (
          <button disabled>🔒 Locked</button>
        )}
      </div>
    </div>
  );
}
