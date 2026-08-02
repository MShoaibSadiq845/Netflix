import api from "./api";

export const fetchVideosApi = async (genre) => {
  const url = genre ? `/videos?genre=${genre}` : "/videos";
  const response = await api.get(url);
  return response.data;
};

export const fetchVideoByIdApi = async (id) => {
  const response = await api.get(`/videos/${id}`);
  return response.data;
};

export const downloadVideoApi = async (id) => {
  const response = await api.get(`/videos/download/${id}`, {
    responseType: "blob",
  });
  return response.data;
};