import { Link } from "react-router-dom";
import resiliaLogo from "../../images/Resilia-R.webp";

export default function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="logo" to="/">
      <img className="logo-image" src={resiliaLogo} alt="R" />
      {!compact && (
        <span>
          esilia<span className="logo-dot">.</span>
        </span>
      )}
    </Link>
  );
}
