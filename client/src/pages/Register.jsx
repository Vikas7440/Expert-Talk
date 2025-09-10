import React from "react";

function Register() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-t from-orange-300  to-white">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-[90%] max-w-md">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
          Create an Account
        </h2>

        {/* Form */}
        <form className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              required
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Re-enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:outline-none"
              required
            />
          </div>

          {/* Register Button */}
          <button
            type="submit"
            className="w-full py-2 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600 transition"
          >
            Register
          </button>

          {/* Already have an account? */}
          <div className="text-center text-sm text-gray-600 mt-3">
            Already have an account?{" "}
            <a href="/login" className="hover:text-orange-500 font-medium">
              Login
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Register;
