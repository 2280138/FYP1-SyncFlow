import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { resetPassword } from "../../services/auth.service";

const ResetPassword = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    code: "",
    newPassword: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
    await resetPassword(form);
    alert("Password reset successful");
    navigate("/login");
  } catch (error) {
    alert(error.response?.data?.message || "Reset failed");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        <button
          onClick={() => navigate(-1)}
          className="text-sm text-indigo-600 mb-4 hover:underline"
        >
          ← Back
        </button>

        <h2 className="text-2xl font-bold text-center mb-6">
          Reset Password
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full border rounded-lg px-4 py-3"
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="code"
            placeholder="OTP Code"
            className="w-full border rounded-lg px-4 py-3"
            onChange={handleChange}
            required
          />

          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            className="w-full border rounded-lg px-4 py-3"
            onChange={handleChange}
            required
          />

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
