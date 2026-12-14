import { Clock3, Flower2, Trash2 } from "lucide-react";

export default function HistoryPanel({ history, onClear }) {
  if (!history.length) return null;

  return (
    <section className="history-panel" aria-label="Recent identifications">
      <div className="history-heading">
        <div><span className="eyebrow"><span className="eyebrow-line" /> YOUR FIELD NOTES</span><h2>Recently spotted</h2></div>
        <button className="history-clear" type="button" onClick={onClear}><Trash2 size={14} /> Clear history</button>
      </div>
      <div className="history-list">
        {history.map((item) => (
          <article className="history-item" key={item.id}>
            <span className="history-flower"><Flower2 size={19} /></span>
            <span className="history-name"><strong>{item.flower}</strong><small>{item.filename}</small></span>
            <span className="history-confidence">{item.confidence.toFixed(2)}%</span>
            <span className="history-time"><Clock3 size={13} /> {item.time}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
