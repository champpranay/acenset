"use client";

import { Mail, Lock, User, ArrowRight, Chrome } from "lucide-react";
import React from "react";

export default function SignupPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900/90 to-black text-white flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-md bg-gray-950 border border-gray-800 rounded-2xl p-8 shadow-xl">

        {/* Title */}
        <h1 className="text-3xl font-extrabold tracking-tight text-center mb-2">
          Create Account
        </h1>
        <p className="text-gray-400 text-center mb-10">
          Sign up to start your preparation
        </p>

        {/* SIGNUP FORM */}
        <form className="space-y-6">

          {/* Full Name */}
          <div className="flex flex-col gap-2">
            <label className="text-gray-300 text-sm">Full Name</label>
            <div className="flex items-center gap-3 bg-black border border-gray-800 rounded-xl px-4 py-3">
              <User className="w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Your Name"
                className="bg-transparent outline-none w-full text-white placeholder-gray-500 text-sm"
              />
            </div>
          </div>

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

          {/* Signup button */}
          <button
            type="submit"
            className="w-full mt-2 bg-white text-black font-semibold py-3 rounded-xl 
                       hover:opacity-90 transition-all flex items-center justify-center gap-2"
          >
            Sign Up
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Separator */}
        <div className="flex items-center my-8">
          <hr className="flex-grow border-gray-800" />
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <hr className="flex-grow border-gray-800" />
        </div>

        {/* SIGNUP WITH GOOGLE */}
        <button
          className="w-full bg-gray-900 border border-gray-800 py-3 rounded-xl
                     hover:bg-gray-800 transition-all flex items-center justify-center gap-3"
        >
          <Chrome className="w-5 h-5 text-white" />
          <span className="text-white font-medium text-sm">
            Sign Up with Google
          </span>
        </button>

        {/* Login link */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <a href="/login" className="text-white hover:underline">
            Login
          </a>
        </p>

      </div>
    </div>
  );
}
