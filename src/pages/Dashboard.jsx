import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  // Close sidebar on window resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setSidebarOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Close sidebar when clicking outside on mobile
  useEffect(() => {
    const handleClickOutside = (event) => {
      const sidebar = document.getElementById("sidebar");
      const menuToggle = document.querySelector(".menu-toggle");

      if (
        window.innerWidth <= 768 &&
        sidebar &&
        !sidebar.contains(event.target) &&
        menuToggle &&
        !menuToggle.contains(event.target)
      ) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleAlert = (type) => {
    alert(`Opening ${type} management interface...`);
  };

  const handleLogout = () => {
    // In a real app, you would clear tokens/session here
    navigate("/");
  };

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Mobile Menu Toggle */}
      <button
        className="lg:hidden fixed top-4 left-4 z-50 bg-blue-900 text-white p-3 rounded-lg shadow-lg"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M4 6h16M4 12h16M4 18h16"
          ></path>
        </svg>
      </button>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside
          id="sidebar"
          className={`fixed lg:static lg:translate-x-0 inset-y-0 left-0 z-40 w-64 bg-blue-900 text-white transition-transform duration-300 ease-in-out transform ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex flex-col h-full">
            {/* App Name */}
            <div className="p-6 pb-8 border-b border-blue-800">
              <div className="text-xl font-bold">Behavioral Health OS</div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-4 py-6">
              <ul className="space-y-2">
                <li className="nav-item active">
                  <a className="flex items-center gap-3 px-4 py-3 rounded-lg bg-blue-800/50 text-white border-l-4 border-blue-400">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                      ></path>
                    </svg>
                    Dashboard
                  </a>
                </li>
                <li className="nav-item">
                  <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800/30 text-blue-100 hover:text-white transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                      ></path>
                    </svg>
                    Clients
                  </a>
                </li>
                <li className="nav-item">
                  <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800/30 text-blue-100 hover:text-white transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      ></path>
                    </svg>
                    Schedule
                  </a>
                </li>
                <li className="nav-item">
                  <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800/30 text-blue-100 hover:text-white transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                      ></path>
                    </svg>
                    Tasks
                  </a>
                </li>
                <li className="nav-item">
                  <a className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-800/30 text-blue-100 hover:text-white transition-colors">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                      ></path>
                    </svg>
                    Billing
                  </a>
                </li>
              </ul>
            </nav>

            {/* User Info & Logout */}
            <div className="p-6 border-t border-blue-800">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center">
                  <span className="font-bold">DS</span>
                </div>
                <div>
                  <div className="font-medium">Dr. Smith</div>
                  <div className="text-sm text-blue-300">Administrator</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full py-2 px-4 bg-blue-800 hover:bg-blue-700 rounded-lg text-sm font-medium transition-colors"
              >
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 lg:ml-64 transition-all duration-300">
          {/* Header */}
          <header className="bg-white border-b border-gray-200 px-8 py-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Welcome, Dr. Smith
            </h1>
            <div className="text-gray-600">{currentDate}</div>
          </header>

          {/* Content Area */}
          <div className="p-8 max-w-7xl">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-xl shadow-sm border-l-4 border-blue-500 p-6 hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-blue-600 mb-2">5</div>
                <div className="text-gray-600 font-medium">
                  Appointments Today
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border-l-4 border-red-500 p-6 hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-red-600 mb-2">2</div>
                <div className="text-gray-600 font-medium">Unsigned Notes</div>
              </div>
              <div className="bg-white rounded-xl shadow-sm border-l-4 border-orange-500 p-6 hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-orange-600 mb-2">1</div>
                <div className="text-gray-600 font-medium">
                  Compliance Alert
                </div>
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-xl shadow-sm p-7 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                Today's Schedule
              </h2>
              <div className="space-y-4">
                {[
                  {
                    time: "9:00 AM",
                    client: "Sarah Johnson",
                    type: "Initial Assessment",
                  },
                  {
                    time: "10:30 AM",
                    client: "Michael Chen",
                    type: "Follow-up",
                  },
                  {
                    time: "1:00 PM",
                    client: "Emily Rodriguez",
                    type: "Therapy Session",
                  },
                  {
                    time: "2:30 PM",
                    client: "David Thompson",
                    type: "Therapy Session",
                  },
                  {
                    time: "4:00 PM",
                    client: "Lisa Anderson",
                    type: "Discharge Planning",
                  },
                ].map((appointment, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-6 p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500 hover:bg-gray-100 transition-colors"
                  >
                    <div className="font-bold text-blue-900 min-w-24">
                      {appointment.time}
                    </div>
                    <div className="flex-1 font-medium text-gray-900">
                      {appointment.client}
                    </div>
                    <div className="text-sm text-gray-600 bg-white px-4 py-2 rounded-lg">
                      {appointment.type}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Alerts */}
            <div className="bg-white rounded-xl shadow-sm p-7">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Alerts</h2>
              <div className="space-y-4">
                {/* Warning Alert */}
                <div className="flex items-start gap-4 p-5 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
                  <svg
                    className="w-6 h-6 text-yellow-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-1">
                      Compliance Review Overdue
                    </div>
                    <div className="text-gray-600 text-sm">
                      Annual compliance training must be completed by March 15
                    </div>
                  </div>
                  <button
                    onClick={() => handleAlert("compliance")}
                    className="bg-white text-yellow-700 border border-yellow-300 hover:bg-yellow-50 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Review Now
                  </button>
                </div>

                {/* Danger Alert */}
                <div className="flex items-start gap-4 p-5 bg-red-50 rounded-lg border-l-4 border-red-500">
                  <svg
                    className="w-6 h-6 text-red-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-1">
                      2 Unsigned Progress Notes
                    </div>
                    <div className="text-gray-600 text-sm">
                      Notes must be signed within 24 hours of session
                    </div>
                  </div>
                  <button
                    onClick={() => handleAlert("notes")}
                    className="bg-white text-red-700 border border-red-300 hover:bg-red-50 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Sign Notes
                  </button>
                </div>

                {/* Info Alert */}
                <div className="flex items-start gap-4 p-5 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                  <svg
                    className="w-6 h-6 text-blue-600 mt-1 flex-shrink-0"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-1">
                      Assessment Pending: GAD-7
                    </div>
                    <div className="text-gray-600 text-sm">
                      Sarah Johnson - Due before next session
                    </div>
                  </div>
                  <button
                    onClick={() => handleAlert("assessment")}
                    className="bg-white text-blue-700 border border-blue-300 hover:bg-blue-50 px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    Complete
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
