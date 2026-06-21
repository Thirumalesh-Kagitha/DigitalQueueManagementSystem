import API from "./api";

export const getTokens = () =>
    API.get("/api/tokens");

export const getTokensByUser = (userId) =>
    API.get(`/api/tokens/user/${userId}`);

export const generateToken = (userId, centerId) =>
    API.post(`/api/tokens/generate?userId=${userId}&centerId=${centerId}`);

export const callNextToken = (tokenId) =>
    API.put(`/api/tokens/call/${tokenId}`);

export const skipToken = (tokenId) =>
    API.put(`/api/tokens/skip/${tokenId}`);

export const completeToken = (tokenId) =>
    API.put(`/api/tokens/complete/${tokenId}`);