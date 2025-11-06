import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Brain, Zap, TrendingUp, Sun, Coffee, Moon, RefreshCw, Download, Settings, AlertCircle, CheckCircle } from 'lucide-react';

// AI-powered timetable generation engine
const TimetableEngine = {
  // Calculate optimal session duration based on difficulty and focus
  calculateSessionDuration: (difficulty, focusScore) => {
    const baseMinutes = 45;
    const difficultyFactor = difficulty / 10; // 0.1 to 1.0
    const focusFactor = focusScore / 100; // 0 to 1.0
    
    // Higher difficulty + lower focus = shorter sessions
    // Lower difficulty + higher focus = longer sessions
    const duration = baseMinutes * (1 + focusFactor - difficultyFactor * 0.5);
    return Math.max(25, Math.min(90, Math.round(duration / 5) * 5));
  },
  
  // Determine break duration based on session length
  calculateBreakDuration: (sessionDuration) => {
    if (sessionDuration >= 75) return 15;
    if (sessionDuration >= 60) return 10;
    return 5;
  },
  
  // Calculate priority score for topic scheduling
  calculatePriority: (topic) => {
    const difficultyWeight = topic.difficulty * 0.3;
    const urgencyWeight = (100 - topic.mastery) * 0.4;
    const focusWeight = (100 - topic.focusScore) * 0.3;
    return difficultyWeight + urgencyWeight + focusWeight;
  },
  
  // Determine best time slot based on focus patterns
  getBestTimeSlot: (topic, hourlyFocusPattern) => {
    const difficulty = topic.difficulty;
    
    // High difficulty topics need high focus times
    if (difficulty >= 7) {
      // Morning peak or evening peak
      return hourlyFocusPattern.filter(h => h.focus >= 80);
    } else if (difficulty >= 4) {
      // Good focus times
      return hourlyFocusPattern.filter(h => h.focus >= 60);
    } else {
      // Any reasonable time
      return hourlyFocusPattern.filter(h => h.focus >= 40);
    }
  },
  
  // Generate optimized timetable
  generateTimetable: (topics, userPreferences, focusPattern) => {
    const { startTime, endTime, studyDays, totalHoursPerDay } = userPreferences;
    const schedule = [];
    
    // Sort topics by priority
    const sortedTopics = [...topics].sort((a, b) => 
      TimetableEngine.calculatePriority(b) - TimetableEngine.calculatePriority(a)
    );
    
    let currentTime = startTime;
    const endMinutes = endTime;
    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    
    studyDays.forEach(dayIndex => {
      let daySchedule = [];
      let currentDayTime = currentTime;
      let totalStudyMinutes = 0;
      const maxStudyMinutes = totalHoursPerDay * 60;
      let topicIndex = 0;
      
      while (totalStudyMinutes < maxStudyMinutes && currentDayTime < endMinutes && topicIndex < sortedTopics.length) {
        const topic = sortedTopics[topicIndex];
        
        // Calculate session duration
        const sessionDuration = TimetableEngine.calculateSessionDuration(
          topic.difficulty,
          topic.focusScore
        );
        
        // Check if we have time for this session
        if (currentDayTime + sessionDuration > endMinutes) break;
        if (totalStudyMinutes + sessionDuration > maxStudyMinutes) break;
        
        // Add study session
        daySchedule.push({
          day: daysOfWeek[dayIndex],
          topic: topic.name,
          topicId: topic.id,
          startTime: currentDayTime,
          endTime: currentDayTime + sessionDuration,
          duration: sessionDuration,
          type: 'study',
          difficulty: topic.difficulty,
          focusRequired: topic.focusScore,
          category: topic.category
        });
        
        currentDayTime += sessionDuration;
        totalStudyMinutes += sessionDuration;
        
        // Add break if not end of day
        const breakDuration = TimetableEngine.calculateBreakDuration(sessionDuration);
        if (currentDayTime + breakDuration < endMinutes && totalStudyMinutes < maxStudyMinutes) {
          daySchedule.push({
            day: daysOfWeek[dayIndex],
            topic: 'Break',
            startTime: currentDayTime,
            endTime: currentDayTime + breakDuration,
            duration: breakDuration,
            type: 'break'
          });
          currentDayTime += breakDuration;
        }
        
        // Move to next topic
        topicIndex = (topicIndex + 1) % sortedTopics.length;
      }
      
      schedule.push(...daySchedule);
    });
    
    return schedule;
  },
  
  // Generate insights about the timetable
  generateInsights: (schedule, topics) => {
    const insights = [];
    
    // Total study time
    const totalStudyMinutes = schedule
      .filter(s => s.type === 'study')
      .reduce((sum, s) => sum + s.duration, 0);
    
    insights.push({
      type: 'info',
      message: `Total study time: ${Math.floor(totalStudyMinutes / 60)}h ${totalStudyMinutes % 60}m per week`
    });
    
    // High difficulty topics
    const highDiffTopics = schedule.filter(s => s.difficulty >= 7).length;
    if (highDiffTopics > 0) {
      insights.push({
        type: 'warning',
        message: `${highDiffTopics} high-difficulty sessions scheduled. Consider extra preparation.`
      });
    }
    
    // Session duration variety
    const avgDuration = schedule
      .filter(s => s.type === 'study')
      .reduce((sum, s) => sum + s.duration, 0) / schedule.filter(s => s.type === 'study').length;
    
    if (avgDuration < 45) {
      insights.push({
        type: 'success',
        message: 'Shorter sessions planned for better focus retention!'
      });
    }
    
    return insights;
  }
};

