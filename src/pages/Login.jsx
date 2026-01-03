import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    // In a real app, you would authenticate here
    // Then navigate to dashboard
    navigate("/dashboard");
  };

  const handleSignup = () => {
    alert("Sign up functionality would be implemented here");
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    alert("Password reset functionality would be implemented here");
  };

  const handleHelp = (e) => {
    e.preventDefault();
    alert("Help & support functionality would be implemented here");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center p-5 font-sans">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-10 md:p-12 text-center">
          {/* Hero Image */}
          <div className="relative w-full h-48 md:h-52 mb-8 rounded-xl overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-blue-400/5">
              {/* SVG Pattern */}
              <svg
                className="w-full h-full opacity-40"
                viewBox="0 0 800 400"
                fill="none"
              >
                <rect width="800" height="400" fill="#f0f4f8" />
                <g opacity="0.4">
                  <circle cx="200" cy="200" r="120" fill="#2563eb" />
                  <circle cx="600" cy="200" r="100" fill="#3b82f6" />
                </g>
                <g opacity="0.6">
                  <path
                    d="M150 180 L150 220 M170 200 L130 200"
                    stroke="#ffffff"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="400"
                    cy="180"
                    r="40"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="6"
                  />
                  <path
                    d="M400 220 L400 280 M370 250 L430 250"
                    stroke="#ffffff"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M550 160 L550 240 L630 240 L630 160 Z M580 190 L600 190 M580 210 L600 210"
                    stroke="#ffffff"
                    strokeWidth="5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </g>
              </svg>
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-white/30"></div>
          </div>

          {/* Logo */}
          <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-500/25">
            <div className="w-8 h-8 bg-white mask">
              <svg viewBox="0 0 24 24" fill="white" className="w-full h-full">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
              </svg>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 tracking-tight">
            Welcome to Behavioral Health OS
          </h1>
          <p className="text-gray-600 mb-9 text-sm md:text-base font-medium">
            Integrated Behavioral Health Platform
          </p>

          {/* Buttons */}
          <div className="space-y-3 mb-8">
            <button
              onClick={handleLogin}
              className="w-full py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg shadow-blue-500/20 hover:bg-blue-700 hover:shadow-blue-500/30 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              Log In
            </button>
            <button
              onClick={handleSignup}
              className="w-full py-3.5 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 hover:border-blue-700 transition-colors duration-200"
            >
              Sign Up
            </button>
            <button
              onClick={() => navigate("/my-care")}
              className="w-full py-4 bg-green-600 text-white font-semibold rounded-lg shadow-lg shadow-green-500/20 hover:bg-green-700 hover:shadow-green-500/30 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 mt-3"
            >
              Patient Portal
            </button>
          </div>

          {/* Links */}
          <div className="flex justify-center gap-6 mb-8 flex-wrap">
            <a
              href="#"
              onClick={handleForgotPassword}
              className="text-gray-500 text-sm font-medium hover:text-blue-600 transition-colors"
            >
              Forgot Password?
            </a>
            <a
              href="#"
              onClick={handleHelp}
              className="text-gray-500 text-sm font-medium hover:text-blue-600 transition-colors"
            >
              Need Help?
            </a>
          </div>

          {/* Footer */}
          <div className="pt-6 border-t border-gray-200 flex items-center justify-center gap-2 text-gray-500 text-sm">
            <svg
              className="w-4 h-4 text-green-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
            </svg>
            <span className="font-semibold">HIPAA Compliant & Secure</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
