import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../lib/api";
import { SUPERADMIN_CREDENTIALS } from "../utils/constants";
import { toast } from "react-toastify";

const Login: React.FC = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    if (
      username.trim() === SUPERADMIN_CREDENTIALS.email &&
      password === SUPERADMIN_CREDENTIALS.password
    ) {
      const superUser = {
        id: SUPERADMIN_CREDENTIALS.id,
        email: SUPERADMIN_CREDENTIALS.email,
        fullName: SUPERADMIN_CREDENTIALS.fullName,
        role: "superadmin",
      };

      localStorage.setItem("user", JSON.stringify(superUser));
      // localStorage.setItem('token', 'superadmin-jwt-token');
      // localStorage.setItem('role', 'superadmin');

      toast.success("Superadmin sifatida muvaffaqiyatli kirildi! 👑");
      navigate("/dashboard");
      setLoading(false);
      return;
    }

    try {
      const response = await api.post("/auth/admin/login", {
        username,
        password,
      });

      if (response.data.success) {
        const token = response.data.data.token;
        const user = response.data.data.user || response.data.data;

        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        // localStorage.setItem('role', 'admin');

        toast.success("Admin sifatida kirildi!");
        navigate("/dashboard");
      }
    } catch (err: any) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.status === 401) {
        setError("Noto'g'ri username yoki parol");
      } else {
        setError("Server bilan bog'lanib bo'lmadi");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-gray-900">HMHY</h1>
          <p className="text-gray-600 mt-2 text-lg">Admin Panel</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-10">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="mb-6 text-sm text-gray-600 hover:text-gray-900 underline"
          >
            ← Orqaga (rol tanlash)
          </button>
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">
            Tizimga kirish
          </h2>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username yoki Email
              </label>
              <input
                type="text"
                placeholder="admin@gmail.com"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                disabled={loading}
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition disabled:opacity-70"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Parol
              </label>
              <input
                type="password"
                placeholder="Parolni kiriting"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                className="w-full px-5 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 transition disabled:opacity-70"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-500 text-white font-semibold py-4 rounded-xl hover:bg-teal-600 transition duration-200 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span>Kirilmoqda...</span>
                </>
              ) : (
                "Kirish"
              )}
            </button>
          </form>

          <p className="text-center text-xs text-gray-500 mt-8">
            © 2026 HMHY. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
