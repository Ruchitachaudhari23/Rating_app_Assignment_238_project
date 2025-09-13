import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function LogoutUser() {
  const navigate = useNavigate();
  useEffect(() => {
    localStorage.removeItem("token");
    navigate("/login");
  }, [navigate]);
  return (
    <div className="p-6 text-center bg-black min-h-screen flex items-center justify-center">
      <p className="text-purple-400 text-xl">Logging out...</p>
    </div>
  );
}
