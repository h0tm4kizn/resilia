import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop({ route = false, showButton = true }: { route?: boolean; showButton?: boolean } = {}) {
  const [visible, setVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!route) return;
    const scroll = () => {
      if (location.hash) {
        const target = document.getElementById(location.hash.slice(1));
        if (target) { target.scrollIntoView({ behavior: "auto", block: "start" }); return; }
      }
      window.scrollTo(0, 0);
      document.querySelector<HTMLElement>(".app-main")?.scrollTo(0, 0);
    };
    window.requestAnimationFrame(scroll);
  }, [location.pathname, location.hash, route]);

  useEffect(() => {
    if (!showButton) return;
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!showButton || !visible) return null;
  return <button className="scroll-top" type="button" aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp size={18} /></button>;
}
