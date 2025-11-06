import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Brain, Clock, TrendingUp, Zap, Moon, Sun, Coffee, Target, AlertCircle, CheckCircle, Activity } from 'lucide-react';

// Dummy behavioral data
const generateBehavioralData = () => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours = Array.from({ length: 24 }, (_, i) => i);
  
  // Weekly focus data
  const weeklyData = days.map((day, idx) => ({
    day,
    focusScore: 60 + Math.random() * 35,
    studyTime: 120 + Math.random() * 180,
    idleTime: 20 + Math.random() * 60,
    productivity: 70 + Math.random() * 25,
    distractions: Math.floor(Math.random() * 15) + 5
  }));
  
  // Hourly focus pattern (today)
  const hourlyData = hours.map(hour => {
    let focusScore = 30;
    if (hour >= 6 && hour <= 9) focusScore = 70 + Math.random() * 25; // Morning peak
    else if (hour >= 10 && hour <= 12) focusScore = 85 + Math.random() * 15; // Late morning peak
    else if (hour >= 13 && hour <= 15) focusScore = 55 + Math.random() * 20; // Post-lunch dip
    else if (hour >= 16 && hour <= 19) focusScore = 75 + Math.random() * 20; // Evening peak
    else if (hour >= 20 && hour <= 22) focusScore = 60 + Math.random() * 25; // Night study
    else focusScore = 20 + Math.random() * 20; // Low activity
    
    return {
      hour: `${hour.toString().padStart(2, '0')}:00`,
      hourNum: hour,
      focus: Math.round(focusScore),
      studyTime: focusScore > 60 ? Math.floor(Math.random() * 60) + 30 : Math.floor(Math.random() * 20),
      idleTime: focusScore < 50 ? Math.floor(Math.random() * 30) + 10 : Math.floor(Math.random() * 10)
    };
  });
  
  // Time of day performance
  const timeOfDayData = [
    { time: 'Morning\n(6-12)', value: 85, label: 'Peak Focus' },
    { time: 'Afternoon\n(12-17)', value: 65, label: 'Moderate' },
    { time: 'Evening\n(17-22)', value: 75, label: 'Good Focus' },
    { time: 'Night\n(22-6)', value: 35, label: 'Low Energy' }
  ];
  
  // Weekly patterns
  const weeklyPatterns = [
    { subject: 'Concentration', value: 85 },
    { subject: 'Consistency', value: 72 },
    { subject: 'Efficiency', value: 78 },
    { subject: 'Motivation', value: 80 },
    { subject: 'Energy Level', value: 75 }
  ];
  
  return { weeklyData, hourlyData, timeOfDayData, weeklyPatterns };
};

// AI Engine for recommendations
const FocusAI = {
  analyzeBestStudyTimes: (hourlyData) => {
    const sortedHours = [...hourlyData]
      .filter(h => h.hourNum >= 6 && h.hourNum <= 23)
      .sort((a, b) => b.focus - a.focus);
    
    const peakHours = sortedHours.slice(0, 3);
    const recommendations = [];
    
    peakHours.forEach((slot, idx) => {
      const time = slot.hourNum;
      let period = 'morning';
      let icon = 'sun';
      let reason = '';
      
      if (time >= 6 && time < 12) {
        period = 'morning';
        icon = 'sun';
        reason = 'Your brain shows peak alertness and cognitive performance';
      } else if (time >= 12 && time < 17) {
        period = 'afternoon';
        icon = 'coffee';
        reason = 'Sustained focus with moderate energy levels';
      } else if (time >= 17 && time < 22) {
        period = 'evening';
        icon = 'moon';
        reason = 'Good concentration with fewer distractions';
      }
      
      recommendations.push({
        rank: idx + 1,
        timeSlot: `${slot.hour} - ${(slot.hourNum + 2).toString().padStart(2, '0')}:00`,
        focusScore: slot.focus,
        period,
        icon,
        reason,
        priority: idx === 0 ? 'optimal' : idx === 1 ? 'good' : 'alternative'
      });
    });
    
    return recommendations;
  },
  
  generateInsights: (weeklyData, hourlyData) => {
    const avgFocus = weeklyData.reduce((sum, d) => sum + d.focusScore, 0) / weeklyData.length;
    const avgStudyTime = weeklyData.reduce((sum, d) => sum + d.studyTime, 0) / weeklyData.length;
    const avgIdle = weeklyData.reduce((sum, d) => sum + d.idleTime, 0) / weeklyData.length;
    const totalDistractions = weeklyData.reduce((sum, d) => sum + d.distractions, 0);
    
    const bestDay = weeklyData.reduce((max, day) => day.focusScore > max.focusScore ? day : max);
    const worstDay = weeklyData.reduce((min, day) => day.focusScore < min.focusScore ? day : min);
    
    const insights = [];
    
    if (avgFocus >= 80) {
      insights.push({
        type: 'success',
        message: 'Excellent focus levels! Keep up the momentum.',
        icon: 'check'
      });
    } else if (avgFocus < 70) {
      insights.push({
        type: 'warning',
        message: 'Focus levels below optimal. Consider shorter study sessions.',
        icon: 'alert'
      });
    }
    
    if (avgIdle > 30) {
      insights.push({
        type: 'warning',
        message: `High idle time detected (${Math.round(avgIdle)}min avg). Try the Pomodoro technique.`,
        icon: 'alert'
      });
    }
    
    if (totalDistractions > 50) {
      insights.push({
        type: 'info',
        message: 'Multiple distractions detected. Use focus mode or find a quieter space.',
        icon: 'alert'
      });
    }
    
    insights.push({
      type: 'info',
      message: `${bestDay.day} is your most productive day. Schedule important tasks then.`,
      icon: 'check'
    });
    
    return {
      avgFocus: Math.round(avgFocus),
      avgStudyTime: Math.round(avgStudyTime),
      avgIdle: Math.round(avgIdle),
      bestDay: bestDay.day,
      worstDay: worstDay.day,
      insights
    };
  },
  
  predictOptimalDuration: (focusScore) => {
    if (focusScore >= 85) return { duration: 90, technique: 'Extended Focus (90 min)' };
    if (focusScore >= 70) return { duration: 60, technique: 'Standard Session (60 min)' };
    if (focusScore >= 50) return { duration: 45, technique: 'Moderate Session (45 min)' };
    return { duration: 25, technique: 'Pomodoro (25 min)' };
  }
};

