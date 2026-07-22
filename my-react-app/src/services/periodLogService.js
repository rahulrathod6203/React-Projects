import { periodLogApi } from "../api/periodLogApi";

const periodLogService = {
  getAllLogs() {
    return periodLogApi.get("/period-logs");
  },

  getLogById(id) {
    return periodLogApi.get(`/period-logs/${id}`);
  },

  saveLog(log) {
    return periodLogApi.post("/period-logs", log);
  },

  updateLog(id, log) {
    return periodLogApi.put(`/period-logs/${id}`, log);
  },

  deleteLog(id) {
    return periodLogApi.delete(`/period-logs/${id}`);
  },
};

export default periodLogService;
