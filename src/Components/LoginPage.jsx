import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FaEnvelope, FaLock, FaUserCircle } from "react-icons/fa";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  // ✅ Basic Validation
  const validateForm = () => {
    if (!email) return "Email is required";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email address";
    if (password.length < 6) return "Password must be at least 6 characters";
    return null;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const validationError = validateForm();
    if (validationError) return setError(validationError);

    // Simulated login success
    setSuccess("Login successful! Redirecting...");
    setTimeout(() => {
      navigate("/profile");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 via-white to-gray-200 text-gray-800 px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 border border-gray-200"
      >
        {/* Header */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-center mb-8"
        >
          <FaUserCircle className="mx-auto text-6xl text-blue-500 drop-shadow-md" />
          <h2 className="text-3xl font-extrabold mt-3 text-gray-800">
            Login
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Sign in to continue your learning dashboard
          </p>
        </motion.div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-6">
          <div className="relative">
            <FaEnvelope className="absolute left-3 top-3.5 text-gray-400 text-lg" />
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            />
          </div>

          <div className="relative">
            <FaLock className="absolute left-3 top-3.5 text-gray-400 text-lg" />
            <input
              type="password"
              placeholder="Password (min 6 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-gray-50 border border-gray-300 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all"
            />
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-500 text-sm text-center"
            >
              ⚠️ {error}
            </motion.p>
          )}

          {success && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-600 text-sm text-center"
            >
              ✅ {success}
            </motion.p>
          )}

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            type="submit"
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold shadow-md hover:bg-blue-700 transition duration-200"
          >
            Sign In
          </motion.button>
        </form>

        {/* Footer Links */}
        <div className="flex justify-between items-center text-sm text-gray-600 mt-6">
          <Link to="/forgot-password" className="hover:text-blue-500">
            Forgot Password?
          </Link>
          <p>
            New user?{" "}
            <Link to="/signup" className="text-blue-500 hover:underline">
              Create Account
            </Link>
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center mt-6">
          <div className="border-t border-gray-200 w-1/3"></div>
          <span className="mx-3 text-gray-400 text-sm">or sign in with</span>
          <div className="border-t border-gray-200 w-1/3"></div>
        </div>

        {/* Social Buttons */}
        <div className="flex justify-center gap-4 mt-5">
          <button className="p-3 rounded-full border border-gray-300 hover:bg-gray-100 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
              alt="Google"
              className="h-6 w-6"
            />
          </button>
          <button className="p-3 rounded-full border border-gray-300 hover:bg-gray-100 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
              alt="Facebook"
              className="h-6 w-6"
            />
          </button>
          <button className="p-3 rounded-full border border-gray-300 hover:bg-gray-100 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1384/1384014.png"
              alt="GitHub"
              className="h-6 w-6"
            />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;
