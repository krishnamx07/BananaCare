import { FieldStory, Reveal } from "../components/FieldStory";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, User, Mail, Lock, Phone, Languages } from "lucide-react";

import { registerUser } from "../services/authService";

import "./Register.css";

function Register() {
    const [visible, toggle] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
        preferredLanguage: "English",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await registerUser(formData);

            setSuccess(response.message || "Registration Successful!");

            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-page">
            <FieldStory/>
            <main className="auth-card">
                <div className="auth-inner">
                <h1>Create account</h1>
                <p>Start tracking your banana plantations.</p>

                {error && <div role="alert" className="login-error">{error}</div>}
                {success && <div role="status" className="success-msg">{success}</div>}

                <form onSubmit={handleSubmit} className="login-form">

                    <label htmlFor="name">Full name</label>
                    <div className="input-wrapper">
                        <User size={18}/>
                        <input
                            type="text"
                            id="name" name="name"
                            placeholder="Full Name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label htmlFor="email">Email address</label>
                    <div className="input-wrapper">
                        <Mail size={18}/>
                        <input
                            type="email"
                            id="email" name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <label htmlFor="password">Password</label>
                    <div className="input-wrapper">
                        <Lock size={18}/>
                        <input
                            type={visible ? "text" : "password"}
                            id="password" name="password"
                            placeholder="Password"
                            autoComplete="new-password"
                            minLength={8}
                            aria-describedby="registration-password-hint"
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                            <Reveal visible={visible} toggle={toggle}/>
                    </div>
                    <small id="registration-password-hint">
                        Use at least 8 characters for your password.
                    </small>

                    <label htmlFor="phone">Phone (optional)</label>
                    <div className="input-wrapper">
                        <Phone size={18}/>
                        <input
                            type="tel"
                            id="phone" name="phone"
                            placeholder="Phone Number"
                            value={formData.phone}
                            onChange={handleChange}
                        />
                    </div>

                    <label htmlFor="preferredLanguage">Preferred language</label>
                    <div className="input-wrapper">
                        <Languages size={18}/>
                        <select
                            id="preferredLanguage" name="preferredLanguage"
                            value={formData.preferredLanguage}
                            onChange={handleChange}
                        >
                            <option>English</option>
                            <option>Hindi</option>
                            <option>Marathi</option>
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : <>Create account <ArrowRight size={19}/></>}
                    </button>

                </form>

                <div className="register-link">
                    Already have an account?{" "}
                    <button
                        type="button"
                        onClick={() => navigate("/login")}
                    >
                        Sign in
                    </button>
                </div>

                </div>
            </main>
        </div>
    );
}

export default Register;
