import API from "./api";

export const getNotifications = (userId) =>
    API.get(`/api/notifications/user/${userId}`);

export const getUnreadCount = (userId) =>
    API.get(`/api/notifications/unread-count/${userId}`);

export const markAllRead = (userId) =>
    API.put(`/api/notifications/mark-read/${userId}`);
