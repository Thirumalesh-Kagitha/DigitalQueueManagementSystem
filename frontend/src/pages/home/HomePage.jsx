import { useNavigate } from "react-router-dom";
import { FaTicketAlt, FaCalendarAlt, FaBell, FaChartBar, FaUserShield, FaArrowRight } from "react-icons/fa";
import "./HomePage.css";

const features = [
    { icon: <FaTicketAlt />, title: "Smart Token System", desc: "Get a digital token instantly — no physical queues, no waiting in line." },
    { icon: <FaCalendarAlt />, title: "Appointment Booking", desc: "Book appointments at any service center at your preferred date and time." },
    { icon: <FaBell />, title: "Real-Time Notifications", desc: "Receive live alerts when your token is called or your appointment is updated." },
    { icon: <FaChartBar />, title: "Reports & Analytics", desc: "Admins get daily, weekly and monthly reports with full visibility." },
    { icon: <FaUserShield />, title: "Role-Based Access", desc: "Separate secure portals for Users, Controllers, and Administrators." },
];

const steps = [
    { step: "01", title: "Register & Login", desc: "Create your account and sign in securely." },
    { step: "02", title: "Book Appointment", desc: "Choose a service center, pick a date and time." },
    { step: "03", title: "Get Your Token", desc: "Receive a digital token with your queue position." },
    { step: "04", title: "Get Notified", desc: "We alert you when it's your turn — sit back and relax." },
];

const roles = [
    { icon: "👤", role: "User", color: "blue", perks: ["Book Appointments", "Get Tokens", "Track Queue Status", "View Notifications"] },
    { icon: "🎛️", role: "Controller", color: "green", perks: ["Manage Queue", "Call / Skip Tokens", "View Active Tokens", "Handle Notifications"] },
    { icon: "🛡️", role: "Admin", color: "purple", perks: ["Manage Centers & Users", "View Reports", "Manage Controllers", "System Overview"] },
];

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="home-wrapper">

            {/* Navbar */}
            <header className="home-nav">
                <div className="home-nav-brand">
                    <span className="home-nav-icon">🏥</span>
                    <span>DigitalQueue</span>
                </div>
                <div className="home-nav-actions">
                    <button className="home-btn-outline" onClick={() => navigate("/login")}>Login</button>
                    <button className="home-btn-solid" onClick={() => navigate("/register")}>Register</button>
                </div>
            </header>

            {/* Hero */}
            <section className="home-hero">
                <div className="home-hero-content">
                    <div className="home-hero-badge">🚀 No More Physical Waiting</div>
                    <h1 className="home-hero-title">
                        Digital Queue<br />
                        <span className="home-hero-accent">Management System</span>
                    </h1>
                    <p className="home-hero-sub">
                        Skip the line. Book appointments, get tokens, and receive real-time
                        notifications — all from your device.
                    </p>
                    <div className="home-hero-btns">
                        <button className="home-btn-solid home-btn-lg" onClick={() => navigate("/register")}>
                            Get Started <FaArrowRight style={{ marginLeft: 8 }} />
                        </button>
                        <button className="home-btn-outline home-btn-lg" onClick={() => navigate("/login")}>
                            Sign In
                        </button>
                    </div>
                </div>
                <div className="home-hero-visual">
                    <div className="home-token-preview">
                        <div className="htp-label">Your Token</div>
                        <div className="htp-number">#42</div>
                        <div className="htp-center">City Health Center</div>
                        <span className="htp-status">WAITING</span>
                        <div className="htp-pos">Queue Position: 3</div>
                        <div className="htp-wait">Est. Wait: ~15 min</div>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="home-stats">
                {[
                    { value: "10,000+", label: "Tokens Issued" },
                    { value: "500+",    label: "Daily Appointments" },
                    { value: "50+",     label: "Service Centers" },
                    { value: "99%",     label: "User Satisfaction" },
                ].map((s) => (
                    <div className="home-stat-item" key={s.label}>
                        <div className="home-stat-value">{s.value}</div>
                        <div className="home-stat-label">{s.label}</div>
                    </div>
                ))}
            </section>

            {/* Features */}
            <section className="home-section">
                <div className="home-section-header">
                    <h2>Everything You Need</h2>
                    <p>A complete queue management solution for service centers of any size.</p>
                </div>
                <div className="home-features-grid">
                    {features.map((f) => (
                        <div className="home-feature-card" key={f.title}>
                            <div className="home-feature-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* How It Works */}
            <section className="home-section home-section-alt">
                <div className="home-section-header">
                    <h2>How It Works</h2>
                    <p>Four simple steps to a hassle-free experience.</p>
                </div>
                <div className="home-steps">
                    {steps.map((s, i) => (
                        <div className="home-step-wrap" key={s.step}>
                            <div className="home-step">
                                <div className="home-step-num">{s.step}</div>
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </div>
                            {i < steps.length - 1 && <div className="home-step-arrow">→</div>}
                        </div>
                    ))}
                </div>
            </section>

            {/* Roles */}
            <section className="home-section">
                <div className="home-section-header">
                    <h2>Portals for Every Role</h2>
                    <p>Purpose-built dashboards for each user type.</p>
                </div>
                <div className="home-roles-grid">
                    {roles.map((r) => (
                        <div className={`home-role-card home-role-${r.color}`} key={r.role}>
                            <div className="home-role-icon">{r.icon}</div>
                            <h3>{r.role}</h3>
                            <ul>
                                {r.perks.map((p) => <li key={p}>✓ {p}</li>)}
                            </ul>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="home-cta">
                <h2>Ready to Skip the Queue?</h2>
                <p>Join thousands of users who manage their time smarter with DigitalQueue.</p>
                <div className="home-cta-btns">
                    <button className="home-btn-solid home-btn-lg" onClick={() => navigate("/register")}>
                        Create Free Account <FaArrowRight style={{ marginLeft: 8 }} />
                    </button>
                    <button className="home-btn-white home-btn-lg" onClick={() => navigate("/login")}>
                        Already have an account? Login
                    </button>
                </div>
            </section>

            {/* Footer */}
            <footer className="home-footer">
                <div className="home-footer-brand">
                    <span>🏥</span> DigitalQueue Management System
                </div>
                <p>© {new Date().getFullYear()} DigitalQueue. Built for efficient service delivery.</p>
            </footer>
        </div>
    );
};

export default HomePage;
