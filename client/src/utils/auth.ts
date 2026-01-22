export const isAdminAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const logoutAdmin = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
};
