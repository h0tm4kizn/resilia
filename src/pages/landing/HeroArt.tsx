import heroImage from "../../images/hero.webp";

export default function HeroArt() {
  return (
    <div className="hero-background" aria-hidden="true">
      <img className="hero-background-image" src={heroImage} alt="" />
    </div>
  );
}
