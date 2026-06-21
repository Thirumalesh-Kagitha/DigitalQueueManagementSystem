import { useEffect, useState } from "react";
import { getNotifications, markAllRead } from "../../../services/notificationService";
import { toast } from "react-toastify";
import "../../../assets/styles/Dashboard.css";

const ControllerNotifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("userId");

    useEffect(() => { load(); }, []);

    const load = async () => {
        try {
            const res = await getNotifications(userId);
            setNotifications(res.data);
        } catch { toast.error("Failed to load notifications."); }
        finally { setLoading(false); }
    };

    const handleMarkRead = async () => {
        await markAllRead(userId);
        toast.success("All marked as read.");
        load();
    };

    if (loading) return <div className="loading-wrap">Loading...</div>;

    return (
        <div>
            <div className="page-header">
                <h1>Notifications</h1>
                {notifications.some((n) => !n.read) && (
                    <button className="btn btn-blue" onClick={handleMarkRead}>Mark All Read</button>
                )}
            </div>
            <div className="notif-list">
                {notifications.length === 0 ? (
                    <div className="empty-state">
                        <div className="empty-icon">🔔</div>No notifications.
                    </div>
                ) : notifications.map((n) => (
                    <div key={n.id} className={`notif-item ${!n.read ? "unread" : ""}`}>
                        <div>
                            <div className="notif-title">{n.title}</div>
                            <div className="notif-msg">{n.message}</div>
                        </div>
                        <div className="notif-time">
                            {n.createdAt ? new Date(n.createdAt).toLocaleString() : ""}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ControllerNotifications;
