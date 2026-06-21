import API from "./api";

export const getDailyReport = () =>
    API.get("/api/reports/daily");

export const getWeeklyReport = () =>
    API.get("/api/reports/weekly");

export const getMonthlyReport = () =>
    API.get("/api/reports/monthly");