// Dummy data generator
const generateDummyData = () => {
  const topics = [
    { id: 1, name: 'Advanced Algorithms', category: 'Computer Science', difficulty: 9, mastery: 35, focusScore: 65 },
    { id: 2, name: 'React Hooks', category: 'Web Development', difficulty: 6, mastery: 60, focusScore: 75 },
    { id: 3, name: 'Database Design', category: 'Backend', difficulty: 7, mastery: 45, focusScore: 70 },
    { id: 4, name: 'CSS Layouts', category: 'Frontend', difficulty: 4, mastery: 70, focusScore: 80 },
    { id: 5, name: 'Machine Learning Basics', category: 'AI/ML', difficulty: 8, mastery: 30, focusScore: 60 },
    { id: 6, name: 'REST APIs', category: 'Backend', difficulty: 5, mastery: 65, focusScore: 75 },
    { id: 7, name: 'Testing & Debugging', category: 'Quality', difficulty: 6, mastery: 50, focusScore: 70 },
  ];
  
  const focusPattern = Array.from({ length: 24 }, (_, hour) => {
    let focus = 30;
    if (hour >= 6 && hour <= 9) focus = 85;
    else if (hour >= 10 && hour <= 12) focus = 90;
    else if (hour >= 14 && hour <= 16) focus = 60;
    else if (hour >= 17 && hour <= 20) focus = 75;
    else if (hour >= 21 && hour <= 23) focus = 55;
    
    return { hour, focus };
  });
  
  return { topics, focusPattern };
};

