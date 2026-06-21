import API from "./api";

export const getQueues = () =>
    API.get("/api/queues");

export const getQueueById = (id) =>
    API.get(`/api/queues/${id}`);

export const callNextToken = (queueId) =>
    API.put(`/api/queues/next/${queueId}`);

export const pauseQueue = (queueId) =>
    API.put(`/api/queues/pause/${queueId}`);

export const resumeQueue = (queueId) =>
    API.put(`/api/queues/resume/${queueId}`);