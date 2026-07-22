export const getToken = () => {
  return localStorage.getItem("token");
};

export const getRole = () => {
  return localStorage.getItem("role");
};

export const getEmail = () => {
  return localStorage.getItem("email");
};

export const isLoggedIn = () => {
  return !!getToken();
};

export const isAdmin = () => {
  return getRole() === "ROLE_ADMIN";
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("email");
  localStorage.removeItem("role");
};
