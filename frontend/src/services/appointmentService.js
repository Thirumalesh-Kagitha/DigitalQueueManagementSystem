import API from "./api";

export const createAppointment = (data) =>
    API.post("/api/appointments", data);

export const getAllAppointments = () =>
    API.get("/api/appointments");

export const getAppointmentsByUser = (userId) =>
    API.get(`/api/appointments/user/${userId}`);

export const approveAppointment = (id) =>
    API.put(`/api/appointments/approve/${id}`);

export const rejectAppointment = (id) =>
    API.put(`/api/appointments/reject/${id}`);

export const cancelAppointment = (id) =>
    API.delete(`/api/appointments/${id}`);