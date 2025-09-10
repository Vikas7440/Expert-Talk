import React from "react";

function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-t from-orange-300  to-white">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-[90%] max-w-md">
        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-orange-500 mb-6">
          Login to Your Account
        </h2>

        {/* Form */}
        <form className="space-y-5">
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

          {/* Login Button */}
          <button
            type="submit"
            className="w-full py-2 bg-orange-500 text-black font-semibold rounded-lg hover:bg-orange-600 transition"
          >
            Login
          </button>

          {/* Forgot Password + Signup */}
          <div className="flex justify-between text-sm text-gray-600 mt-3">
            <a href="#" className="hover:text-orange-500">
              Forgot Password?
            </a>
            <a href="/register" className="hover:text-orange-500">
              Create Account
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
