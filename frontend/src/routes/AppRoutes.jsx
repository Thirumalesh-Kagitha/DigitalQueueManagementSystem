import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import HomePage   from "../pages/home/HomePage";
import Login      from "../pages/auth/Login";
import Register   from "../pages/auth/Register";
import AdminSetup from "../pages/auth/AdminSetup";

import AdminLayout      from "../layouts/AdminLayout";
import UserLayout       from "../layouts/UserLayout";
import ControllerLayout from "../layouts/ControllerLayout";

import ProtectedRoute from "../components/Common/ProtectedRoute";

import AdminDashboard    from "../pages/admin/Dashboard/AdminDashboard";
import ManageAdmins     from "../pages/admin/Admins/ManageAdmins";
import ManageCenters    from "../pages/admin/Centers/ManageCenters";
import ManageUsers      from "../pages/admin/Users/ManageUsers";
import ManageControllers from "../pages/admin/Controllers/ManageControllers";
import Reports           from "../pages/admin/Reports/Reports";

import ControllerDashboard     from "../pages/controller/Dashboard/ControllerDashboard";
import CurrentQueue            from "../pages/controller/Queue/CurrentQueue";
import TokenManagement         from "../pages/controller/Tokens/TokenManagement";
import ControllerNotifications from "../pages/controller/Notifications/ControllerNotifications";

import UserDashboard  from "../pages/user/Dashboard/UserDashboard";
import BookAppointment from "../pages/user/Appointment/BookAppointment";
import MyAppointments from "../pages/user/Appointment/MyAppointments";
import MyTokens       from "../pages/user/Tokens/MyTokens";
import Notifications  from "../pages/user/Notifications/Notifications";
import Profile        from "../pages/user/Profile/Profile";

const AppRoutes = () => (
    <BrowserRouter>
        <Routes>

            {/* Public */}
            <Route path="/"           element={<Navigate to="/home" replace />} />
            <Route path="/home"       element={<HomePage />} />
            <Route path="/login"      element={<Login />} />
            <Route path="/register"   element={<Register />} />
            <Route path="/admin-setup" element={<AdminSetup />} />

            {/* Admin */}
            <Route path="/admin" element={
                <ProtectedRoute allowedRoles={["ADMIN"]}><AdminLayout /></ProtectedRoute>
            }>
                <Route path="dashboard"   element={<AdminDashboard />} />
                <Route path="admins"      element={<ManageAdmins />} />
                <Route path="centers"     element={<ManageCenters />} />
                <Route path="users"       element={<ManageUsers />} />
                <Route path="controllers" element={<ManageControllers />} />
                <Route path="reports"     element={<Reports />} />
            </Route>

            {/* Controller */}
            <Route path="/controller" element={
                <ProtectedRoute allowedRoles={["CONTROLLER"]}><ControllerLayout /></ProtectedRoute>
            }>
                <Route path="dashboard"     element={<ControllerDashboard />} />
                <Route path="queue"         element={<CurrentQueue />} />
                <Route path="tokens"        element={<TokenManagement />} />
                <Route path="notifications" element={<ControllerNotifications />} />
            </Route>

            {/* User */}
            <Route path="/user" element={
                <ProtectedRoute allowedRoles={["USER"]}><UserLayout /></ProtectedRoute>
            }>
                <Route path="dashboard"     element={<UserDashboard />} />
                <Route path="book"          element={<BookAppointment />} />
                <Route path="appointments"  element={<MyAppointments />} />
                <Route path="tokens"        element={<MyTokens />} />
                <Route path="notifications" element={<Notifications />} />
                <Route path="profile"       element={<Profile />} />
            </Route>

        </Routes>
    </BrowserRouter>
);

export default AppRoutes;