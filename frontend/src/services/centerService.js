import API from "./api";

export const getCenters = () =>
    API.get("/api/centers");

export const createCenter = (data) =>
    API.post("/api/centers", data);

export const updateCenter = (id, data) =>
    API.put(`/api/centers/${id}`, data);

export const deleteCenter = (id) =>
    API.delete(`/api/centers/${id}`);

export const searchCenters = (keyword) =>
    API.get(`/api/centers?keyword=${keyword}`);