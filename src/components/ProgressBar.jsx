export default function ProgressBar({ percent }) {
  return (
    <div className="progress-wrapper">
      <div className="progress-header">
        <span>Course Progress</span>
        <span>{percent}%</span>
      </div>

      <div className="progress-bar">
        <div style={{ width: percent + "%" }} id="progressFill"></div>
      </div>
    </div>
  );
}
