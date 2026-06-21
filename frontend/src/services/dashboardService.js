import API from "./api";

export const getAdminDashboard = () =>
    API.get("/api/dashboard/admin");

export const getControllerDashboard = (centerId) =>
    API.get(`/api/dashboard/controller/${centerId}`);