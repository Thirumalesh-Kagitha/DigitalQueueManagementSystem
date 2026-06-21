import { NavLink } from "react-router-dom";
import {
    FaTachometerAlt, FaBuilding, FaUsers, FaUserTie,
    FaChartBar, FaCalendarAlt, FaTicketAlt, FaBell,
    FaListOl, FaClipboardList, FaUserCircle, FaUserShield
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = ({ role }) => {
    const adminMenu = [
        { name: "Dashboard",   path: "/admin/dashboard",   icon: <FaTachometerAlt /> },
        { name: "Admins",      path: "/admin/admins",      icon: <FaUserShield /> },
        { name: "Centers",     path: "/admin/centers",     icon: <FaBuilding /> },
        { name: "Users",       path: "/admin/users",       icon: <FaUsers /> },
        { name: "Controllers", path: "/admin/controllers", icon: <FaUserTie /> },
        { name: "Reports",     path: "/admin/reports",     icon: <FaChartBar /> },
    ];

    const userMenu = [
        { name: "Dashboard",        path: "/user/dashboard",      icon: <FaTachometerAlt /> },
        { name: "Book Appointment", path: "/user/book",           icon: <FaCalendarAlt /> },
        { name: "My Appointments",  path: "/user/appointments",   icon: <FaClipboardList /> },
        { name: "My Tokens",        path: "/user/tokens",         icon: <FaTicketAlt /> },
        { name: "Notifications",    path: "/user/notifications",  icon: <FaBell /> },
        { name: "Profile",          path: "/user/profile",        icon: <FaUserCircle /> },
    ];

    const controllerMenu = [
        { name: "Dashboard",        path: "/controller/dashboard",      icon: <FaTachometerAlt /> },
        { name: "Current Queue",    path: "/controller/queue",          icon: <FaListOl /> },
        { name: "Token Management", path: "/controller/tokens",        icon: <FaTicketAlt /> },
        { name: "Notifications",    path: "/controller/notifications",  icon: <FaBell /> },
    ];

    const menu =
        role === "ADMIN" ? adminMenu :
        role === "CONTROLLER" ? controllerMenu : userMenu;

    return (
        <div className="sidebar">
            <div className="sidebar-logo">
                <span>🏥</span>
                <span className="sidebar-brand">DigitalQueue</span>
            </div>
            <nav className="sidebar-nav">
                {menu.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            `menu-link${isActive ? " active" : ""}`
                        }
                    >
                        <span className="menu-icon">{item.icon}</span>
                        {item.name}
                    </NavLink>
                ))}
            </nav>
        </div>
    );
};

export default Sidebar;