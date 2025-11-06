import React, { useState, useEffect } from 'react';
import { Brain, TrendingUp, Target, Book, Award, Zap, Clock, Trophy, ChevronRight } from 'lucide-react';

// Enhanced ML Engine with more sophisticated algorithms
const MLEngine = {
  calculateMastery: (topic, attempts, correctRate, timeSpent, streak, recentPerformance) => {
    const base = correctRate * 0.4;
    const consistency = Math.min(attempts / 15, 1) * 0.15;
    const engagement = Math.min(timeSpent / 5400, 1) * 0.15;
    const streakBonus = Math.min(streak / 7, 1) * 0.15;
    const recentBonus = recentPerformance * 0.15;
    return Math.min(base + consistency + engagement + streakBonus + recentBonus, 1);
  },
  
  calculateDifficulty: (topic, userLevel) => {
    const baseLevel = topic.difficultyLevel || 1;
    const adjustment = userLevel - baseLevel;
    return Math.max(1, Math.min(10, baseLevel - adjustment * 0.3));
  },
  
  predictSuccess: (topic, prerequisites, userMastery) => {
    if (prerequisites.length === 0) return 0.9;
    const prereqMastery = prerequisites.reduce((sum, id) => {
      const prereq = userMastery.find(t => t.id === id);
      return sum + (prereq?.mastery || 0);
    }, 0) / prerequisites.length;
    
    return Math.min(0.95, prereqMastery * 0.7 + 0.25);
  },
  
  suggestNextTopics: (userData, topics) => {
    const userLevel = topics.reduce((sum, t) => sum + t.mastery, 0) / topics.length;
    const masteredTopics = topics.filter(t => t.mastery >= 0.75);
    const weakTopics = topics.filter(t => t.mastery < 0.35 && t.attempts > 0);
    const untouched = topics.filter(t => t.attempts === 0);
    
    const suggestions = [];
    
    // Critical weak topics
    weakTopics.forEach(topic => {
      if (topic.importance > 0.7) {
        suggestions.push({
          topic: topic.id,
          reason: 'critical_weak',
          priority: 0.95,
          confidence: 0.9,
          estimatedTime: Math.ceil((0.75 - topic.mastery) * 120),
          message: `🎯 Critical: ${topic.name} needs strengthening`,
          color: 'red'
        });
      }
    });
    
    // Review mastered topics
    masteredTopics.forEach(topic => {
      const daysSinceStudy = (Date.now() - topic.lastStudied) / (1000 * 60 * 60 * 24);
      if (daysSinceStudy > 7) {
        suggestions.push({
          topic: topic.id,
          reason: 'review',
          priority: 0.6,
          confidence: 0.85,
          estimatedTime: 20,
          message: `🔄 Review ${topic.name} to maintain mastery`,
          color: 'blue'
        });
      }
    });
    
    // New topics with prerequisites met
    untouched.forEach(topic => {
      const prereqsMet = topic.prerequisites.every(prereqId => {
        const prereq = topics.find(t => t.id === prereqId);
        return prereq && prereq.mastery >= 0.7;
      });
      
      if (prereqsMet) {
        const successProbability = this.predictSuccess(topic, topic.prerequisites, topics);
        suggestions.push({
          topic: topic.id,
          reason: 'ready_advance',
          priority: 0.85,
          confidence: successProbability,
          estimatedTime: 90,
          message: `✨ Ready for ${topic.name} (${Math.round(successProbability * 100)}% success rate)`,
          color: 'green'
        });
      }
    });
    
    // In-progress topics
    topics.filter(t => t.mastery >= 0.35 && t.mastery < 0.75).forEach(topic => {
      suggestions.push({
        topic: topic.id,
        reason: 'continue',
        priority: 0.7,
        confidence: 0.8,
        estimatedTime: Math.ceil((0.75 - topic.mastery) * 100),
        message: `⚡ Continue ${topic.name} - ${Math.round(topic.mastery * 100)}% complete`,
        color: 'yellow'
      });
    });
    
    return suggestions.sort((a, b) => b.priority - a.priority).slice(0, 5);
  },
  
  generateInsights: (topics) => {
    const totalMastery = topics.reduce((sum, t) => sum + t.mastery, 0) / topics.length;
    const learningVelocity = topics.filter(t => t.mastery > 0).length / topics.length;
    const strongCategories = {};
    
    topics.forEach(t => {
      if (!strongCategories[t.category]) strongCategories[t.category] = [];
      strongCategories[t.category].push(t.mastery);
    });
    
    const categoryStrength = Object.entries(strongCategories).map(([cat, scores]) => ({
      category: cat,
      strength: scores.reduce((a, b) => a + b, 0) / scores.length
    })).sort((a, b) => b.strength - a.strength);
    
    return {
      overallMastery: totalMastery,
      learningVelocity,
      strongestCategory: categoryStrength[0],
      weakestCategory: categoryStrength[categoryStrength.length - 1]
    };
  }
};

