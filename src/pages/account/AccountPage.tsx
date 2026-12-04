import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Check, LogOut, Settings, UserRound } from "lucide-react";
import { demoUser, getActiveDemoUser, getDisplayInitials, getDisplayName, logoutDemo } from "../../services/demoStore";

export default function AccountPage({ Shell }: { Shell: React.ComponentType<{ children: React.ReactNode }> }) {
  const [name, setName] = useState(getDisplayName);
  const [notifications, setNotifications] = useState(() => localStorage.getItem("resilia-notifications-enabled") !== "false");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();
  const role = getActiveDemoUser()?.role || demoUser.role;
  const saveName = () => {
    const next = name.trim();
    if (!next) {
      setError("Enter a display name before saving.");
      setSaved(false);
      return;
    }
    localStorage.setItem("resilia-display-name", next);
    localStorage.setItem("resilia-display-name-user-id", getActiveDemoUser()?.id ?? "");
    window.dispatchEvent(new Event("resilia-profile-updated"));
    setName(next);
    setError("");
    setSaved(true);
  };
  const updateNotifications = (enabled: boolean) => {
    setNotifications(enabled);
    localStorage.setItem("resilia-notifications-enabled", String(enabled));
  };
  return <Shell><div className="workspace-page account-page"><div className="page-title"><div><div className="section-kicker">Workspace account</div><h1>My Account</h1><p>Manage your profile and workspace preferences in Demo Mode.</p></div><Link className="btn btn-light account-back" to="/app">Back to workspace</Link></div><section className="account-overview panel"><div className="account-avatar avatar">{getDisplayInitials()}</div><div><span className="section-kicker">Demo Mode</span><h2>{name}</h2><p>{role}</p></div><span className="account-demo-badge">Demo account</span></section><div className="account-grid"><section className="panel account-card"><div className="panel-head"><div><span className="section-kicker">Profile information</span><h2>Personal details</h2></div><UserRound size={22} /></div><label className="account-field"><span>Display name</span><input value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} aria-describedby={error ? "account-name-error" : undefined} />{error && <small id="account-name-error" className="account-error">{error}</small>}</label><label className="account-field"><span>Current role</span><input value={role} readOnly /></label><div className="account-actions"><button className="btn" type="button" onClick={saveName}>Save changes</button>{saved && <span className="account-saved" role="status"><Check size={15} /> Changes saved</span>}</div></section><section className="panel account-card"><div className="panel-head"><div><span className="section-kicker">Workspace preferences</span><h2>Stay in the loop</h2></div><Settings size={22} /></div><div className="preference-row"><div><b>Notifications</b><small>Show demo workspace activity in the notification menu.</small></div><button className={`account-toggle ${notifications ? "is-on" : ""}`} type="button" role="switch" aria-checked={notifications} aria-label="Toggle workspace notifications" onClick={() => updateNotifications(!notifications)}><span /></button></div><div className="account-demo-note"><span className="section-kicker">About Demo Mode</span><p>Profile preferences are saved in this browser. Real authentication and account management are not connected.</p></div></section></div><section className="panel account-card account-logout"><div><span className="section-kicker">Sign out</span><h2>Sign out</h2><p>End your current demo session and return to the RESILIA homepage.</p></div><button className="btn btn-light" type="button" onClick={() => logoutDemo(nav)}><LogOut size={17} /> Logout</button></section></div></Shell>;
}

