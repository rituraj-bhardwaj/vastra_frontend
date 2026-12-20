
import React, { useState } from "react";

const Signup = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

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
        <div className="px-6 py-5">

          <h2 className="text-xl font-bold text-gray-900">
            Create Account
          </h2>

          <p className="text-gray-500 text-xs mt-1 mb-4">
            Join us and discover your perfect style.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">

            {/* Name */}
            <div>
              <label className="block text-xs font-medium mb-1">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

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
                placeholder="Create password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={8}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-medium mb-1">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-lg transition duration-300"
            >
              Create Account →
            </button>

          </form>

          <p className="text-center text-xs text-gray-500 mt-4">
            Already have an account?
            <a
              href="/login"
              className="text-purple-600 font-semibold ml-1 hover:underline"
            >
              Sign In
            </a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Signup;
