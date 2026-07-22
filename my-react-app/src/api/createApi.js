import axios from "axios";

export const createApi = (baseURL) => {
  const api = axios.create({ baseURL });

  api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    console.log("Headers:", config.headers);
    return config;
  });

  return api;
};
