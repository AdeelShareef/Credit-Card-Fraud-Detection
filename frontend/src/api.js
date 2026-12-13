import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
});

export const getHealth = () => api.get("/health");
export const getMetrics = () => api.get("/metrics");
export const getDemo = () => api.get("/demo");

export const uploadTransactions = (file) => {
  const formData = new FormData();
  formData.append("file", file);
  return api.post("/predict", formData);
};
