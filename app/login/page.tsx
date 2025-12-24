"use client";

import { Mail, Lock, ArrowRight, Chrome } from "lucide-react";
import React, { useState } from "react";

export default function LoginPage() {
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = () => {
    setLoading(true);
    // TODO: Replace with your Google OAuth logic
    console.log("Google Login Triggered");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900/90 to-black text-white flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-md bg-gray-950 border border-gray-800 rounded-2xl p-8 shadow-xl">
        {/* Title */}
        <h1 className="text-3xl font-extrabold tracking-tight text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-gray-400 text-center mb-10">
          Login to continue your preparation
        </p>

        {/* LOGIN FORM */}
        <form className="space-y-6">
          {/* Email */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-300 text-sm">Email</label>
            <div className="flex items-center gap-3 bg-black border border-gray-800 rounded-xl px-4 py-3">
              <Mail className="w-5 h-5 text-gray-400" />
              <input
                type="email"
                placeholder="you@example.com"
                className="bg-transparent outline-none w-full text-white placeholder-gray-500 text-sm"
              />
            </div>
          </div>

          {/* Password */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-300 text-sm">Password</label>
            <div className="flex items-center gap-3 bg-black border border-gray-800 rounded-xl px-4 py-3">
              <Lock className="w-5 h-5 text-gray-400" />
              <input
                type="password"
                placeholder="••••••••"
                className="bg-transparent outline-none w-full text-white placeholder-gray-500 text-sm"
              />
            </div>
          </div>

          {/* Login button */}
          <button
            type="submit"
            className="w-full mt-2 bg-white text-black font-semibold py-3 rounded-xl 
                       hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            Login
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Separator */}
        <div className="flex items-center my-8">
          <hr className="flex-grow border-gray-800" />
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <hr className="flex-grow border-gray-800" />
        </div>

        {/* LOGIN WITH GOOGLE */}
        <button
          onClick={handleGoogleLogin}
          className="w-full bg-gray-900 border border-gray-800 py-3 rounded-xl
                     hover:bg-gray-800 transition-all flex items-center justify-center gap-3"
        >
          <Chrome className="w-5 h-5 text-white" />
          <span className="text-white font-medium text-sm">
            Continue with Google
          </span>
        </button>

        {/* Signup link */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Don’t have an account?{" "}
          <a href="/signup" className="text-white hover:underline">
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
