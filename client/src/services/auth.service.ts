import api from "./api";

export const login = async (username: string) => {
  const response = await api.post("/auth/login", {
    username,
  });

  const { token, user, role } = response.data;

  localStorage.setItem("token", token);
  localStorage.setItem("user", user);
  localStorage.setItem("role", role);

  return response.data;
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("role");
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};

export const isAdmin = () => {
  return localStorage.getItem("role") === "Admin";
};
