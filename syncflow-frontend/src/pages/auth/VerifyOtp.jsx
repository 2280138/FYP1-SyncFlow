import { useState } from "react";
import { verifyOtp } from "../../services/auth.service";
import { useAuth } from "../../hooks/useAuth";
import { useLocation, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode"; // ✅ CORRECT IMPORT

const VerifyOtp = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { login } = useAuth();
  const [otp, setOtp] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await verifyOtp({
        email: state?.email,
        otp,
      });

      const token = res.data.token;

      // ✅ Save token
      login(token);

      // ✅ Decode token to get role
      const decoded = jwtDecode(token);
      const role = decoded.role; // backend se role aani chahiye

      alert("OTP verified successfully");

      // ✅ ROLE BASED REDIRECT
      if (role === "admin") {
        navigate("/dashboard/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (error) {
      alert(error.response?.data?.message || "OTP verification failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <form
        onSubmit={submit}
        className="bg-gray-800 p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h2 className="text-2xl font-bold text-white text-center mb-6">
          Verify OTP
        </h2>

        <p className="text-gray-400 text-sm text-center mb-4">
          Enter the 6-digit code sent to your email
        </p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          className="w-full px-4 py-3 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-6 text-center tracking-widest"
          required
        />

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition"
        >
          Verify OTP
        </button>
      </form>
    </div>
  );
};

export default VerifyOtp;