const generateLearningData = () => {
  const topics = [
    { id: 1, name: 'Variables', category: 'Basics', prerequisites: [], importance: 0.95, difficultyLevel: 1 },
    { id: 2, name: 'Data Types', category: 'Basics', prerequisites: [1], importance: 0.9, difficultyLevel: 2 },
    { id: 3, name: 'Operators', category: 'Basics', prerequisites: [2], importance: 0.85, difficultyLevel: 2 },
    { id: 4, name: 'Functions', category: 'Intermediate', prerequisites: [1, 2], importance: 0.95, difficultyLevel: 4 },
    { id: 5, name: 'Arrays', category: 'Intermediate', prerequisites: [2, 3], importance: 0.85, difficultyLevel: 4 },
    { id: 6, name: 'Objects', category: 'Intermediate', prerequisites: [2], importance: 0.9, difficultyLevel: 5 },
    { id: 7, name: 'Loops', category: 'Intermediate', prerequisites: [3, 5], importance: 0.85, difficultyLevel: 4 },
    { id: 8, name: 'Conditionals', category: 'Intermediate', prerequisites: [3], importance: 0.9, difficultyLevel: 3 },
    { id: 9, name: 'Recursion', category: 'Advanced', prerequisites: [4, 7], importance: 0.75, difficultyLevel: 7 },
    { id: 10, name: 'Closures', category: 'Advanced', prerequisites: [4], importance: 0.8, difficultyLevel: 6 },
    { id: 11, name: 'Prototypes', category: 'Advanced', prerequisites: [6, 10], importance: 0.7, difficultyLevel: 7 },
    { id: 12, name: 'Async/Await', category: 'Advanced', prerequisites: [4, 10], importance: 0.85, difficultyLevel: 8 },
    { id: 13, name: 'Promises', category: 'Advanced', prerequisites: [4], importance: 0.85, difficultyLevel: 7 },
    { id: 14, name: 'Error Handling', category: 'Intermediate', prerequisites: [4], importance: 0.8, difficultyLevel: 5 },
  ];
  
  const userData = topics.map(topic => {
    const attempts = Math.floor(Math.random() * 25);
    const correctRate = Math.random();
    const timeSpent = Math.random() * 9000;
    const streak = Math.floor(Math.random() * 10);
    const recentPerformance = Math.random();
    
    return {
      ...topic,
      attempts,
      correctRate,
      timeSpent,
      streak,
      recentPerformance,
      mastery: MLEngine.calculateMastery(topic, attempts, correctRate, timeSpent, streak, recentPerformance),
      lastStudied: Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000
    };
  });
  
  return userData;
};

