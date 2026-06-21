import { useEffect, useState } from "react";
import { getAppointmentsByUser } from "../../../services/appointmentService";
import { getTokensByUser } from "../../../services/tokenService";
import { getUnreadCount } from "../../../services/notificationService";
import "../../../assets/styles/Dashboard.css";

const UserDashboard = () => {
    const userId = localStorage.getItem("userId");
    const [stats, setStats] = useState({ appointments: 0, tokens: 0, notifications: 0 });

    useEffect(() => {
        if (!userId) return;
        Promise.all([
            getAppointmentsByUser(userId),
            getTokensByUser(userId),
            getUnreadCount(userId),
        ]).then(([a, t, n]) => {
            setStats({
                appointments: a.data?.length ?? 0,
                tokens: t.data?.length ?? 0,
                notifications: n.data ?? 0,
            });
        }).catch(() => {});
    }, [userId]);

    const cards = [
        { label: "My Appointments", value: stats.appointments, color: "" },
        { label: "My Tokens",       value: stats.tokens,       color: "green" },
        { label: "Notifications",   value: stats.notifications, color: "orange" },
    ];

    return (
        <div>
            <div className="page-header">
                <h1>Welcome 👋</h1>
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
        </div>
    );
};

export default UserDashboard;