const DynamicTimetable = () => {
  const [topics, setTopics] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [insights, setInsights] = useState([]);
  const [preferences, setPreferences] = useState({
    startTime: 480, // 8:00 AM in minutes
    endTime: 1260, // 9:00 PM in minutes
    studyDays: [0, 1, 2, 3, 4], // Mon-Fri
    totalHoursPerDay: 4
  });
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [showSettings, setShowSettings] = useState(false);
  const [focusPattern, setFocusPattern] = useState([]);
  
  useEffect(() => {
    const { topics: dummyTopics, focusPattern: pattern } = generateDummyData();
    setTopics(dummyTopics);
    setFocusPattern(pattern);
    generateSchedule(dummyTopics, preferences, pattern);
  }, []);
  
  const generateSchedule = (topicList, prefs, pattern) => {
    const newSchedule = TimetableEngine.generateTimetable(topicList, prefs, pattern);
    setSchedule(newSchedule);
    
    const newInsights = TimetableEngine.generateInsights(newSchedule, topicList);
    setInsights(newInsights);
  };
  
  const handleRegenerateSchedule = () => {
    generateSchedule(topics, preferences, focusPattern);
  };
  
  const handlePreferenceChange = (key, value) => {
    const newPrefs = { ...preferences, [key]: value };
    setPreferences(newPrefs);
    generateSchedule(topics, newPrefs, focusPattern);
  };
  
  const toggleStudyDay = (dayIndex) => {
    const newDays = preferences.studyDays.includes(dayIndex)
      ? preferences.studyDays.filter(d => d !== dayIndex)
      : [...preferences.studyDays, dayIndex].sort();
    
    handlePreferenceChange('studyDays', newDays);
  };
  
  const formatTime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours > 12 ? hours - 12 : hours === 0 ? 12 : hours;
    return `${displayHours}:${mins.toString().padStart(2, '0')} ${period}`;
  };
  
  const getDifficultyColor = (difficulty) => {
    if (difficulty >= 8) return 'from-red-600 to-red-700 border-red-500';
    if (difficulty >= 6) return 'from-orange-600 to-orange-700 border-orange-500';
    if (difficulty >= 4) return 'from-yellow-600 to-yellow-700 border-yellow-500';
    return 'from-green-600 to-green-700 border-green-500';
  };
  
  const getDifficultyBadge = (difficulty) => {
    if (difficulty >= 8) return 'bg-red-500/20 text-red-400 border-red-500';
    if (difficulty >= 6) return 'bg-orange-500/20 text-orange-400 border-orange-500';
    if (difficulty >= 4) return 'bg-yellow-500/20 text-yellow-400 border-yellow-500';
    return 'bg-green-500/20 text-green-400 border-green-500';
  };
  
  const getTimeIcon = (minutes) => {
    const hour = Math.floor(minutes / 60);
    if (hour >= 6 && hour < 12) return Sun;
    if (hour >= 12 && hour < 17) return Coffee;
    return Moon;
  };
  
  const exportTimetable = () => {
    const text = schedule
      .filter(s => s.type === 'study')
      .map(s => `${s.day}: ${s.topic} (${formatTime(s.startTime)} - ${formatTime(s.endTime)}) - ${s.duration}min`)
      .join('\n');
    
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `study-timetable-${Date.now()}.txt`;
    a.click();
  };
  
  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const daySchedule = schedule.filter(s => s.day === selectedDay);
  
  const stats = {
    totalSessions: schedule.filter(s => s.type === 'study').length,
    totalStudyTime: Math.floor(schedule.filter(s => s.type === 'study').reduce((sum, s) => sum + s.duration, 0) / 60),
    avgSessionLength: Math.round(schedule.filter(s => s.type === 'study').reduce((sum, s) => sum + s.duration, 0) / schedule.filter(s => s.type === 'study').length),
    highDiffSessions: schedule.filter(s => s.difficulty >= 7).length
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl">
                <Calendar className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Dynamic Study Timetable</h1>
                <p className="text-slate-400 text-sm">AI-Optimized Schedule Based on Difficulty & Focus</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleRegenerateSchedule}
                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors"
              >
                <RefreshCw className="w-4 h-4" />
                Regenerate
              </button>
              <button
                onClick={exportTimetable}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              >
                <Download className="w-5 h-5 text-slate-300" />
              </button>
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5 text-slate-300" />
              </button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 border border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Total Sessions</p>
                  <p className="text-4xl font-bold text-white">{stats.totalSessions}</p>
                </div>
                <Calendar className="w-10 h-10 text-blue-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl p-4 border border-emerald-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Study Hours</p>
                  <p className="text-4xl font-bold text-white">{stats.totalStudyTime}h</p>
                </div>
                <Clock className="w-10 h-10 text-emerald-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-4 border border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Avg Session</p>
                  <p className="text-4xl font-bold text-white">{stats.avgSessionLength}m</p>
                </div>
                <Zap className="w-10 h-10 text-purple-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-xl p-4 border border-orange-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm font-medium">High Difficulty</p>
                  <p className="text-4xl font-bold text-white">{stats.highDiffSessions}</p>
                </div>
                <TrendingUp className="w-10 h-10 text-orange-300 opacity-80" />
              </div>
            </div>
          </div>
          
          {/* Settings Panel */}
          {showSettings && (
            <div className="mt-6 p-6 bg-slate-900/50 border border-slate-700 rounded-xl">
              <h3 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
                <Settings className="w-5 h-5" />
                Preferences
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-slate-400 text-sm mb-2 block">Study Days</label>
                  <div className="flex flex-wrap gap-2">
                    {daysOfWeek.map((day, idx) => (
                      <button
                        key={idx}
                        onClick={() => toggleStudyDay(idx)}
                        className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all ${
                          preferences.studyDays.includes(idx)
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-800 text-slate-400 hover:bg-slate-700'
                        }`}
                      >
                        {day.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="text-slate-400 text-sm mb-2 block">Hours Per Day: {preferences.totalHoursPerDay}h</label>
                  <input
                    type="range"
                    min="1"
                    max="8"
                    value={preferences.totalHoursPerDay}
                    onChange={(e) => handlePreferenceChange('totalHoursPerDay', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-slate-500 mt-1">
                    <span>1h</span>
                    <span>8h</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Day Selector */}
          <div className="lg:col-span-1 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" />
              Select Day
            </h2>
            
            <div className="space-y-2">
              {daysOfWeek.map((day, idx) => {
                const daySessions = schedule.filter(s => s.day === day && s.type === 'study').length;
                const isStudyDay = preferences.studyDays.includes(idx);
                
                return (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    disabled={!isStudyDay}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      selectedDay === day
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 border-2 border-indigo-500'
                        : isStudyDay
                        ? 'bg-slate-800 hover:bg-slate-700 border-2 border-slate-700'
                        : 'bg-slate-900/50 border-2 border-slate-800 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white">{day}</span>
                      {isStudyDay && (
                        <span className="text-xs bg-white/20 px-2 py-1 rounded-full text-white">
                          {daySessions} sessions
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          
          {/* Timetable View */}
          <div className="lg:col-span-3 space-y-6">
            {/* Day Schedule */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <Clock className="w-6 h-6 text-indigo-400" />
                {selectedDay}'s Schedule
              </h2>
              
              {daySchedule.length === 0 ? (
                <div className="text-center py-12">
                  <Calendar className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg">No sessions scheduled for this day</p>
                  <p className="text-slate-500 text-sm mt-2">Enable this day in settings to add sessions</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {daySchedule.map((session, idx) => {
                    const TimeIcon = getTimeIcon(session.startTime);
                    
                    if (session.type === 'break') {
                      return (
                        <div key={idx} className="flex items-center gap-4 py-3">
                          <div className="w-24 text-slate-500 text-sm text-right">
                            {formatTime(session.startTime)}
                          </div>
                          <div className="flex-1 flex items-center gap-3 p-3 bg-slate-900/30 border border-slate-700 rounded-lg">
                            <Coffee className="w-5 h-5 text-slate-500" />
                            <span className="text-slate-400 text-sm">Break ({session.duration} min)</span>
                          </div>
                        </div>
                      );
                    }
                    
                    return (
                      <div key={idx} className="flex items-start gap-4">
                        <div className="w-24 text-slate-400 text-sm text-right pt-4">
                          {formatTime(session.startTime)}
                        </div>
                        
                        <div className={`flex-1 p-4 bg-gradient-to-r ${getDifficultyColor(session.difficulty)} rounded-xl border-2 shadow-lg`}>
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <TimeIcon className="w-5 h-5 text-white" />
                                <h3 className="font-bold text-white text-lg">{session.topic}</h3>
                              </div>
                              <p className="text-white/80 text-sm">{session.category}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-3xl font-bold text-white">{session.duration}</p>
                              <p className="text-xs text-white/80">minutes</p>
                            </div>
                          </div>
                          
                          <div className="flex items-center justify-between bg-white/10 rounded-lg p-3">
                            <div className="flex items-center gap-3">
                              <span className={`text-xs px-2 py-1 rounded-full border font-semibold ${getDifficultyBadge(session.difficulty)}`}>
                                Difficulty: {session.difficulty}/10
                              </span>
                              <span className="text-xs text-white/80">
                                Focus: {session.focusRequired}%
                              </span>
                            </div>
                            <span className="text-xs text-white/70">
                              {formatTime(session.startTime)} - {formatTime(session.endTime)}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
            
            {/* Insights */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Brain className="w-5 h-5 text-purple-400" />
                AI Insights
              </h2>
              
              <div className="space-y-3">
                {insights.map((insight, idx) => {
                  const Icon = insight.type === 'success' ? CheckCircle : insight.type === 'warning' ? AlertCircle : Brain;
                  const bgColor = insight.type === 'success' ? 'bg-emerald-950/40 border-emerald-700/50' :
                                 insight.type === 'warning' ? 'bg-yellow-950/40 border-yellow-700/50' :
                                 'bg-blue-950/40 border-blue-700/50';
                  const iconColor = insight.type === 'success' ? 'text-emerald-400' :
                                   insight.type === 'warning' ? 'text-yellow-400' :
                                   'text-blue-400';
                  
                  return (
                    <div key={idx} className={`p-4 ${bgColor} border rounded-lg`}>
                      <div className="flex items-start gap-3">
                        <Icon className={`w-5 h-5 ${iconColor} flex-shrink-0 mt-0.5`} />
                        <p className="text-slate-200 text-sm">{insight.message}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Topics Overview */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-4">Topics Being Studied</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {topics.map(topic => {
                  const sessionsCount = schedule.filter(s => s.topicId === topic.id).length;
                  
                  return (
                    <div key={topic.id} className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-white">{topic.name}</h3>
                        <span className={`text-xs px-2 py-1 rounded-full border font-semibold ${getDifficultyBadge(topic.difficulty)}`}>
                          {topic.difficulty}/10
                        </span>
                      </div>
                      <p className="text-slate-400 text-xs mb-3">{topic.category}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-500">{sessionsCount} sessions scheduled</span>
                        <span className="text-slate-400">Mastery: {topic.mastery}%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DynamicTimetable;