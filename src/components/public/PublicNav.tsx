import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Logo from "../ui/Logo";

export default function PublicNav() {
  const { pathname: path } = useLocation();
  const [open, setOpen] = useState(false);
  const sectionLink = (section: string) => path === "/" ? `#${section}` : `/#${section}`;
  return <header className="public-nav"><Logo /><nav className={open ? "open" : ""}><a href={sectionLink("about")}>About</a><a href={sectionLink("how-it-works")}>How it works</a><a href={sectionLink("challenges")}>Challenges</a><a href={sectionLink("features")}>Features</a><Link to="/login">Login</Link><Link className="nav-cta" to="/login">Get started <ArrowRight size={15} /></Link></nav><button className="menu-btn" type="button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></header>;
}
