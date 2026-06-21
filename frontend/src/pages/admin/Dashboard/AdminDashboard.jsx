import { useEffect, useState } from "react";
import { getAdminDashboard } from "../../../services/dashboardService";
import "../../../assets/styles/Dashboard.css";

const AdminDashboard = () => {
    const [stats, setStats] = useState({});
    const [loading, setLoading] = useState(true);

    useEffect(() => { loadStats(); }, []);

    const loadStats = async () => {
        try {
            const res = await getAdminDashboard();
            setStats(res.data);
        } catch { /* handled silently */ }
        finally { setLoading(false); }
    };

    if (loading) return <div className="loading-wrap">Loading dashboard...</div>;

    const cards = [
        { label: "Total Users",        value: stats.totalUsers,        color: "" },
        { label: "Controllers",        value: stats.totalControllers,  color: "purple" },
        { label: "Centers",            value: stats.totalCenters,      color: "green" },
        { label: "Appointments",       value: stats.totalAppointments, color: "orange" },
        { label: "Total Tokens",       value: stats.totalTokens,       color: "" },
        { label: "Active Queues",      value: stats.activeQueues,      color: "green" },
        { label: "Today Appointments", value: stats.todayAppointments, color: "orange" },
        { label: "Waiting Tokens",     value: stats.waitingTokens,     color: "red" },
    ];

    return (
        <div>
            <div className="page-header">
                <h1>Admin Dashboard</h1>
                <span style={{ color: "#6b7280", fontSize: 13 }}>
                    {new Date().toDateString()}
                </span>
            </div>
            <div className="stats-row">
                {cards.map((c) => (
                    <div className={`stat-card ${c.color}`} key={c.label}>
                        <div className="stat-label">{c.label}</div>
                        <div className="stat-value">{c.value ?? 0}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdminDashboard;