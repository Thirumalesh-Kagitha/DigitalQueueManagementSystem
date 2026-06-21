import API from "./api";

export const getUsers = () =>
    API.get("/api/users");

export const getUserById = (id) =>
    API.get(`/api/users/${id}`);

export const updateUser = (id, data) =>
    API.put(`/api/users/${id}`, data);

export const deleteUser = (id) =>
    API.delete(`/api/users/${id}`);