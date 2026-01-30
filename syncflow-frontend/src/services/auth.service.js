import api from "./api";

export const registerUser = (data) =>
  api.post("/auth/register", data);

export const loginUser = (data) =>
  api.post("/auth/login", data);

export const verifyOtp = (data) =>
  api.post("/auth/verify-otp", data);

export const forgotPassword = (email) =>
  api.post("/auth/forgot-password", { email });

export const resetPassword = (data) =>
  api.post("/auth/reset-password", data);

export const changePassword = (data) =>
  api.post("/auth/change-password", data);

export const updateProfile = (data) =>
  api.put("/auth/update-profile", data);
