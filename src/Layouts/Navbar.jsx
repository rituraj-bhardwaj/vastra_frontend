
import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="w-full bg-[#27243B] text-white px-8 py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between">

        <h1 className="text-xl font-bold tracking-wide">
          VIRTUAL FIT.
        </h1>

        <div className="flex items-center gap-8">

          <Link to="/" className="text-sm hover:text-purple-400 transition">
            Home
          </Link>

          <Link to="/login" className="text-sm hover:text-purple-400 transition">
            Login
          </Link>

          <Link to="/signup" className="text-sm hover:text-purple-400 transition">
            Signup
          </Link>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
