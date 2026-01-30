import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Splash = () => {
  const navigate = useNavigate();

  useEffect(() => {
        const timer = setTimeout(() => navigate("/landing"), 2000);
        return () => clearTimeout(timer);
  }, []);


  return (
    <div className="h-screen flex items-center justify-center bg-gray-900">
      <h1 className="text-5xl font-bold text-white animate-pulse">
        SyncFlow
      </h1>
    </div>
  );
};

export default Splash;
