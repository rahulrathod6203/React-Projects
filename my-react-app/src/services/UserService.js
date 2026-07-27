import { apiGateway } from "../api/apiGateway";

const userService = {
  getProfile() {
    return apiGateway.get("/profiles/me");
  },

  updateProfile(user) {
    return apiGateway.put("/profiles/me", user);
  },

  deleteProfile(user) {
    return apiGateway.put("/profiles/me");
  },
};

export default userService;
