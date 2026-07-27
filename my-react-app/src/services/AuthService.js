import { apiGateway } from "../api/apiGateway";

const authService = {
  login(credentials) {
    return apiGateway.post("/auth/login", credentials);
  },

  register(user) {
    return apiGateway.post("/auth/register", user);
  },
};

export default authService;
