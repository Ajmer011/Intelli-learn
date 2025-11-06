import { useState, useEffect } from "react";
import {
  FiUsers,
  FiCheckSquare,
  FiCalendar,
  FiEdit3,
  FiPlus,
  FiTrendingUp,
  FiStar,
  FiSearch,
  FiBookOpen,
  FiX,
  FiAward,
  FiPieChart,
  FiClock,
} from "react-icons/fi";

// Mock data
const mockStudents = [
  { id: 1, name: "Alice Johnson", avatar: "👩‍🎓", class: "Grade 5", progress: 92, history: [
      { title: "Math Magic", status: "Completed", score: 95 },
      { title: "Science Quest", status: "Pending", score: 0 },
    ] },
  { id: 2, name: "Bob Smith", avatar: "👨‍🎓", class: "Grade 5", progress: 70, history: [
      { title: "History Journey", status: "Completed", score: 80 },
      { title: "Geometry World", status: "Completed", score: 60 },
    ] },
  { id: 3, name: "Carol Davis", avatar: "👩‍🎓", class: "Grade 6", progress: 85, history: [
      { title: "Space Mission", status: "Completed", score: 90 },
      { title: "English Grammar", status: "Pending", score: 0 },
    ] },
  { id: 4, name: "David Wilson", avatar: "👨‍🎓", class: "Grade 6", progress: 60, history: [
      { title: "Art Creation", status: "Completed", score: 55 },
      { title: "Science Galaxy", status: "Pending", score: 0 },
    ] },
];

const GuardianPage = () => {
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
  });
  const [assignments, setAssignments] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [toast, setToast] = useState({ msg: "", type: "" });

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setFormData((prev) => ({
      ...prev,
      dueDate: tomorrow.toISOString().split("T")[0],
    }));
  }, []);

  const filteredStudents = mockStudents.filter((s) =>
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleStudent = (id) => {
    setSelectedStudents((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const showToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast({ msg: "", type: "" }), 3000);
  };

  const handleAssign = (e) => {
    e.preventDefault();
    if (!formData.title || selectedStudents.length === 0) {
      showToast("Please add title and select students!", "error");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      ...formData,
      students: selectedStudents.map((id) =>
        mockStudents.find((s) => s.id === id)
      ),
      createdAt: new Date().toLocaleDateString(),
    };
    setAssignments([newAssignment, ...assignments]);
    setFormData({ title: "", description: "", dueDate: "" });
    setSelectedStudents([]);
    showToast("Homework Assigned Successfully! 🎉", "success");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-indigo-950 text-white p-6 sm:p-10">
      {/* Toast */}
      {toast.msg && (
        <div
          className={`fixed top-4 right-4 px-5 py-3 rounded-xl z-50 shadow-2xl ${
            toast.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          Guardian Dashboard 🚀
        </h1>
        <p className="text-gray-400 mt-2">Track, Assign & Motivate Learners ✨</p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
        {[
          { icon: <FiUsers />, label: "Total Students", value: mockStudents.length },
          { icon: <FiCheckSquare />, label: "Completed HW", value: 24 },
          { icon: <FiClock />, label: "Pending HW", value: 6 },
          { icon: <FiPieChart />, label: "Avg Progress", value: "82%" },
        ].map((stat, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-gradient-to-br from-gray-800/50 to-gray-900/60 border border-indigo-800/40 shadow-lg hover:scale-105 transition-all text-center"
          >
            <div className="text-3xl text-blue-400 mb-2 mx-auto">{stat.icon}</div>
            <h2 className="text-xl font-semibold">{stat.value}</h2>
            <p className="text-gray-400 text-sm">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Student Search & List */}
      <div className="bg-gray-900/60 border border-gray-700 rounded-3xl p-6 backdrop-blur-lg">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-cyan-300 flex items-center gap-2">
            <FiUsers /> Students List
          </h3>
          <div className="flex items-center bg-gray-800 px-3 py-2 rounded-lg">
            <FiSearch className="text-gray-400" />
            <input
              type="text"
              placeholder="Search student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-white ml-2 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
          {filteredStudents.map((s) => (
            <div
              key={s.id}
              onClick={() => setSelectedStudent(s)}
              className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 text-center hover:scale-105 hover:shadow-xl ${
                selectedStudents.includes(s.id)
                  ? "bg-indigo-800/60 border-blue-500"
                  : "bg-gray-800/40 border-gray-700"
              }`}
              onDoubleClick={() => toggleStudent(s.id)}
            >
              <div className="text-4xl">{s.avatar}</div>
              <h4 className="text-sm font-medium mt-2">{s.name}</h4>
              <p className="text-xs text-gray-400">{s.class}</p>
              <div className="w-full mt-2 bg-gray-700 h-2 rounded-full">
                <div
                  className="h-2 bg-gradient-to-r from-green-400 to-teal-500 rounded-full"
                  style={{ width: `${s.progress}%` }}
                ></div>
              </div>
              <p className="text-xs mt-1 text-green-400">{s.progress}%</p>
            </div>
          ))}
        </div>
      </div>

      {/* Assign Homework */}
      <form
        onSubmit={handleAssign}
        className="bg-gray-900/60 border border-purple-900/40 rounded-3xl mt-10 p-8"
      >
        <h3 className="text-2xl font-semibold text-purple-300 mb-6 flex items-center gap-2">
          <FiPlus /> Assign Homework
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <input
            type="text"
            placeholder="Homework Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            className="p-4 rounded-xl bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="date"
            value={formData.dueDate}
            onChange={(e) =>
              setFormData({ ...formData, dueDate: e.target.value })
            }
            className="p-4 rounded-xl bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-purple-500 outline-none"
          />
        </div>

        <textarea
          placeholder="Describe homework details..."
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
          className="w-full mt-6 p-4 bg-gray-800 border border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
          rows="4"
        />

        <button
          type="submit"
          className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-700 font-semibold text-lg hover:scale-105 transition-all shadow-lg"
        >
          Assign Homework 🚀
        </button>
      </form>

      {/* Modal for Student Detail */}
      {selectedStudent && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50">
          <div className="bg-gray-900/90 rounded-3xl p-8 max-w-lg w-full relative border border-indigo-700">
            <button
              className="absolute top-3 right-3 text-gray-400 hover:text-white"
              onClick={() => setSelectedStudent(null)}
            >
              <FiX size={24} />
            </button>
            <div className="text-center mb-6">
              <div className="text-5xl">{selectedStudent.avatar}</div>
              <h2 className="text-2xl font-bold mt-2">{selectedStudent.name}</h2>
              <p className="text-gray-400">{selectedStudent.class}</p>
            </div>
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-cyan-300 mb-2 flex items-center gap-2">
                <FiBookOpen /> Homework History
              </h3>
              <ul className="space-y-2">
                {selectedStudent.history.map((h, idx) => (
                  <li
                    key={idx}
                    className="flex justify-between items-center bg-gray-800/60 p-3 rounded-lg"
                  >
                    <span>{h.title}</span>
                    <span
                      className={`text-sm px-3 py-1 rounded-full ${
                        h.status === "Completed"
                          ? "bg-green-600/60"
                          : "bg-yellow-600/60"
                      }`}
                    >
                      {h.status}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center mt-6">
              <FiAward className="text-yellow-400 inline-block mr-2" />
              <span className="text-green-400 font-semibold">
                Progress: {selectedStudent.progress}%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuardianPage;