const AdaptiveLearningGraph = () => {
  const [topics, setTopics] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [insights, setInsights] = useState(null);
  const [stats, setStats] = useState({ mastered: 0, inProgress: 0, weak: 0 });
  
  useEffect(() => {
    const data = generateLearningData();
    setTopics(data);
    
    const nextTopics = MLEngine.suggestNextTopics({}, data);
    setSuggestions(nextTopics);
    
    const insightData = MLEngine.generateInsights(data);
    setInsights(insightData);
    
    const mastered = data.filter(t => t.mastery >= 0.75).length;
    const weak = data.filter(t => t.mastery < 0.35).length;
    const inProgress = data.length - mastered - weak;
    
    setStats({ mastered, inProgress, weak });
  }, []);
  
  const getMasteryColor = (mastery) => {
    if (mastery >= 0.75) return 'bg-emerald-500';
    if (mastery >= 0.5) return 'bg-blue-500';
    if (mastery >= 0.35) return 'bg-yellow-500';
    return 'bg-red-500';
  };
  
  const getMasteryBorder = (mastery) => {
    if (mastery >= 0.75) return 'border-emerald-500';
    if (mastery >= 0.5) return 'border-blue-500';
    if (mastery >= 0.35) return 'border-yellow-500';
    return 'border-red-500';
  };
  
  const getMasteryLabel = (mastery) => {
    if (mastery >= 0.75) return 'Mastered';
    if (mastery >= 0.5) return 'Proficient';
    if (mastery >= 0.35) return 'Learning';
    return 'Beginner';
  };
  
  const getSuggestionColor = (color) => {
    const colors = {
      red: 'from-red-600 to-red-700 border-red-500',
      green: 'from-emerald-600 to-emerald-700 border-emerald-500',
      blue: 'from-blue-600 to-blue-700 border-blue-500',
      yellow: 'from-yellow-600 to-yellow-700 border-yellow-500'
    };
    return colors[color] || colors.green;
  };
  
  const simulatePractice = (topicId) => {
    setTopics(prev => prev.map(topic => {
      if (topic.id === topicId) {
        const newAttempts = topic.attempts + 5;
        const newCorrectRate = Math.min(topic.correctRate + 0.12, 0.98);
        const newTimeSpent = topic.timeSpent + 2400;
        const newStreak = topic.streak + 1;
        const newRecent = Math.min(topic.recentPerformance + 0.15, 0.95);
        
        return {
          ...topic,
          attempts: newAttempts,
          correctRate: newCorrectRate,
          timeSpent: newTimeSpent,
          streak: newStreak,
          recentPerformance: newRecent,
          mastery: MLEngine.calculateMastery(topic, newAttempts, newCorrectRate, newTimeSpent, newStreak, newRecent),
          lastStudied: Date.now()
        };
      }
      return topic;
    }));
    
    setTimeout(() => {
      const updatedData = topics.map(topic => {
        if (topic.id === topicId) {
          const newAttempts = topic.attempts + 5;
          const newCorrectRate = Math.min(topic.correctRate + 0.12, 0.98);
          const newTimeSpent = topic.timeSpent + 2400;
          const newStreak = topic.streak + 1;
          const newRecent = Math.min(topic.recentPerformance + 0.15, 0.95);
          return {
            ...topic,
            attempts: newAttempts,
            correctRate: newCorrectRate,
            timeSpent: newTimeSpent,
            streak: newStreak,
            recentPerformance: newRecent,
            mastery: MLEngine.calculateMastery(topic, newAttempts, newCorrectRate, newTimeSpent, newStreak, newRecent),
            lastStudied: Date.now()
          };
        }
        return topic;
      });
      
      setSuggestions(MLEngine.suggestNextTopics({}, updatedData));
      setInsights(MLEngine.generateInsights(updatedData));
      
      const mastered = updatedData.filter(t => t.mastery >= 0.75).length;
      const weak = updatedData.filter(t => t.mastery < 0.35).length;
      const inProgress = updatedData.length - mastered - weak;
      setStats({ mastered, inProgress, weak });
    }, 100);
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Adaptive Learning System</h1>
              <p className="text-slate-400 text-sm">AI-Powered Knowledge Graph</p>
            </div>
          </div>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl p-4 border border-emerald-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Mastered</p>
                  <p className="text-4xl font-bold text-white">{stats.mastered}</p>
                </div>
                <Trophy className="w-10 h-10 text-emerald-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 border border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">In Progress</p>
                  <p className="text-4xl font-bold text-white">{stats.inProgress}</p>
                </div>
                <TrendingUp className="w-10 h-10 text-blue-300 opacity-80" />
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-xl p-4 border border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Needs Focus</p>
                  <p className="text-4xl font-bold text-white">{stats.weak}</p>
                </div>
                <Target className="w-10 h-10 text-yellow-300 opacity-80" />
              </div>
            </div>
            
            {insights && (
              <div className="bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl p-4 border border-purple-500">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">Overall Score</p>
                    <p className="text-4xl font-bold text-white">{Math.round(insights.overallMastery * 100)}</p>
                  </div>
                  <Award className="w-10 h-10 text-purple-300 opacity-80" />
                </div>
              </div>
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Knowledge Map */}
          <div className="lg:col-span-2 bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Book className="w-6 h-6 text-indigo-400" />
              Knowledge Map
            </h2>
            
            <div className="space-y-6">
              {['Basics', 'Intermediate', 'Advanced'].map(category => (
                <div key={category}>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-sm font-bold text-slate-300 uppercase tracking-wider">{category}</h3>
                    <div className="flex-1 h-px bg-gradient-to-r from-slate-700 to-transparent" />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {topics.filter(t => t.category === category).map(topic => (
                      <button
                        key={topic.id}
                        onClick={() => setSelectedTopic(topic)}
                        className={`relative p-4 rounded-xl border-2 transition-all backdrop-blur-sm ${
                          selectedTopic?.id === topic.id
                            ? 'border-indigo-500 bg-indigo-950/50 shadow-lg shadow-indigo-500/20 scale-105'
                            : 'border-slate-700 bg-slate-800/50 hover:border-indigo-400 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className={`p-1.5 rounded-lg ${getMasteryColor(topic.mastery)} bg-opacity-20`}>
                            <Book className={`w-4 h-4 ${getMasteryColor(topic.mastery).replace('bg-', 'text-')}`} />
                          </div>
                          <span className={`w-3 h-3 rounded-full ${getMasteryColor(topic.mastery)} shadow-lg`} />
                        </div>
                        
                        <p className="font-bold text-sm text-white mb-1">{topic.name}</p>
                        <p className="text-xs text-slate-400 mb-2">{getMasteryLabel(topic.mastery)}</p>
                        
                        <div className="space-y-1">
                          <div className="bg-slate-900 rounded-full h-2 overflow-hidden">
                            <div
                              className={`h-full ${getMasteryColor(topic.mastery)} shadow-lg`}
                              style={{ width: `${topic.mastery * 100}%` }}
                            />
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-slate-500">Lvl {topic.difficultyLevel}</span>
                            <span className="text-slate-400 font-semibold">{Math.round(topic.mastery * 100)}%</span>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Panel */}
          <div className="space-y-6">
            {/* AI Suggestions */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-yellow-400" />
                <h2 className="text-xl font-bold text-white">AI Recommendations</h2>
              </div>
              
              <div className="space-y-3">
                {suggestions.map((suggestion, idx) => {
                  const topic = topics.find(t => t.id === suggestion.topic);
                  return (
                    <div
                      key={idx}
                      className={`p-4 bg-gradient-to-r ${getSuggestionColor(suggestion.color)} rounded-xl border-2 shadow-lg`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <p className="font-bold text-white text-sm">{topic?.name}</p>
                        <span className="text-xs bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full font-semibold">
                          {Math.round(suggestion.priority * 100)}%
                        </span>
                      </div>
                      <p className="text-sm text-white/90 mb-3">{suggestion.message}</p>
                      <div className="flex items-center justify-between text-xs text-white/80 mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {suggestion.estimatedTime} min
                        </span>
                        <span>Success: {Math.round(suggestion.confidence * 100)}%</span>
                      </div>
                      <button
                        onClick={() => simulatePractice(topic.id)}
                        className="w-full bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold text-sm py-2.5 rounded-lg transition-all flex items-center justify-center gap-2"
                      >
                        Start Learning
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
            
            {/* Selected Topic Details */}
            {selectedTopic && (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-indigo-400" />
                  Topic Analysis
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-400 mb-2">Topic Name</p>
                    <p className="font-bold text-white text-lg">{selectedTopic.name}</p>
                    <p className="text-xs text-slate-500">{selectedTopic.category} • Level {selectedTopic.difficultyLevel}</p>
                  </div>
                  
                  <div>
                    <p className="text-sm text-slate-400 mb-2">Mastery Progress</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-900 rounded-full h-3 overflow-hidden border border-slate-700">
                        <div
                          className={`h-full ${getMasteryColor(selectedTopic.mastery)} shadow-lg`}
                          style={{ width: `${selectedTopic.mastery * 100}%` }}
                        />
                      </div>
                      <span className="font-bold text-white text-lg min-w-[50px] text-right">
                        {Math.round(selectedTopic.mastery * 100)}%
                      </span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm text-slate-400 mb-2">Performance Metrics</p>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="bg-slate-900/50 border border-slate-700 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">Practice Sessions</p>
                        <p className="font-bold text-white text-xl">{selectedTopic.attempts}</p>
                      </div>
                      <div className="bg-slate-900/50 border border-slate-700 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">Accuracy Rate</p>
                        <p className="font-bold text-white text-xl">{Math.round(selectedTopic.correctRate * 100)}%</p>
                      </div>
                      <div className="bg-slate-900/50 border border-slate-700 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">Study Streak</p>
                        <p className="font-bold text-white text-xl">{selectedTopic.streak} days</p>
                      </div>
                      <div className="bg-slate-900/50 border border-slate-700 p-3 rounded-lg">
                        <p className="text-slate-400 text-xs mb-1">Time Invested</p>
                        <p className="font-bold text-white text-xl">{Math.round(selectedTopic.timeSpent / 60)}m</p>
                      </div>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => simulatePractice(selectedTopic.id)}
                    className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
                  >
                    <Zap className="w-5 h-5" />
                    Practice Now
                  </button>
                </div>
              </div>
            )}
            
            {/* Learning Insights */}
            {insights && (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-400" />
                  Learning Insights
                </h2>
                
                <div className="space-y-3 text-sm">
                  <div className="bg-slate-900/50 border border-slate-700 p-3 rounded-lg">
                    <p className="text-slate-400 mb-1">Learning Velocity</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-800 rounded-full h-2">
                        <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: `${insights.learningVelocity * 100}%` }} />
                      </div>
                      <span className="text-white font-semibold">{Math.round(insights.learningVelocity * 100)}%</span>
                    </div>
                  </div>
                  
                  <div className="bg-emerald-950/30 border border-emerald-700/30 p-3 rounded-lg">
                    <p className="text-emerald-400 text-xs mb-1">Strongest Area</p>
                    <p className="text-white font-semibold">{insights.strongestCategory.category}</p>
                    <p className="text-emerald-300 text-xs">{Math.round(insights.strongestCategory.strength * 100)}% mastery</p>
                  </div>
                  
                  <div className="bg-red-950/30 border border-red-700/30 p-3 rounded-lg">
                    <p className="text-red-400 text-xs mb-1">Needs Improvement</p>
                    <p className="text-white font-semibold">{insights.weakestCategory.category}</p>
                    <p className="text-red-300 text-xs">{Math.round(insights.weakestCategory.strength * 100)}% mastery</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdaptiveLearningGraph;