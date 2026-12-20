
import React, { useState } from "react";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#111827] p-3">

      <div className="w-full max-w-2xl grid md:grid-cols-2 bg-white rounded-xl overflow-hidden shadow-2xl">

        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-between bg-[#27243B] p-6 text-white">

          <h2 className="text-lg font-bold">
            VIRTUAL FIT.
          </h2>

          <div>
            <h1 className="text-3xl font-bold leading-tight">
              Your style.
              <br />
              Your fit.
            </h1>

            <p className="mt-2 text-xs text-gray-300">
              Experience the future of fashion with
              AI-powered virtual try-on.
            </p>
          </div>

          <p className="text-xs text-gray-400">
            Try before you buy.
          </p>

        </div>

        {/* Right Section */}
        <div className="px-6 py-7 flex flex-col justify-center">

          <h2 className="text-xl font-bold text-gray-900">
            Welcome Back!
          </h2>

          <p className="text-gray-500 text-xs mt-1 mb-5">
            Login to continue your virtual fashion journey.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-xs font-medium mb-1">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-medium mb-1">
                Password
              </label>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <a
                href="/forgot-password"
                className="text-xs text-purple-600 hover:underline"
              >
                Forgot Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-lg transition duration-300"
            >
              Login →
            </button>

          </form>

          <p className="text-center text-xs text-gray-500 mt-5">
            Don't have an account?
            <a
              href="/signup"
              className="text-purple-600 font-semibold ml-1 hover:underline"
            >
              Sign Up
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;
