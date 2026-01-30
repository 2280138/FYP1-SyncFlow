import api from "./api";

/* GET ALL USERS */
export const getAllUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};

/* CREATE USER (ADMIN) */
export const createUser = async (data) => {
  const res = await api.post("/users", data);
  return res.data;
};

/* UPDATE USER (ADMIN) */
export const updateUser = async (id, data) => {
  const res = await api.put(`/users/${id}`, data);
  return res.data;
};

/* DEACTIVATE USER (ADMIN) */
export const deactivateUser = async (id) => {
  const res = await api.patch(`/users/${id}/deactivate`);
  return res.data;
};

/* DELETE USER (ADMIN) */
export const deleteUser = async (id) => {
  const res = await api.delete(`/users/${id}`);
  return res.data;
};
