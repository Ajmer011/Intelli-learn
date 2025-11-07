import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const StudentProfile = () => {
  const [student, setStudent] = useState({
    id: 1,
    name: 'Ajmer thakur',
    email: 'thakurajmer0111@gmail.com',
    age: 21,
    grade: '4th year',
    subjects: ['C++', 'Java', 'JavaScript', 'Mern Stack'],
    bio: 'Passionate about learning new things and excelling in academics. Focused on STEM subjects.',
    profilePic: 'https://via.placeholder.com/150?text=Ajmer',
    progress: { overall: 75, chaptersCompleted: 7, totalChapters: 10, tasksCompleted: 12, totalTasks: 15 },
    recentTasks: [
      { id: 1, title: 'Review Math Chapter 3', completed: true, priority: 'high' },
      { id: 2, title: 'Write History Notes', completed: false, priority: 'medium' },
      { id: 3, title: 'Science Quiz Prep', completed: true, priority: 'low' }
    ],
    pomodoroStats: { sessionsToday: 3, totalFocusTime: '1h 45m' },
    motivation: "Good Morning, Aijmer! Push yourself, because no one else is going to do it for you."
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({ ...student });
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    let progress = 0;
    const interval = setInterval(() => {
      if(progress < student.progress.overall){
        progress += 1;
        setAnimatedProgress(progress);
      } else clearInterval(interval);
    }, 15);
    return () => clearInterval(interval);
  }, [student.progress.overall]);

  const handleEditToggle = () => { setEditedData({ ...student }); setIsEditing(!isEditing); };
  const handleInputChange = (e) => { const { name, value } = e.target; setEditedData(prev => ({ ...prev, [name]: value })); };
  const handleSubjectsChange = (e) => { setEditedData(prev => ({ ...prev, subjects: e.target.value.split(',').map(s => s.trim()).filter(s => s) })); };
  const handleSave = () => { setStudent(editedData); setIsEditing(false); alert('Profile updated successfully!'); };
  const handleCancel = () => setIsEditing(false);
  const handleLogout = () => alert('Logging out...');
  const handleBack = () => window.history.back();

  const PriorityBadge = ({ priority }) => (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
      priority === 'high' ? 'bg-gradient-to-r from-red-500 to-red-700 text-white' : 
      priority === 'medium' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-black' : 
      'bg-gradient-to-r from-green-500 to-green-700 text-white'
    }`}>
      {priority.charAt(0).toUpperCase() + priority.slice(1)}
    </span>
  );

  const cardVariants = {
    hover: { scale: 1.05, y: -5, boxShadow: "0px 10px 25px rgba(0,0,0,0.3)" }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Header */}
      <header className="bg-blue-900 p-4 flex justify-between items-center shadow-xl">
        <div className="flex items-center space-x-4">
          <button onClick={handleBack} className="p-2 bg-blue-700 hover:bg-blue-600 text-white rounded-lg transition">← Back</button>
          <h1 className="text-2xl font-bold">StudyHub</h1>
        </div>
        <button onClick={handleLogout} className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition">Logout</button>
      </header>

      {/* Main */}
      <main className="flex-1 p-6 max-w-6xl mx-auto space-y-6">
        <div className="bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-700">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-700 via-blue-800 to-blue-900 p-6 relative">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img src={student.profilePic} alt="Profile" className="w-24 h-24 rounded-full border-4 border-white shadow-lg"/>
                <div>
                  <h2 className="text-3xl font-bold text-white">{student.name}</h2>
                  <p className="text-blue-200 mt-1">{student.grade} | Age: {student.age}</p>
                </div>
              </div>
              <button onClick={handleEditToggle} className="px-6 py-2 bg-white text-blue-900 rounded-full font-semibold hover:bg-gray-200 transition">{isEditing ? 'Cancel' : 'Edit Profile'}</button>
            </div>

            {isEditing && (
              <div className="mt-4">
                <input type="file" onChange={(e) => setEditedData(prev => ({ ...prev, profilePic: URL.createObjectURL(e.target.files[0]) }))}
                  className="text-sm text-gray-300 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
                />
              </div>
            )}

            {!isEditing && (
              <div className="mt-4 p-4 bg-white/10 rounded-lg">
                <p className="text-blue-200 italic">{student.motivation}</p>
              </div>
            )}
          </div>

          {/* Profile Details */}
          <div className="p-6 space-y-6">
            {isEditing ? (
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {['name','email','age','grade'].map((field) => (
                    <div key={field}>
                      <label className="block text-sm font-medium text-gray-300 mb-2">{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                      <input type={field==='age'?'number':field==='email'?'email':'text'} name={field} value={editedData[field]} onChange={handleInputChange}
                        className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition"/>
                    </div>
                  ))}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Subjects (comma-separated)</label>
                  <input type="text" name="subjects" value={editedData.subjects.join(', ')} onChange={handleSubjectsChange}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition"/>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Bio / Motivation</label>
                  <textarea name="bio" value={editedData.bio} onChange={handleInputChange} rows={3}
                    className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white transition"/>
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                  <button type="button" onClick={handleCancel} className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition">Cancel</button>
                  <button type="button" onClick={handleSave} className="px-6 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition">Save Changes</button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Personal Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                    <h3 className="font-semibold text-gray-300 mb-2">Email</h3>
                    <p className="text-gray-400">{student.email}</p>
                  </motion.div>
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-4 rounded-xl border border-gray-700">
                    <h3 className="font-semibold text-gray-300 mb-2">Subjects</h3>
                    <div className="flex flex-wrap gap-2 mt-2">{student.subjects.map((sub,i)=>(
                      <span key={i} className="px-2 py-1 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full text-sm text-white">{sub}</span>
                    ))}</div>
                  </motion.div>
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-4 rounded-xl border border-gray-700 md:col-span-2">
                    <h3 className="font-semibold text-gray-300 mb-2">Bio</h3>
                    <p className="text-gray-400">{student.bio}</p>
                  </motion.div>
                </div>

                {/* Progress */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-6 rounded-xl border border-gray-700 text-center">
                    <h3 className="font-semibold text-gray-300 mb-4">Tasks Completed</h3>
                    <div className="flex justify-center items-center space-x-4 mb-2">
                      <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center text-2xl font-bold text-blue-400">{student.progress.tasksCompleted}</div>
                      <span className="text-gray-400">/ {student.progress.totalTasks}</span>
                    </div>
                  </motion.div>
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-6 rounded-xl border border-gray-700 text-center">
                    <h3 className="font-semibold text-gray-300 mb-4">Chapters</h3>
                    <div className="flex justify-center items-center space-x-4 mb-2">
                      <div className="w-16 h-16 bg-gray-800 rounded-full flex items-center justify-center text-2xl font-bold text-yellow-400">{student.progress.chaptersCompleted}</div>
                      <span className="text-gray-400">/ {student.progress.totalChapters}</span>
                    </div>
                  </motion.div>
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-6 rounded-xl border border-gray-700 text-center">
                    <h3 className="font-semibold text-gray-300 mb-4">Overall Progress</h3>
                    <div className="relative w-16 h-16 mx-auto mb-2">
                      <svg className="w-16 h-16 transform -rotate-90">
                        <circle cx="32" cy="32" r="30" stroke="#374151" strokeWidth="4" fill="transparent"/>
                        <circle
                          cx="32" cy="32"
                          r="30"
                          stroke="#3b82f6"
                          strokeWidth="4"
                          fill="transparent"
                          strokeDasharray={2*Math.PI*30}
                          strokeDashoffset={(1-animatedProgress/100)*2*Math.PI*30}
                          className="transition-all duration-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-bold text-blue-400">{animatedProgress}%</span>
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Recent Tasks */}
                <div className="bg-gray-900 rounded-xl border border-gray-700 overflow-hidden">
                  <h3 className="font-semibold text-gray-300 p-4 border-b border-gray-700">Recent Tasks</h3>
                  <div className="p-4 space-y-3">
                    {student.recentTasks.map((task)=>(
                      <motion.div key={task.id} whileHover={{scale:1.03}} className="flex items-center space-x-3 p-3 bg-gray-800/50 rounded-lg transition-all">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${task.completed?'bg-green-500':'bg-gray-500'}`}>
                          {task.completed?'✓':'○'}
                        </div>
                        <span className={`flex-1 ${task.completed?'line-through text-gray-500':'text-gray-300'}`}>{task.title}</span>
                        <PriorityBadge priority={task.priority}/>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Pomodoro */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-6 rounded-xl border border-gray-700 text-center">
                    <h3 className="font-semibold text-gray-300 mb-4">Pomodoro Sessions Today</h3>
                    <div className="text-3xl font-bold text-blue-400">{student.pomodoroStats.sessionsToday}</div>
                  </motion.div>
                  <motion.div whileHover="hover" variants={cardVariants} className="bg-gray-900 p-6 rounded-xl border border-gray-700 text-center">
                    <h3 className="font-semibold text-gray-300 mb-4">Total Focus Time</h3>
                    <div className="text-3xl font-bold text-green-400">{student.pomodoroStats.totalFocusTime}</div>
                  </motion.div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 border-t border-gray-700 p-4 text-center text-gray-500">
        <p>&copy; 2025 StudyHub. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default StudentProfile;
