import { ChevronRight } from "lucide-react";
import Button from "../../components/ui/Button";
import HeroArt from "./HeroArt";

export default function Hero() {
  return (
    <section className="hero">
      <div className="eyebrow"><span className="eyebrow-dot" /> A prototype for shared climate action</div>
      <h1>Local challenges.<br /><em>Shared knowledge.</em><br />A resilient future.</h1>
      <p className="hero-copy">Connecting communities and universities to explore research-driven responses to climate challenges.</p>
      <div className="hero-actions"><Button href="/login">Explore the platform</Button><a className="text-link" href="#how-it-works">Discover how it works <ChevronRight size={17} /></a></div>
      <HeroArt />
    </section>
  );
}
