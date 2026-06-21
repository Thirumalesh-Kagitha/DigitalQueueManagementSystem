import API from "./api";

export const getControllers = () =>
    API.get("/api/controllers");

export const createController = (data) =>
    API.post("/api/controllers", data);

export const deleteController = (id) =>
    API.delete(`/api/controllers/${id}`);