const PersonalizedFocusEngine = () => {
  const [data, setData] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [insights, setInsights] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [activeTab, setActiveTab] = useState('daily');
  
  useEffect(() => {
    const behavioralData = generateBehavioralData();
    setData(behavioralData);
    
    const recs = FocusAI.analyzeBestStudyTimes(behavioralData.hourlyData);
    setRecommendations(recs);
    
    const insightData = FocusAI.generateInsights(behavioralData.weeklyData, behavioralData.hourlyData);
    setInsights(insightData);
  }, []);
  
  if (!data || !insights) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading Focus Engine...</div>
      </div>
    );
  }
  
  const getPriorityColor = (priority) => {
    const colors = {
      optimal: 'from-emerald-600 to-emerald-700 border-emerald-500',
      good: 'from-blue-600 to-blue-700 border-blue-500',
      alternative: 'from-purple-600 to-purple-700 border-purple-500'
    };
    return colors[priority];
  };
  
  const getIcon = (iconName) => {
    const icons = {
      sun: Sun,
      coffee: Coffee,
      moon: Moon
    };
    const Icon = icons[iconName] || Sun;
    return <Icon className="w-6 h-6" />;
  };
  
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-800 border border-slate-700 p-3 rounded-lg shadow-xl">
          <p className="text-white font-semibold">{payload[0].payload.hour || payload[0].payload.day}</p>
          {payload.map((entry, idx) => (
            <p key={idx} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {Math.round(entry.value)}{entry.name.includes('Time') ? 'min' : ''}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Personalized Focus Engine</h1>
                <p className="text-slate-400 text-sm">AI-Powered Study Time Optimizer</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 bg-slate-900 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('daily')}
                className={`px-4 py-2 rounded-md transition-all ${
                  activeTab === 'daily'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Daily
              </button>
              <button
                onClick={() => setActiveTab('weekly')}
                className={`px-4 py-2 rounded-md transition-all ${
                  activeTab === 'weekly'
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Weekly
              </button>
            </div>
          </div>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl p-4 border border-indigo-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-indigo-100 text-sm font-medium">Avg Focus Score</p>
                  <p className="text-4xl font-bold text-white">{insights.avgFocus}</p>
                  <p className="text-indigo-200 text-xs mt-1">out of 100</p>
                </div>
                <Target className="w-10 h-10 text-indigo-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl p-4 border border-emerald-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Daily Study Time</p>
                  <p className="text-4xl font-bold text-white">{insights.avgStudyTime}</p>
                  <p className="text-emerald-200 text-xs mt-1">minutes/day</p>
                </div>
                <Clock className="w-10 h-10 text-emerald-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-xl p-4 border border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Idle Time</p>
                  <p className="text-4xl font-bold text-white">{insights.avgIdle}</p>
                  <p className="text-yellow-200 text-xs mt-1">minutes/day</p>
                </div>
                <Activity className="w-10 h-10 text-yellow-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-4 border border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm font-medium">Best Day</p>
                  <p className="text-3xl font-bold text-white">{insights.bestDay}</p>
                  <p className="text-purple-200 text-xs mt-1">peak performance</p>
                </div>
                <TrendingUp className="w-10 h-10 text-purple-300 opacity-80" />
              </div>
            </div>
          </div>
        </div>
        
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Charts Section */}
          <div className="lg:col-span-2 space-y-6">
            {/* Daily Focus Graph */}
            {activeTab === 'daily' && (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-indigo-400" />
                  Today's Focus Pattern
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data.hourlyData}>
                    <defs>
                      <linearGradient id="focusGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis 
                      dataKey="hour" 
                      stroke="#94a3b8"
                      tick={{ fill: '#94a3b8' }}
                      interval={2}
                    />
                    <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area 
                      type="monotone" 
                      dataKey="focus" 
                      stroke="#6366f1" 
                      strokeWidth={3}
                      fill="url(#focusGradient)"
                      name="Focus Score"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
            
            {/* Weekly Overview */}
            {activeTab === 'weekly' && (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-indigo-400" />
                  Weekly Performance
                </h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={data.weeklyData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis dataKey="day" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                    <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="focusScore" fill="#6366f1" radius={[8, 8, 0, 0]} name="Focus Score" />
                    <Bar dataKey="productivity" fill="#10b981" radius={[8, 8, 0, 0]} name="Productivity" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
            
            {/* Time Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Time of Day Performance</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={data.timeOfDayData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                    <XAxis type="number" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} />
                    <YAxis dataKey="time" type="category" stroke="#94a3b8" tick={{ fill: '#94a3b8' }} width={80} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="value" fill="#8b5cf6" radius={[0, 8, 8, 0]} name="Focus Score" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Performance Radar</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RadarChart data={data.weeklyPatterns}>
                    <PolarGrid stroke="#334155" />
                    <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                    <PolarRadiusAxis stroke="#94a3b8" />
                    <Radar name="Score" dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.6} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          
          {/* Recommendations Panel */}
          <div className="space-y-6">
            {/* AI Recommendations */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h2 className="text-xl font-bold text-white">Best Study Times</h2>
              </div>
              
              <div className="space-y-3">
                {recommendations.map((rec) => (
                  <div
                    key={rec.rank}
                    className={`p-4 bg-gradient-to-r ${getPriorityColor(rec.priority)} rounded-xl border-2 shadow-lg cursor-pointer transition-all hover:scale-105`}
                    onClick={() => setSelectedTime(rec)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="p-2 bg-white/20 rounded-lg">
                          {getIcon(rec.icon)}
                        </div>
                        <div>
                          <p className="font-bold text-white">Rank #{rec.rank}</p>
                          <p className="text-sm text-white/90">{rec.timeSlot}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-white">{rec.focusScore}</p>
                        <p className="text-xs text-white/80">focus score</p>
                      </div>
                    </div>
                    <p className="text-sm text-white/90 mb-2">{rec.reason}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs bg-white/20 px-2 py-1 rounded-full text-white font-semibold uppercase">
                        {rec.priority}
                      </span>
                      <span className="text-xs text-white/80">
                        {FocusAI.predictOptimalDuration(rec.focusScore).technique}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* AI Insights */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-6 h-6 text-purple-400" />
                <h2 className="text-xl font-bold text-white">AI Insights</h2>
              </div>
              
              <div className="space-y-3">
                {insights.insights.map((insight, idx) => {
                  const Icon = insight.type === 'success' ? CheckCircle : insight.type === 'warning' ? AlertCircle : Activity;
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
                        <p className="text-sm text-slate-200">{insight.message}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Study Efficiency</span>
                  <div className="flex items-center gap-2">
                    <div className="w-24 bg-slate-900 rounded-full h-2">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"
                        style={{ width: `${(insights.avgStudyTime / (insights.avgStudyTime + insights.avgIdle)) * 100}%` }}
                      />
                    </div>
                    <span className="text-white font-semibold text-sm">
                      {Math.round((insights.avgStudyTime / (insights.avgStudyTime + insights.avgIdle)) * 100)}%
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Weekly Consistency</span>
                  <span className="text-white font-semibold">
                    {Math.round((data.weeklyData.filter(d => d.focusScore > 70).length / 7) * 100)}%
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Best Streak</span>
                  <span className="text-white font-semibold">{Math.floor(Math.random() * 5) + 3} days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalizedFocusEngine;