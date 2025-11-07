import React, { useState } from "react";
import { Link } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Validation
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
      alert("Navigating to profile page...");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 px-6">
      <div className="bg-slate-800 bg-opacity-80 backdrop-blur-xl rounded-2xl shadow-2xl w-full max-w-md p-8 border border-blue-900 border-opacity-30">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-400 text-sm">
            Sign in to continue your learning journey
          </p>
        </div>

        {/* Form */}
        <div className="space-y-5">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Email Address
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-3 w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-900 bg-opacity-50 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Password
            </label>
            <div className="relative">
              <svg className="absolute left-3 top-3 w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
              </svg>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-slate-900 bg-opacity-50 border border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          {error && (
            <div className="text-red-400 text-sm text-center bg-red-900 bg-opacity-20 border border-red-800 rounded-lg py-2 px-3">
              ⚠️ {error}
            </div>
          )}

          {success && (
            <div className="text-green-400 text-sm text-center bg-green-900 bg-opacity-20 border border-green-800 rounded-lg py-2 px-3">
              ✅ {success}
            </div>
          )}

          <button
            onClick={handleLogin}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold shadow-lg hover:from-blue-700 hover:to-purple-700 hover:scale-105 transition-all duration-300"
          >
            Sign In
          </button>
        </div>

        {/* Footer Links */}
        <div className="flex justify-between items-center text-sm text-gray-400 mt-6">
          <button className="hover:text-blue-400 transition-colors">
            Forgot Password?
          </button>
          <p>
            New user?{" "}
            <Link to="/signup"><button className="text-blue-400 hover:text-blue-300 hover:underline transition-colors">
              Sign Up
            </button></Link> 
          </p>
        </div>

        {/* Divider */}
        <div className="flex items-center justify-center mt-8 mb-6">
          <div className="border-t border-slate-700 flex-1"></div>
          <span className="mx-4 text-gray-500 text-sm">or continue with</span>
          <div className="border-t border-slate-700 flex-1"></div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-3 gap-3">
          <button className="p-3 rounded-lg bg-slate-900 bg-opacity-50 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 transition-all flex items-center justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
              alt="Google"
              className="h-5 w-5"
            />
          </button>
          <button className="p-3 rounded-lg bg-slate-900 bg-opacity-50 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 transition-all flex items-center justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
              alt="Facebook"
              className="h-5 w-5"
            />
          </button>
          <button className="p-3 rounded-lg bg-slate-900 bg-opacity-50 border border-slate-700 hover:bg-slate-700 hover:border-slate-600 transition-all flex items-center justify-center">
            <img
              src="https://cdn-icons-png.flaticon.com/512/1384/1384014.png"
              alt="GitHub"
              className="h-5 w-5"
            />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;