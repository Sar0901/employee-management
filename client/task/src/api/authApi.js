import api from "./axios";

export const loginAdmin = (data) =>
  api.post("/admin/login", data);

export const registerAdmin = (data) =>
  api.post("/admin/register", data);
