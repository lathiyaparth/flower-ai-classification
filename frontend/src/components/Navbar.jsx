import { ArrowUpRight, Flower2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="FloraAI home">
        <span className="brand-mark"><Flower2 size={21} strokeWidth={1.8} /></span>
        <span>flora<span className="brand-light">ai</span></span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#how-it-works">How it works</a>
        <a href="#about">About</a>
      </nav>
      <a className="nav-cta" href="#scanner">
        Start scanning <ArrowUpRight size={15} />
      </a>
    </header>
  );
}
