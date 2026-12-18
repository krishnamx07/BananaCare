import { FieldStory, Reveal } from "../components/FieldStory";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Play, Mail, Lock, LoaderCircle } from "lucide-react";

import {
    loginUser,
    saveToken,
} from "../services/authService";

import "./Login.css";

// Public shared account listed in README.md.
const publicDemo = {
    "email": "field-72890df621@example.com",
    "password": "6cec68d535530201ad0da742f968Ab!4"
};

function Login() {
    const [visible, toggle] = useState(false);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [pending, setPending] = useState(null);
    const loading = pending !== null;

    const signIn = async (mode) => {
        if (loading) return;
        setError("");
        setPending(mode);

        try {
            const data = await loginUser(mode === "demo" ? publicDemo : { email, password });
            const token =
                data.token ||
                data.jwt ||
                data.accessToken;

            if (!token) {
                throw new Error(
                    "Login successful but JWT token was not found."
                );
            }

            saveToken(token);

            navigate("/dashboard");
        } catch (err) {
            if (mode === "demo") {
                setError("The demo is temporarily unavailable. Try again or sign in with your own account.");
                return;
            }

            const message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                "Login failed. Please check your credentials.";

            setError(message);
        } finally {
            setPending(null);
        }
    };

    return (
        <div className="login-page">
            <FieldStory/>
            <main className="auth-card">
                <div className="auth-inner">
                <h1>Welcome back</h1>
                <p>Sign in to manage your plantations.</p>

                {error && (
                    <div role="alert" className="login-error">
                        {error}
                    </div>
                )}

                <form
                    className="login-form"
                    onSubmit={(event) => {
                        event.preventDefault();
                        signIn("personal");
                    }}
                >

                    <div className="form-group">
                        <label htmlFor="email">
                            Email address
                        </label>

                        <div className="input-wrapper">
                            <Mail size={20} />

                            <input
                                id="email" autoComplete="username"
                                type="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(event) =>
                                    setEmail(event.target.value)
                                }
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="input-wrapper">
                            <Lock size={20} />

                            <input
                                id="password" autoComplete="current-password"
                                type={visible ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) =>
                                    setPassword(event.target.value)
                                }
                                required
                            />
                            <Reveal visible={visible} toggle={toggle}/>
                        </div>
                    </div>

                    <button
                        className="login-button"
                        type="submit"
                        disabled={loading}
                    >
                        {pending === "personal" ? (
                            <>
                                <LoaderCircle
                                    size={20}
                                    className="spinner"
                                />
                                Signing in...
                            </>
                        ) : (
                            <>Sign in <ArrowRight size={19}/></>
                        )}
                    </button>

                </form>

                <button
                    type="button"
                    className="login-button demo-button"
                    disabled={loading}
                    aria-describedby="demo-note"
                    onClick={() => signIn("demo")}
                >
                    {pending === "demo" ? (
                        <><LoaderCircle size={19} className="spinner" /> Opening demo...</>
                    ) : (
                        <><Play size={18} aria-hidden="true" /> Try Demo</>
                    )}
                </button>
                <small id="demo-note">Shared account. Use sample photos and farm details only.</small>

                <div className="register-link">
                    <span>Don't have an account?</span>

                    <button
                        type="button"
                        disabled={loading}
                        onClick={() => navigate("/register")}
                    >
                        Create account
                    </button>
                </div>

                </div>
            </main>
        </div>
    );
}

export default Login;
