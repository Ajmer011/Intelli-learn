import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle, FaClock, FaBook } from "react-icons/fa";

const HomeworkPage = () => {
  const [homeworkList, setHomeworkList] = useState([
    {
      id: 1,
      subject: "Mathematics",
      title: "Integration Practice Set",
      dueDate: "2025-10-15",
      status: "Pending",
      description:
        "Solve all questions from chapter 6 (Integration) - Exercise 6.3 & 6.4. Submit notebook before due date.",
    },
    {
      id: 2,
      subject: "Computer Science",
      title: "React Assignment",
      dueDate: "2025-10-12",
      status: "Completed",
      description:
        "Build a React component that displays user data fetched from an API and upload your code link.",
    },
    {
      id: 3,
      subject: "Physics",
      title: "Laws of Motion Worksheet",
      dueDate: "2025-10-14",
      status: "Pending",
      description:
        "Complete numerical problems from the worksheet and revise concepts for upcoming test.",
    },
  ]);

  const navigate = useNavigate(); // ✅ add this line

  const toggleStatus = (id) => {
    const updatedList = homeworkList.map((hw) =>
      hw.id === id
        ? { ...hw, status: hw.status === "Pending" ? "Completed" : "Pending" }
        : hw
    );
    setHomeworkList(updatedList);
  };

  useEffect(() => {
    console.log("Fetching homework data from admin...");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-950 text-white flex flex-col p-6">
      {/* Header */}
      <div className="flex items-center mb-8">
        {/* ✅ Corrected Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-full hover:bg-gray-700 transition-all duration-300"
        >
          <FaArrowLeft /> Back
        </button>

        <h1 className="text-3xl font-extrabold ml-6 tracking-wider">
          📚 Homework Dashboard
        </h1>
      </div>

      {/* Homework Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {homeworkList.map((hw, index) => (
          <motion.div
            key={hw.id}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.5 }}
            className={`rounded-2xl shadow-xl border ${
              hw.status === "Completed"
                ? "border-green-500 bg-gradient-to-r from-gray-800 to-green-900"
                : "border-yellow-400 bg-gradient-to-r from-gray-800 to-yellow-900"
            } p-6 hover:scale-105 transition-transform duration-300`}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <FaBook /> {hw.subject}
              </h2>
              {hw.status === "Completed" ? (
                <FaCheckCircle className="text-green-400 text-2xl" />
              ) : (
                <FaClock className="text-yellow-300 text-2xl" />
              )}
            </div>

            <p className="text-lg font-semibold text-gray-100 mb-2">
              {hw.title}
            </p>
            <p className="text-sm text-gray-400 mb-4">{hw.description}</p>

            <div className="flex justify-between items-center">
              <span
                className={`text-sm font-medium px-3 py-1 rounded-full ${
                  hw.status === "Completed"
                    ? "bg-green-700 text-white"
                    : "bg-yellow-600 text-black"
                }`}
              >
                {hw.status}
              </span>
              <span className="text-gray-300 text-sm">
                Due: <strong>{hw.dueDate}</strong>
              </span>
            </div>

            <button
              onClick={() => toggleStatus(hw.id)}
              className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-full transition-all duration-300"
            >
              {hw.status === "Completed" ? "Mark as Pending" : "Mark as Done"}
            </button>
          </motion.div>
        ))}
      </div>

      {/* Notification Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-10 bg-gray-800 p-6 rounded-2xl shadow-inner text-center"
      >
        <h2 className="text-2xl font-bold mb-3">🛎️ Notifications</h2>
        <p className="text-gray-400">
          Homework updates are automatically synced with the Admin Panel.  
          Admin can view which assignments are completed or pending.
        </p>
      </motion.div>
    </div>
  );
};

export default HomeworkPage;
