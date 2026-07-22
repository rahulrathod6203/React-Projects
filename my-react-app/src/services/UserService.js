import { userApi } from "../api/userApi";

const userService = {
  getProfile() {
    return userApi.get("/user-profile/me");
  },

  updateProfile(user) {
    return userApi.put("/user-profile/me", user);
  },

  deleteProfile(user) {
    return userApi.put("/user-profile/me");
  },
};

export default userService;
