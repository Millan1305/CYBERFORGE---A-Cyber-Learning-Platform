import { useState } from "react";
import { auth, googleProvider, githubProvider } from "../firebase";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";
import { saveLoginDate } from "../utils/saveLoginDate";

function LoginModal({ show, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  if (!show) return null;

  // 🔥 Email Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      setLoading(true);

      const result = await signInWithEmailAndPassword(auth, email, password);

      // 🔥 SAVE LOGIN DATE
      await saveLoginDate(result.user);

      onClose();
      navigate("/main");

    } catch (err) {
      console.error(err);
      setError("Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Google Login
  const handleGoogleLogin = async () => {
    try {
      setLoading(true);

      const result = await signInWithPopup(auth, googleProvider);

      // 🔥 SAVE LOGIN DATE
      await saveLoginDate(result.user);

      onClose();
      navigate("/main");

    } catch (err) {
      console.error(err);
      setError("Google login failed.");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 GitHub Login
  const handleGithubLogin = async () => {
    try {
      setLoading(true);

      const result = await signInWithPopup(auth, githubProvider);

      // 🔥 SAVE LOGIN DATE
      await saveLoginDate(result.user);

      onClose();
      navigate("/main");

    } catch (err) {
      console.error(err);
      setError("GitHub login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-8 relative">

        {/* Close Button */}
        <button
          className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full 
          text-gray-500 hover:text-white hover:bg-red-500 transition"
          onClick={onClose}
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Login to CyberForge
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          
          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* Email */}
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Password */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />

            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-semibold disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          <p className="text-gray-500 text-center text-sm">
            or continue with
          </p>

          <div className="flex justify-center gap-4">

            {/* Google */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex items-center gap-2 bg-white border py-2 px-4 rounded-md hover:bg-gray-100 transition text-sm shadow"
            >
              <FcGoogle size={20} />
              Google
            </button>

            {/* GitHub */}
            <button
              type="button"
              onClick={handleGithubLogin}
              className="flex items-center gap-2 bg-gray-800 text-white py-2 px-4 rounded-md hover:bg-gray-900 transition text-sm"
            >
              <FaGithub size={20} />
              GitHub
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}

export default LoginModal;