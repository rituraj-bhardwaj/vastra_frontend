// import React, { useState } from "react";

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const handleChange = (e) => {
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (formData.password !== formData.confirmPassword) {
//       alert("Passwords do not match!");
//       return;
//     }

//     console.log(formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#111827] p-3">

//       <div className="w-full max-w-2xl grid md:grid-cols-2 bg-white rounded-xl overflow-hidden shadow-2xl">

//         {/* Left Section */}
//         <div className="hidden md:flex flex-col justify-between bg-[#27243B] p-6 text-white">

//           <h2 className="text-lg font-bold">
//             VIRTUAL FIT.
//           </h2>

//           <div>
//             <h1 className="text-3xl font-bold leading-tight">
//               Your style.
//               <br />
//               Your fit.
//             </h1>

//             <p className="mt-2 text-xs text-gray-300">
//               Experience the future of fashion with
//               AI-powered virtual try-on.
//             </p>
//           </div>

//           <p className="text-xs text-gray-400">
//             Try before you buy.
//           </p>

//         </div>

//         {/* Right Section */}
//         <div className="px-6 py-5">

//           <h2 className="text-xl font-bold text-gray-900">
//             Create Account
//           </h2>

//           <p className="text-gray-500 text-xs mt-1 mb-4">
//             Join us and discover your perfect style.
//           </p>

//           <form onSubmit={handleSubmit} className="space-y-3">

//             {/* Name */}
//             <div>
//               <label className="block text-xs font-medium mb-1">
//                 Full Name
//               </label>

//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Enter your full name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
//               />
//             </div>

//             {/* Email */}
//             <div>
//               <label className="block text-xs font-medium mb-1">
//                 Email Address
//               </label>

//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Enter your email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
//               />
//             </div>

//             {/* Password */}
//             <div>
//               <label className="block text-xs font-medium mb-1">
//                 Password
//               </label>

//               <input
//                 type="password"
//                 name="password"
//                 placeholder="Create password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//                 minLength={8}
//                 className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
//               />
//             </div>

//             {/* Confirm Password */}
//             <div>
//               <label className="block text-xs font-medium mb-1">
//                 Confirm Password
//               </label>

//               <input
//                 type="password"
//                 name="confirmPassword"
//                 placeholder="Confirm password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 required
//                 className="w-full border border-gray-300 rounded-lg px-3 py-2 text-xs outline-none focus:ring-2 focus:ring-purple-500"
//               />
//             </div>

//             {/* Button */}
//             <button
//               type="submit"
//               className="w-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold py-2.5 rounded-lg transition duration-300"
//             >
//               Create Account →
//             </button>

//           </form>

//           <p className="text-center text-xs text-gray-500 mt-4">
//             Already have an account?
//             <a
//               href="/login"
//               className="text-purple-600 font-semibold ml-1 hover:underline"
//             >
//               Sign In
//             </a>
//           </p>

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Signup;

// import React, { useState } from "react";

// const Signup = () => {
//   const [formData, setFormData] = useState({
//     username: "",
//     password: "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//       <div className="w-full max-w-sm bg-white p-7 rounded-xl shadow-lg">
//         <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//           Create Account
//         </h2>

//         <form onSubmit={handleSubmit} className="space-y-4">
//           {/* Username */}
//           <div>
//             <label className="block text-sm font-medium mb-2">Username</label>

//             <input
//               type="text"
//               placeholder="Enter username"
//               value={formData.username}
//               onChange={(e) =>
//                 setFormData({ ...formData, username: e.target.value })
//               }
//               required
//               className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-purple-500"
//             />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block text-sm font-medium mb-2">Password</label>

//             <input
//               type="password"
//               placeholder="Enter password"
//               value={formData.password}
//               onChange={(e) =>
//                 setFormData({ ...formData, password: e.target.value })
//               }
//               required
//               className="w-full border border-gray-300 rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-purple-500"
//             />
//           </div>

//           {/* Signup Button */}
//           <button
//             type="submit"
//             className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 rounded-lg transition"
//           >
//             Sign Up
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Signup;

import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || "Could not create account");
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-100 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-lg">
        {/* Header */}
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-stone-900">
            Vastra
          </h1>
          <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-amber-700">
            Digital Trial Room
          </p>
          <p className="mt-3 text-sm text-stone-500">
            Create your account to save measurements and virtual looks
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="mb-1 block text-xs font-semibold text-stone-700"
            >
              Full Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="User Name"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-semibold text-stone-700"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="password"
                className="text-xs font-semibold text-stone-700"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-xs font-medium text-stone-500 hover:text-stone-900"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="Minimum 6 characters"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-stone-900"
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1 block text-xs font-semibold text-stone-700"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type={showPassword ? "text" : "password"}
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              className="w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm text-stone-900 outline-none focus:border-stone-900"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-stone-900 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-stone-800 disabled:opacity-60"
          >
            {loading ? "Creating Account..." : "Sign Up"}
          </button>
        </form>

        {/* Footer Link Back to Login */}
        <p className="mt-6 text-center text-xs text-stone-500">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-amber-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
