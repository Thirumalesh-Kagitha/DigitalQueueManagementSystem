import { useEffect, useState } from "react";
import { getControllerDashboard } from "../../../services/dashboardService";
import { getTokens } from "../../../services/tokenService";
import "../../../assets/styles/Dashboard.css";

const ControllerDashboard = () => {
    const [stats, setStats] = useState({});
    const [recentTokens, setRecentTokens] = useState([]);
    const [loading, setLoading] = useState(true);
    const fullName = localStorage.getItem("fullName") || "Controller";
    const userId   = localStorage.getItem("userId");

    useEffect(() => {
        Promise.all([
            getControllerDashboard(userId || 1),
            getTokens(),
        ])
            .then(([dash, tokens]) => {
                setStats(dash.data);
                const active = (tokens.data || [])
                    .filter((t) => t.status === "WAITING" || t.status === "CALLED")
                    .slice(0, 5);
                setRecentTokens(active);
            })
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [userId]);

    if (loading) return <div className="loading-wrap">Loading dashboard...</div>;

    const cards = [
        { label: "Waiting Tokens",   value: stats.waitingTokens   ?? 0, color: "orange" },
        { label: "Completed Tokens", value: stats.completedTokens ?? 0, color: "green" },
    ];

    return (
        <div>
            <div className="page-header">
                <h1>Welcome, {fullName} 👋</h1>
                <span style={{ color: "#6b7280", fontSize: 13 }}>{new Date().toDateString()}</span>
            </div>

            <div className="stats-row">
                {cards.map((c) => (
                    <div className={`stat-card ${c.color}`} key={c.label}>
                        <div className="stat-label">{c.label}</div>
                        <div className="stat-value">{c.value}</div>
                    </div>
                ))}
            </div>

            <div className="table-card">
                <h2>Active Tokens Queue</h2>
                {recentTokens.length === 0 ? (
                    <div className="empty-state"><div className="empty-icon">🎫</div>No active tokens right now.</div>
                ) : (
                    <table>
                        <thead><tr>
                            <th>Token #</th><th>User</th><th>Center</th><th>Date</th><th>Status</th>
                        </tr></thead>
                        <tbody>
                            {recentTokens.map((t) => (
                                <tr key={t.id}>
                                    <td><strong>#{t.tokenNumber}</strong></td>
                                    <td>{t.user?.fullName}</td>
                                    <td>{t.center?.centerName}</td>
                                    <td>{t.tokenDate}</td>
                                    <td><span className={`badge badge-${t.status?.toLowerCase()}`}>{t.status}</span></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default ControllerDashboard;
