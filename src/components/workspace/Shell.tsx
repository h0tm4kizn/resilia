import { useEffect, useState, type ReactNode } from "react";
import { Menu } from "lucide-react";

type ShellProps = {
  children: ReactNode;
  renderSidebar: (mobileOpen: boolean, onMobileClose: () => void) => ReactNode;
  utilities: ReactNode;
};

export default function Shell({ children, renderSidebar, utilities }: ShellProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = mobileSidebarOpen ? "hidden" : "";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileSidebarOpen]);

  return (
    <div className={`app-shell ${mobileSidebarOpen ? "is-mobile-drawer-open" : ""}`}>
      {renderSidebar(mobileSidebarOpen, () => setMobileSidebarOpen(false))}
      <div className="app-main">
        <div className="app-content">
          <header className="mobile-workspace-header">
            <button className="mobile-menu-button" type="button" aria-label="Open navigation" onClick={() => setMobileSidebarOpen(true)}>
              <Menu size={20} />
            </button>
            {utilities}
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
