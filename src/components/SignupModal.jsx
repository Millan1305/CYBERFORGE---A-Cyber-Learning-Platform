// src/components/SignupModal.jsx
import { useState } from "react";
import { auth, googleProvider, githubProvider } from "../firebase";
import { createUserWithEmailAndPassword, updateProfile, signInWithPopup } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

function SignupModal({ show, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  if (!show) return null;

  // Signup
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
       setLoading(true);
    const result = await signInWithPopup(auth, googleProvider);

    // 🔥 create firestore user automatically
    await createUserIfNotExists(result.user);


      onClose();
      navigate("/main");

    } catch (err) {
      setError("Signup failed. Try again.");
    }finally {
    setLoading(false);
  }
  };

  // Google signup
  const handleGoogleSignup = async () => {
    try {
       setLoading(true);
    const result = await signInWithPopup(auth, googleProvider);

    // 🔥 create firestore user automatically
    await createUserIfNotExists(result.user);

      onClose();
      navigate("/main");
    } catch {
      setError("Google signup failed");
    }finally {
    setLoading(false);
  }
  };

  // Github signup
  const handleGithubSignup = async () => {
    try {
      await signInWithPopup(auth, githubProvider);
       setLoading(true);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);

    // update displayName
    await updateProfile(userCredential.user, { displayName: name });

    // 🔥 Create Firestore document
    await createUserIfNotExists(userCredential.user);

      onClose();
      navigate("/main");
    } catch {
      setError("Github signup failed");
    }finally {
    setLoading(false);
  }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-8 relative">

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full 
          text-gray-500 hover:text-white hover:bg-red-500 transition"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
          Create Account
        </h2>

        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>

          {error && (
            <p className="text-red-500 text-sm text-center">{error}</p>
          )}

          {/* Name */}
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Email */}
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
            className="border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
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

          {/* Confirm password */}
          <input
            type={showPassword ? "text":"password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e)=>setConfirmPassword(e.target.value)}
            className="border px-4 py-2 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* Signup button */}
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition font-semibold"
          >
            Sign Up
          </button>

        </form>

        {/* Social Signup */}
        <p className="text-gray-500 text-center mt-4 text-sm">
          Or sign up with
        </p>

        <div className="grid grid-cols-2 gap-4 mt-3">

          {/* Google */}
          <button
            type="button"
            onClick={handleGoogleSignup}
            className="flex items-center justify-center gap-2 bg-white border py-2 rounded-lg hover:shadow-md transition text-sm font-medium w-full"
          >
            <FcGoogle size={20} />
            <span className="text-gray-700">Google</span>
          </button>

          {/* GitHub */}
          <button
            type="button"
            onClick={handleGithubSignup}
            className="flex items-center justify-center gap-2 bg-black text-white py-2 rounded-lg hover:bg-gray-900 transition text-sm font-medium w-full"
          >
            <FaGithub size={20} />
            <span>GitHub</span>
          </button>

        </div>
      </div>
        </div>
  );
}

export default SignupModal;