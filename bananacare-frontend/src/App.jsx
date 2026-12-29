import Assistant from "./components/Assistant";
import {
    BrowserRouter,
    Navigate,
    Outlet,
    Route,
    Routes,
} from "react-router-dom";

import { useEffect } from "react";
import { getToken } from "./services/authService";
import Workspace from "./components/Workspace";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Farms from "./pages/Farms";
import Plantations from "./pages/Plantations";
import Diagnose from "./pages/Diagnose";
import DiagnosisHistory from "./pages/DiagnosisHistory";

function ProtectedRoutes() {
    useEffect(() => {
        // Recheck sessions restored from browser history or cleared in another tab.
        const session = getToken();
        const checkSession = () => {
            if (getToken() !== session) window.location.reload();
        };
        window.addEventListener("storage", checkSession);
        window.addEventListener("pageshow", checkSession);
        return () => {
            window.removeEventListener("storage", checkSession);
            window.removeEventListener("pageshow", checkSession);
        };
    }, []);

    return getToken() ? <><Workspace><Outlet /></Workspace><Assistant /></> : <Navigate to="/login" replace />;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/"
                    element={<Navigate to="/login" replace />}
                />

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route element={<ProtectedRoutes />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/farms" element={<Farms />} />
                    <Route path="/farms/:farmId/plantations" element={<Plantations />} />
                    <Route path="/diagnose" element={<Diagnose />} />
                    <Route path="/history" element={<DiagnosisHistory />} />
                </Route>

                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;