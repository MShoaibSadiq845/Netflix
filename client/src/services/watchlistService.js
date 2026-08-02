import api from "./api";

export const toggleWatchlistApi = async (videoId) => {
  const response = await api.post(`/watchlist/${videoId}`);
  return response.data;
};

export const getWatchlistApi = async () => {
  const response = await api.get("/watchlist");
  return response.data;
};
