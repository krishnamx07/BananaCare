import { useEffect } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Sprout, ScanLine, History, LogOut } from "lucide-react";
import { removeToken } from "../services/authService";
import "./Workspace.css";

const tabs = [
    ["/dashboard", "Dashboard", LayoutDashboard],
    ["/farms", "Farms", Sprout],
    ["/diagnose", "Diagnose", ScanLine],
    ["/history", "History", History],
];

export default function Workspace({ children }) {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    useEffect(() => {
        window.scrollTo({top: 0, behavior: "instant"});
        const title = pathname.includes("/plantations")
            ? "Plantations" : tabs.find(([path]) => path === pathname)?.[1];
        document.title = title + " | BananaCare AI";
        return () => { document.title = "BananaCare AI | Plantation health"; };
    }, [pathname]);

    return <div className="workspace">
        <div className="mast">
            <div className="mast-inner">
                <Link className="brand-home" to="/dashboard">
                    <img src="/favicon.svg" width="34" height="34" alt="" />
                    BananaCare <span>AI</span>
                </Link>
                <nav aria-label="Workspace">
                    {tabs.map(([path, label, Icon]) => (
                        <NavLink key={path} to={path}>
                            <Icon size={19} aria-hidden="true" />{label}
                        </NavLink>
                    ))}
                </nav>
                <button className="exit" onClick={() => {
                    removeToken();
                    navigate("/login", {replace:true});
                }}><LogOut size={17} aria-hidden="true" />Log out</button>
            </div>
        </div>
        {children}
    </div>;
}
