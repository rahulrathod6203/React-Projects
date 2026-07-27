import { apiGateway } from "../api/apiGateway";

const periodLogService = {
  getAllLogs() {
    return apiGateway.get("/period-logs");
  },

  getLogById(id) {
    return apiGateway.get(`/period-logs/${id}`);
  },

  saveLog(log) {
    return apiGateway.post("/period-logs", log);
  },

  updateLog(id, log) {
    return apiGateway.put(`/period-logs/${id}`, log);
  },

  deleteLog(id) {
    return apiGateway.delete(`/period-logs/${id}`);
  },
};

export default periodLogService;
