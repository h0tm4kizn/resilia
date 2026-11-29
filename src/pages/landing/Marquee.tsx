import { GraduationCap, Search, UsersRound } from "lucide-react";

export default function Marquee() {
  return (
    <section className="ticker">
      <div className="ticker-desktop-track" aria-label="RESILIA focus areas">
        <span className="ticker-desktop-item"><span>COMMUNITIES</span><UsersRound size={16} aria-hidden="true" /></span>
        <span className="ticker-desktop-item"><span>UNIVERSITIES</span><GraduationCap size={16} aria-hidden="true" /></span>
        <span className="ticker-desktop-item"><span>RESEARCHERS</span><Search size={16} aria-hidden="true" /></span>
        <span className="ticker-desktop-item"><span>CLIMATE RESILIENCE</span></span>
      </div>
      <div className="ticker-mobile-track" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((group) => <div className="ticker-group" key={group}>
            <span>COMMUNITIES</span><i><UsersRound size={16} aria-hidden="true" /></i>
            <span>UNIVERSITIES</span><i><GraduationCap size={16} aria-hidden="true" /></i>
            <span>RESEARCHERS</span><i><Search size={16} aria-hidden="true" /></i>
            <span>CLIMATE RESILIENCE</span>
          </div>)}
        </div>
      </div>
    </section>
  );
}
