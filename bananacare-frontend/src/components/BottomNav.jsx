import { useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Sprout, ScanLine, History } from "lucide-react";
import "./BottomNav.css";

function BottomNav() {
    const navigate = useNavigate();
    const location = useLocation();

    const navItems = [
        {
            path: "/dashboard",
            label: "Dashboard",
            icon: LayoutDashboard,
            active: location.pathname === "/dashboard",
        },
        {
            path: "/farms",
            label: "Farms",
            icon: Sprout,
            active: location.pathname === "/farms" || location.pathname.startsWith("/farms/"),
        },
        {
            path: "/diagnose",
            label: "Diagnose",
            icon: ScanLine,
            active: location.pathname === "/diagnose",
            highlight: true,
        },
        {
            path: "/history",
            label: "History",
            icon: History,
            active: location.pathname === "/history",
        },
    ];

    return (
        <nav className="mobile-bottom-nav" aria-label="Mobile Navigation">
            {navItems.map((item) => {
                const Icon = item.icon;
                return (
                    <button
                        key={item.path}
                        type="button"
                        className={`bottom-nav-item ${item.active ? "active" : ""} ${
                            item.highlight ? "highlight" : ""
                        }`}
                        onClick={() => navigate(item.path)}
                    >
                        <div className="bottom-nav-icon-wrap">
                            <Icon size={item.highlight ? 22 : 20} />
                        </div>
                        <span className="bottom-nav-label">{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
}

export default BottomNav;
