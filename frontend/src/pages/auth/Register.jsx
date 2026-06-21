import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/authService";
import { toast } from "react-toastify";
import "../../assets/styles/Auth.css";

const Register = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        fullName: "", email: "", password: "", phone: "", role: "USER"
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await registerUser(form);
            toast.success("Registration successful! Please login.");
            navigate("/");
        } catch (err) {
            toast.error(err.response?.data?.error || "Registration failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            <div className="auth-card">
                <div className="auth-logo">🏥</div>
                <h2>Create Account</h2>
                <p className="auth-subtitle">Join Digital Queue Management</p>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input name="fullName" placeholder="Enter full name"
                            value={form.fullName} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="Enter email"
                            value={form.email} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="Min 6 characters"
                            value={form.password} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Phone</label>
                        <input name="phone" placeholder="10-digit phone number"
                            value={form.phone} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Role</label>
                        <select name="role" value={form.role} onChange={handleChange}>
                            <option value="USER">User</option>
                            <option value="CONTROLLER">Controller</option>
                        </select>
                    </div>
                    <button className="btn-primary" type="submit" disabled={loading}>
                        {loading ? "Registering..." : "Register"}
                    </button>
                </form>
                <p className="auth-link">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
                <p className="auth-link">
                    <Link to="/home">← Back to Home</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
