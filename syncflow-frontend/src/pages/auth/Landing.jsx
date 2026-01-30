import { useNavigate } from "react-router-dom";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
      <div className="bg-white rounded-2xl shadow-xl p-10 w-full max-w-md text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome to <span className="text-indigo-600">SyncFlow</span>
        </h1>
        <p className="text-gray-500 mb-8">
          Manage your workflow smartly
        </p>

        <div className="flex gap-4">
          <button
            onClick={() => navigate("/login")}
            className="w-1/2 bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>

          <button
            onClick={() => navigate("/register")}
            className="w-1/2 border border-indigo-600 text-indigo-600 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
};

export default Landing;
