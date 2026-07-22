import authApi from "../api/authApi";

const authService = {
  login(credentials) {
    return authApi.post("/auth/login", credentials);
  },

  register(user) {
    return authApi.post("/auth/register", user);
  },
};

export default authService;
