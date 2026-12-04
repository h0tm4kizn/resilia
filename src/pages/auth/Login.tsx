import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronLeft, GraduationCap, Leaf, ShieldCheck, Users } from "lucide-react";
import Button from "../../components/ui/Button";
import Logo from "../../components/ui/Logo";
import { roles } from "../../data/demo";
import { getActiveDemoRole, startDemoSession } from "../../services/demoStore";
import type { Role } from "../../types/domain";
import loginLandImage from "../../images/login-land.webp";

export default function Login() {
  const nav = useNavigate();
  const [role, setRole] = useState<Role>(() => getActiveDemoRole() ?? "Barangay Representative");
  const enter = () => {
    startDemoSession(role);
    nav("/app");
  };
  return (
    <div className="login-page">
      <div className="login-logo"><Logo /></div>
      <header className="login-topbar">
        <Link className="login-back" to="/">
          <ChevronLeft size={17} /> Back to overview
        </Link>
      </header>
      <main className="login-content">
          <div className="login-form-content">
            <div className="login-heading">
              <div className="section-kicker">ENTER THE WORKSPACE</div>
              <h1>Choose your role.</h1>
              <p>Select a role to continue to the RESILIA workspace and access tools for your responsibilities.</p>
            </div>
            <div className="role-list">
              {roles.map((r) => (
                <button
                  type="button"
                  className={role === r ? "role active" : "role"}
                  key={r}
                  onClick={() => setRole(r)}
                >
                  <span className="role-icon">
                    {r.startsWith("Barangay") ? <Users /> : r.startsWith("Student") ? <GraduationCap /> : r.startsWith("University") ? <Leaf /> : <ShieldCheck />}
                  </span>
                  <span className="role-copy">
                    <b>{r}</b>
                    <small>{r.startsWith("Barangay") ? "Share and track community concerns" : r.startsWith("Student") ? "Explore concerns and propose research" : r.startsWith("University") ? "Review proposals and collaborations" : "Manage users and platform activity"}</small>
                  </span>
                </button>
              ))}
            </div>
            <Button onClick={enter}>Continue as {role}</Button>
          </div>
      </main>
      <div className="login-landscape" aria-hidden="true">
        <img className="login-land-image" src={loginLandImage} alt="" />
      </div>
    </div>
  );
}


