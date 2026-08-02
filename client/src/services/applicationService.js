import api from "./api";

export const submitApplicationApi = async (formData) => {
  const response = await api.post("/applications", formData);
  return response.data;
};

export const fetchAllApplicationsApi = async () => {
  const response = await api.get("/applications");
  return response.data;
};

export const replyToApplicationApi = async (id, message) => {
  const response = await api.post(`/applications/${id}/reply`, { message });
  return response.data;
};

export const toggleReadApplicationApi = async (id) => {
  const response = await api.put(`/applications/${id}/read`);
  return response.data;
};

export const deleteApplicationApi = async (id) => {
  const response = await api.delete(`/applications/${id}`);
  return response.data;
};
