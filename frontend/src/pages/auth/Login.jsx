import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../../services/authService";
import { toast } from "react-toastify";
import "../../assets/styles/Auth.css";

const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: "", password: "" });
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState("USER");

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await loginUser(form);
            const { token, role, email, userId, fullName } = res.data;

            if (role !== activeTab) {
                toast.error(`This account is not a ${activeTab}. Please use the correct login tab.`);
                setLoading(false);
                return;
            }

            localStorage.setItem("token", token);
            localStorage.setItem("role", role);
            localStorage.setItem("email", email);
            localStorage.setItem("userId", userId ?? "");
            localStorage.setItem("fullName", fullName ?? "");

            toast.success("Login successful!");
            if (role === "ADMIN")           navigate("/admin/dashboard");
            else if (role === "CONTROLLER") navigate("/controller/dashboard");
            else                            navigate("/user/dashboard");
        } catch {
            toast.error("Invalid credentials. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const tabs = [
        { key: "USER",       label: "User",       icon: "👤" },
        { key: "ADMIN",      label: "Admin",      icon: "🛡️" },
        { key: "CONTROLLER", label: "Controller", icon: "🎛️" },
    ];

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-logo">🏥</div>
                <h2>Digital Queue</h2>
                <p className="auth-subtitle">Sign in to your account</p>

                {/* Role Tabs */}
                <div className="role-tabs">
                    {tabs.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            className={`role-tab ${activeTab === t.key ? "active" : ""}`}
                            onClick={() => { setActiveTab(t.key); setForm({ email: "", password: "" }); }}
                        >
                            {t.icon} {t.label}
                        </button>
                    ))}
                </div>

                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>{activeTab === "ADMIN" ? "Admin Email" : activeTab === "CONTROLLER" ? "Controller Email" : "Email"}</label>
                        <input
                            type="email"
                            name="email"
                            placeholder={`Enter ${activeTab.toLowerCase()} email`}
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button className="btn-primary" type="submit" disabled={loading}>
                        {loading ? "Signing in..." : `Sign In as ${activeTab.charAt(0) + activeTab.slice(1).toLowerCase()}`}
                    </button>
                </form>

                <div className="auth-links-row">
                    {activeTab === "USER" && (
                        <p className="auth-link">
                            Don't have an account? <Link to="/register">Register</Link>
                        </p>
                    )}
                    {activeTab === "ADMIN" && (
                        <p className="auth-link">
                            First time? <Link to="/admin-setup">Create Admin Account</Link>
                        </p>
                    )}
                    <p className="auth-link">
                        <Link to="/home">← Back to Home</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;