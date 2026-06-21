import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/authService";
import { toast } from "react-toastify";
import "../../assets/styles/Auth.css";

const AdminSetup = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        fullName: "", email: "", password: "", confirmPassword: "", phone: "", role: "ADMIN"
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (form.password !== form.confirmPassword) {
            toast.error("Passwords do not match.");
            return;
        }
        if (form.password.length < 6) {
            toast.error("Password must be at least 6 characters.");
            return;
        }
        setLoading(true);
        try {
            await registerUser({
                fullName: form.fullName,
                email: form.email,
                password: form.password,
                phone: form.phone,
                role: "ADMIN",
            });
            toast.success("Admin account created! Please login.");
            navigate("/");
        } catch (err) {
            const msg = err.response?.data?.error || err.response?.data?.errors?.email || "Registration failed.";
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-logo">🛡️</div>
                <h2>Admin Setup</h2>
                <p className="auth-subtitle">Create the Administrator account</p>

                <div className="setup-notice">
                    ⚠️ This page creates an ADMIN account. Keep credentials secure.
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            name="fullName"
                            placeholder="Enter admin full name"
                            value={form.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter admin email"
                            value={form.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Phone</label>
                        <input
                            name="phone"
                            placeholder="10-digit phone number"
                            value={form.phone}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Min 6 characters"
                            value={form.password}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Re-enter password"
                            value={form.confirmPassword}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="role-badge-admin">Role: ADMIN</div>

                    <button className="btn-primary btn-admin" type="submit" disabled={loading}>
                        {loading ? "Creating Admin..." : "Create Admin Account"}
                    </button>
                </form>

                <p className="auth-link">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </div>
    );
};

export default AdminSetup;
