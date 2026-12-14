import { ArrowDown, ArrowRight, BadgeCheck, Camera, Flower, ScanSearch, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import FlowerArtwork from "../components/FlowerArtwork.jsx";
import HistoryPanel from "../components/HistoryPanel.jsx";
import Navbar from "../components/Navbar.jsx";
import PredictionResult from "../components/PredictionResult.jsx";
import UploadCard from "../components/UploadCard.jsx";
import { predictFlower } from "../services/api.js";

const HISTORY_KEY = "floraai-prediction-history";
const STEPS = [
  { number: "01", icon: Camera, title: "Share a photo", copy: "Choose a clear picture of a single flower, in bloom or in the wild." },
  { number: "02", icon: ScanSearch, title: "Let AI take a look", copy: "Your image is resized and read by the flower model trained on five species." },
  { number: "03", icon: BadgeCheck, title: "Meet your bloom", copy: "See the best match and confidence scores for every flower in the guide." },
];

function readHistory() {
  try {
    const saved = sessionStorage.getItem(HISTORY_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function getTimeLabel() {
  return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(new Date());
}

export default function Home() {
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [history, setHistory] = useState(readHistory);

  useEffect(() => {
    if (!previewUrl) return undefined;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function chooseFile(file, error) {
    setErrorMessage(error);
    setResult(null);
    setImageFile(file);
    setPreviewUrl(file ? URL.createObjectURL(file) : "");
  }

  function clearSelection() {
    setImageFile(null);
    setPreviewUrl("");
    setResult(null);
    setErrorMessage("");
  }

  async function identifyFlower() {
    if (!imageFile) {
      setErrorMessage("Choose a flower photo first, then we can take a look.");
      return;
    }
    setIsLoading(true);
    setErrorMessage("");
    setResult(null);
    try {
      const prediction = await predictFlower(imageFile);
      setResult(prediction);
      const nextHistory = [{
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        flower: prediction.predicted_class,
        confidence: Number(prediction.confidence),
        filename: imageFile.name,
        time: getTimeLabel(),
      }, ...history].slice(0, 5);
      setHistory(nextHistory);
      try {
        sessionStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      } catch {
        setErrorMessage("Your flower was identified, but this browser couldn’t save the session history.");
      }
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  function clearHistory() {
    setHistory([]);
    sessionStorage.removeItem(HISTORY_KEY);
  }

  return (
    <>
      <Navbar />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-copy">
            <div className="hero-badge"><span className="badge-pulse" /> YOUR POCKET-SIZED FLOWER GUIDE</div>
            <h1>Discover the<br />Beauty of Every<br /><em>Bloom.</em></h1>
            <p className="hero-description">A flower caught your eye? Let a little AI magic tell you what it is. Just upload a photo and meet your new favourite.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#scanner">Identify a flower <ArrowRight size={17} /></a>
              <a className="text-link" href="#how-it-works">How it works <ArrowDown size={14} /></a>
            </div>
            <div className="hero-proof"><span className="proof-flowers"><i>✿</i><i>✿</i><i>✿</i></span><span>Five familiar blooms, one curious little AI.</span></div>
          </div>
          <FlowerArtwork />
          <div className="hero-caption"><span>FIG. 01</span> A field guide for the everyday observer</div>
        </section>

        <section className="scanner-section section-wrap" id="scanner">
          <div className="section-intro">
            <span className="eyebrow"><span className="eyebrow-line" /> THE LITTLE FLOWER FINDER</span>
            <h2>What did you<br /><em>just find?</em></h2>
            <p>Bring us a bloom and we’ll help put a name to it.</p>
            <div className="scanner-tip"><Sparkles size={16} /><span>For the best match, try a bright, close-up photo with one flower in focus.</span></div>
          </div>
          <div className="scanner-workspace">
            {result ? (
              <PredictionResult result={result} previewUrl={previewUrl} onReset={clearSelection} />
            ) : (
              <UploadCard
                imageFile={imageFile}
                previewUrl={previewUrl}
                isLoading={isLoading}
                onChooseFile={chooseFile}
                onClear={clearSelection}
                onPredict={identifyFlower}
              />
            )}
            {errorMessage && <div className="error-message" role="alert"><span>!</span>{errorMessage}</div>}
          </div>
          <div className="scanner-footnote"><span><span className="privacy-dot" /> Your photo stays yours</span><i /> No account needed</div>
        </section>

        <HistoryPanel history={history} onClear={clearHistory} />

        <section className="steps-section" id="how-it-works">
          <div className="steps-inner">
            <div className="steps-heading">
              <span className="eyebrow"><span className="eyebrow-line" /> SIMPLE AS A PETAL</span>
              <h2>Three little steps.<br /><em>One lovely answer.</em></h2>
              <p>Curiosity should be easy. Here’s how your flower field guide works.</p>
            </div>
            <div className="steps-grid">
              {STEPS.map(({ number, icon: Icon, title, copy }) => (
                <article className="step-card" key={number}>
                  <div className="step-top"><span className="step-icon"><Icon size={20} strokeWidth={1.7} /></span><span className="step-number">{number}</span></div>
                  <h3>{title}</h3><p>{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-strip" id="about">
          <div className="about-flower"><Flower size={28} strokeWidth={1.4} /></div>
          <div><span className="eyebrow">A SMALL PROJECT, A BIG LOVE OF FLOWERS</span><p>FloraAI pairs a locally hosted TensorFlow image classifier with a little wonder about the natural world.</p></div>
          <div className="about-classes"><strong>05</strong><span>blooms in<br />our guide</span></div>
        </section>
      </main>
      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark"><Flower size={19} /></span><span>flora<span className="brand-light">ai</span></span></a>
        <span className="footer-note">Made for the love of looking closer.</span>
        <span className="footer-tech">TensorFlow <i /> Keras <i /> Flask <i /> React</span>
        <span className="footer-copy">© {new Date().getFullYear()} FloraAI</span>
      </footer>
    </>
  );
}
