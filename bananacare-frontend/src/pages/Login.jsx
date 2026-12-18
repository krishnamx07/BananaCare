import { FieldStory, Reveal } from "../components/FieldStory";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Mail, Lock, LoaderCircle } from "lucide-react";

import {
    loginUser,
    saveToken,
} from "../services/authService";

import "./Login.css";

function Login() {
    const [visible, toggle] = useState(false);
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const data = await loginUser({
                email,
                password,
            });



            /*
             * Your Spring Boot LoginResponse should contain
             * the JWT token.
             *
             * This supports common names while we verify
             * the exact response.
             */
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
            console.error("Login error:", err);

            const message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                "Login failed. Please check your credentials.";

            setError(message);
        } finally {
            setLoading(false);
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
                    onSubmit={handleSubmit}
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
                        {loading ? (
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

                <div className="register-link">
                    <span>Don't have an account?</span>

                    <button
                        type="button"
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
