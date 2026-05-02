import api from "./axios";

export const getEmployees = () => api.get("/get");
export const addEmployee = (data) => api.post("/add", data);
export const updateEmployee = (id, data) =>
  api.put(`/update/${id}`, data);
export const deleteEmployee = (id) =>
  api.delete(`/delete/${id}`);
export const getDepartments = () =>
  api.get("/get/departments");
