import axios from "axios";
import { getToken } from "./AuthService";

axios.interceptors.request.use(
  (config) => {
    const token = getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export const getAllPeriodLogs = () => {
  return axios
    .get("http://localhost:9092/api/v1/period-logs")
    .then((response) => response.data.content)
    .catch((error) => {
      console.log(error.response);
      return [];
    });
};
