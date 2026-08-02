import api from "./api";

export const fetchAllUsersApi = async () => {
  const response = await api.get("/admin/users");
  return response.data;
};

export const toggleBlockUserApi = async (userId) => {
  const response = await api.put(`/admin/users/block/${userId}`);
  return response.data;
};

export const fetchAdminVideosApi = async () => {
  const response = await api.get("/admin/videos");
  return response.data;
};

export const toggleVideoVisibilityApi = async (videoId) => {
  const response = await api.put(`/admin/videos/visibility/${videoId}`);
  return response.data;
};

export const uploadVideoApi = async (formData) => {
  const response = await api.post("/videos/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};