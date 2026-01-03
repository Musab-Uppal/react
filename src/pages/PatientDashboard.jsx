import React, { useState } from "react";

const PatientDashboard = () => {
  const [symptoms, setSymptoms] = useState({
    anxiety: 6,
    fatigue: 4,
  });
  const [dailyNotes, setDailyNotes] = useState("");

  // Get symptom label based on value
  const getSymptomLabel = (value) => {
    if (value <= 3) return "Mild";
    if (value <= 6) return "Moderate";
    return "Severe";
  };

  // Handle symptom slider change
  const handleSymptomChange = (symptom, value) => {
    setSymptoms((prev) => ({
      ...prev,
      [symptom]: parseInt(value),
    }));
  };

  // Save symptoms
  const handleSaveSymptoms = () => {
    alert(
      "Your symptoms have been saved. Thank you for tracking your progress!"
    );
    // In a real app, you would send this data to an API
  };

  // Open resource
  const handleOpenResource = (type) => {
    const messages = {
      coping: "Opening coping strategies...",
      emergency: "Opening emergency contacts...",
      articles: "Opening educational articles...",
    };
    alert(messages[type] || "Opening resource...");
  };

  // Appointment actions
  const handleRescheduleAppointment = () => {
    alert("Opening reschedule form...");
  };

  const handleAddToCalendar = () => {
    alert("Adding appointment to your calendar...");
  };

  // Resource items data
  const resourceItems = [
    {
      id: 1,
      type: "coping",
      title: "Coping Strategies",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      type: "emergency",
      title: "Emergency Contacts",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
    },
    {
      id: 3,
      type: "articles",
      title: "Educational Articles",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
          />
        </svg>
      ),
    },
  ];

  // Appointment data
  const appointments = [
    {
      id: 1,
      date: "Tuesday, March 13",
      time: "2:00 PM - 3:00 PM",
      doctor: "Dr. Julie Wilson",
    },
    {
      id: 2,
      date: "Tuesday, March 20",
      time: "2:00 PM - 3:00 PM",
      doctor: "Dr. Julie Wilson",
    },
  ];

  // Info cards data
  const infoCards = [
    {
      id: 1,
      label: "Next Appointment",
      value: "Tomorrow at 2:00 PM",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
      ),
    },
    {
      id: 2,
      label: "My Therapist",
      value: "Dr. Julie Wilson",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
      ),
    },
    {
      id: 3,
      label: "Medication",
      value: "Sertraline (50mg)",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4 md:p-6 font-sans">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 md:mb-12">
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
            Welcome, Alex 👋
          </h1>
          <p className="text-gray-600 text-base md:text-lg">
            Here's your care info at a glance.
          </p>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-8">
          {infoCards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-xl shadow-sm p-5 md:p-6 hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 text-white">{card.icon}</div>
              </div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                {card.label}
              </div>
              <div className="text-lg md:text-xl font-bold text-gray-900">
                {card.value}
              </div>
            </div>
          ))}
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Symptom Tracker */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-5 md:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 text-blue-500">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900">
                Symptom Tracker
              </h2>
            </div>

            {/* Anxiety Tracker */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <div className="font-semibold text-gray-900 text-base">
                  Anxiety
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold text-lg">
                    {symptoms.anxiety}
                  </span>
                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    {getSymptomLabel(symptoms.anxiety)}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={symptoms.anxiety}
                onChange={(e) => handleSymptomChange("anxiety", e.target.value)}
                className="w-full h-2 bg-gradient-to-r from-green-100 via-yellow-100 to-red-100 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-blue-500 hover:[&::-webkit-slider-thumb]:scale-110"
              />
            </div>

            {/* Fatigue Tracker */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <div className="font-semibold text-gray-900 text-base">
                  Fatigue
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-blue-600 font-bold text-lg">
                    {symptoms.fatigue}
                  </span>
                  <span className="text-xs font-medium text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                    {getSymptomLabel(symptoms.fatigue)}
                  </span>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="10"
                value={symptoms.fatigue}
                onChange={(e) => handleSymptomChange("fatigue", e.target.value)}
                className="w-full h-2 bg-gradient-to-r from-green-100 via-yellow-100 to-red-100 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-blue-500 hover:[&::-webkit-slider-thumb]:scale-110"
              />
            </div>

            {/* Notes */}
            <textarea
              value={dailyNotes}
              onChange={(e) => setDailyNotes(e.target.value)}
              placeholder="Add any notes about how you're feeling today..."
              className="w-full min-h-[120px] p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-y text-gray-700 placeholder-gray-400"
            />

            {/* Save Button */}
            <button
              onClick={handleSaveSymptoms}
              className="mt-6 w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              Save Today's Entry
            </button>
          </div>

          {/* Resources */}
          <div className="bg-white rounded-xl shadow-sm p-5 md:p-7">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 text-blue-500">
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-gray-900">Resources</h2>
            </div>

            <div className="space-y-4">
              {resourceItems.map((resource) => (
                <button
                  key={resource.id}
                  onClick={() => handleOpenResource(resource.type)}
                  className="w-full flex items-center gap-4 p-4 bg-gray-50 hover:bg-blue-50 rounded-xl border-2 border-transparent hover:border-blue-300 transition-all duration-300 hover:translate-x-1 group"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-400 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-5 h-5 text-white">{resource.icon}</div>
                  </div>
                  <div className="flex-1 text-left font-semibold text-gray-900">
                    {resource.title}
                  </div>
                  <div className="text-gray-400 group-hover:text-blue-500 transition-colors">
                    <svg
                      width="20"
                      height="20"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="bg-white rounded-xl shadow-sm p-5 md:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-8 text-blue-500">
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-bold text-gray-900">
              Upcoming Appointments
            </h2>
          </div>

          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment.id}
                className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-l-4 border-blue-500"
              >
                <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">
                  {appointment.date}
                </div>
                <div className="text-xl font-bold text-gray-900 mb-2">
                  {appointment.time}
                </div>
                <div className="flex items-center gap-2 text-gray-600 mb-4">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    />
                  </svg>
                  <span>with {appointment.doctor}</span>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={handleRescheduleAppointment}
                    className="flex-1 px-4 py-3 border-2 border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white font-semibold rounded-lg transition-colors duration-300"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={handleAddToCalendar}
                    className="flex-1 px-4 py-3 border-2 border-blue-500 bg-blue-500 text-white hover:bg-blue-600 font-semibold rounded-lg transition-colors duration-300"
                  >
                    Add to Calendar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientDashboard;
