import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaBell, FaSignOutAlt } from "react-icons/fa";
import { getUnreadCount } from "../../services/notificationService";
import "./Navbar.css";

const Navbar = () => {
    const navigate = useNavigate();
    const [unread, setUnread] = useState(0);
    const email = localStorage.getItem("email") || "User";
    const role  = localStorage.getItem("role")  || "";
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        if (userId) {
            getUnreadCount(userId)
                .then((r) => setUnread(r.data ?? 0))
                .catch(() => {});
        }
    }, [userId]);

    const handleLogout = () => {
        localStorage.clear();
        navigate("/login");
    };

    const notifPath =
        role === "USER" ? "/user/notifications" :
        role === "CONTROLLER" ? "/controller/notifications" : "#";

    return (
        <div className="navbar">
            <div className="navbar-title">Digital Queue Management System</div>
            <div className="navbar-right">
                <div className="notif-bell" onClick={() => navigate(notifPath)}>
                    <FaBell size={20} />
                    {unread > 0 && <span className="notif-badge">{unread}</span>}
                </div>
                <div className="navbar-user">
                    <img src="https://i.pravatar.cc/150" alt="profile" />
                    <span>{email}</span>
                </div>
                <button className="logout-btn" onClick={handleLogout}>
                    <FaSignOutAlt size={16} /> Logout
                </button>
            </div>
        </div>
    );
};

export default Navbar;