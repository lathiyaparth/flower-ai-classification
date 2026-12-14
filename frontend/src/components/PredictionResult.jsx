import { Check, Leaf, RotateCcw, Sparkles } from "lucide-react";

function flowerDescription(name) {
  const descriptions = {
    Daisy: "A cheerful classic, known for its bright golden centre and delicate white petals.",
    Dandelion: "A sunny little wildflower whose golden blooms turn into feathery seed heads.",
    Rose: "An iconic bloom loved for its layered petals, graceful shape, and timeless beauty.",
    Sunflower: "A radiant giant that follows the sun, with a warm centre framed by golden petals.",
    Tulip: "An elegant spring favourite, recognised by its smooth, cup-shaped silhouette.",
  };
  return descriptions[name] || "A lovely bloom, identified by your FloraAI flower guide.";
}

export default function PredictionResult({ result, previewUrl, onReset }) {
  const sortedPredictions = Object.entries(result.predictions).sort((a, b) => b[1] - a[1]);

  return (
    <section className="result-card" aria-live="polite">
      <div className="result-photo-wrap">
        <img className="result-photo" src={previewUrl} alt={`Your ${result.predicted_class} flower`} />
        <span className="result-photo-tag"><Check size={13} /> Identified</span>
      </div>
      <div className="result-copy">
        <span className="eyebrow"><span className="eyebrow-line" /> YOUR BLOOM</span>
        <div className="result-title-row">
          <h2>{result.predicted_class}</h2>
          <span className="result-sparkle"><Sparkles size={18} /></span>
        </div>
        <p className="result-description">{flowerDescription(result.predicted_class)}</p>
        <div className="confidence-block">
          <div className="confidence-label"><span>AI confidence</span><strong>{Number(result.confidence).toFixed(2)}%</strong></div>
          <div className="confidence-track"><span style={{ width: `${Math.min(100, result.confidence)}%` }} /></div>
        </div>
        <div className="score-list">
          <div className="score-list-heading"><span>Also considered</span><span>CONFIDENCE</span></div>
          {sortedPredictions.map(([name, score]) => (
            <div className={`score-row${name === result.predicted_class ? " score-winner" : ""}`} key={name}>
              <span className="score-name"><span className="score-dot" />{name}</span>
              <div className="score-mini-track"><span style={{ width: `${Math.min(100, score)}%` }} /></div>
              <strong>{Number(score).toFixed(2)}%</strong>
            </div>
          ))}
        </div>
        <button className="button button-secondary result-reset" type="button" onClick={onReset}>
          <RotateCcw size={16} /> Try another image
        </button>
      </div>
      <div className="result-footnote"><Leaf size={14} /> A little more wonder in every day.</div>
    </section>
  );
}
