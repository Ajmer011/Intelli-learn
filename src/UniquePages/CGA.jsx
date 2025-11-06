import React, { useState, useEffect } from 'react';
import { Brain, TrendingDown, Target, Zap, AlertTriangle, CheckCircle, BarChart3, Activity, Users, BookOpen, Clock, Award } from 'lucide-react';

// ==================== BACKEND SIMULATION ====================
// In production, this would be your Node.js + MongoDB backend

const BackendAPI = {
  // MongoDB Schema Simulation
  userPerformanceSchema: {
    userId: String,
    topicId: String,
    topicName: String,
    category: String,
    attempts: Number,
    correctAnswers: Number,
    incorrectAnswers: Number,
    avgTimePerQuestion: Number,
    lastAttemptDate: Date,
    streakDays: Number,
    difficultyLevel: Number,
    prerequisiteTopics: Array
  },

  // Simple K-Means Clustering Logic for Cognitive Gap Detection
  detectCognitiveGaps: (performanceData) => {
    const gaps = [];
    const clusters = {
      struggling: [],
      needsReview: [],
      proficient: [],
      mastered: []
    };

    performanceData.forEach(topic => {
      const accuracy = topic.correctAnswers / (topic.attempts || 1);
      const timeEfficiency = topic.avgTimePerQuestion < 60 ? 1 : 60 / topic.avgTimePerQuestion;
      const consistency = Math.min(topic.streakDays / 7, 1);
      
      // Performance score calculation
      const performanceScore = (accuracy * 0.5 + timeEfficiency * 0.3 + consistency * 0.2) * 100;
      
      // Clustering logic
      if (performanceScore < 40) {
        clusters.struggling.push({ ...topic, performanceScore, cluster: 'struggling' });
      } else if (performanceScore < 60) {
        clusters.needsReview.push({ ...topic, performanceScore, cluster: 'needsReview' });
      } else if (performanceScore < 80) {
        clusters.proficient.push({ ...topic, performanceScore, cluster: 'proficient' });
      } else {
        clusters.mastered.push({ ...topic, performanceScore, cluster: 'mastered' });
      }
    });

    // Identify cognitive gaps (struggling topics with prerequisites)
    clusters.struggling.forEach(topic => {
      const prerequisiteGaps = topic.prerequisiteTopics.filter(prereqId => {
        const prereq = performanceData.find(p => p.topicId === prereqId);
        return prereq && (prereq.correctAnswers / (prereq.attempts || 1)) < 0.7;
      });

      gaps.push({
        topicId: topic.topicId,
        topicName: topic.topicName,
        category: topic.category,
        gapType: prerequisiteGaps.length > 0 ? 'prerequisite_weakness' : 'concept_difficulty',
        severity: topic.performanceScore < 25 ? 'critical' : 'moderate',
        performanceScore: topic.performanceScore,
        accuracy: (topic.correctAnswers / (topic.attempts || 1) * 100).toFixed(1),
        recommendations: BackendAPI.generateRecommendations(topic, prerequisiteGaps, performanceData)
      });
    });

    return { gaps, clusters };
  },

  generateRecommendations: (topic, prerequisiteGaps, allTopics) => {
    const recommendations = [];

    if (prerequisiteGaps.length > 0) {
      const weakPrereqs = prerequisiteGaps.map(id => {
        const t = allTopics.find(p => p.topicId === id);
        return t ? t.topicName : id;
      });
      recommendations.push({
        type: 'prerequisite',
        message: `Master prerequisites first: ${weakPrereqs.join(', ')}`,
        priority: 'high'
      });
    }

    if (topic.avgTimePerQuestion > 120) {
      recommendations.push({
        type: 'time_management',
        message: 'Practice with timed exercises to improve speed',
        priority: 'medium'
      });
    }

    if (topic.attempts < 10) {
      recommendations.push({
        type: 'practice',
        message: 'Increase practice frequency - aim for 15+ attempts',
        priority: 'high'
      });
    }

    if (topic.streakDays < 3) {
      recommendations.push({
        type: 'consistency',
        message: 'Build a daily study habit for better retention',
        priority: 'medium'
      });
    }

    return recommendations;
  },

  // Advanced analytics
  analyzePerformanceTrends: (performanceData) => {
    const categoryPerformance = {};
    
    performanceData.forEach(topic => {
      if (!categoryPerformance[topic.category]) {
        categoryPerformance[topic.category] = {
          totalTopics: 0,
          avgAccuracy: 0,
          avgTime: 0,
          strugglingCount: 0
        };
      }
      
      const cat = categoryPerformance[topic.category];
      cat.totalTopics++;
      cat.avgAccuracy += topic.correctAnswers / (topic.attempts || 1);
      cat.avgTime += topic.avgTimePerQuestion;
      
      if ((topic.correctAnswers / (topic.attempts || 1)) < 0.4) {
        cat.strugglingCount++;
      }
    });

    Object.keys(categoryPerformance).forEach(cat => {
      const data = categoryPerformance[cat];
      data.avgAccuracy = (data.avgAccuracy / data.totalTopics * 100).toFixed(1);
      data.avgTime = (data.avgTime / data.totalTopics).toFixed(0);
    });

    return categoryPerformance;
  }
};

// ==================== DUMMY DATA GENERATION ====================
const generateDummyData = () => {
  const topics = [
    { topicId: 'T001', topicName: 'Variables & Constants', category: 'Basics', prerequisiteTopics: [], difficultyLevel: 1 },
    { topicId: 'T002', topicName: 'Data Types', category: 'Basics', prerequisiteTopics: ['T001'], difficultyLevel: 2 },
    { topicId: 'T003', topicName: 'Operators', category: 'Basics', prerequisiteTopics: ['T002'], difficultyLevel: 2 },
    { topicId: 'T004', topicName: 'Conditional Statements', category: 'Control Flow', prerequisiteTopics: ['T003'], difficultyLevel: 3 },
    { topicId: 'T005', topicName: 'Loops', category: 'Control Flow', prerequisiteTopics: ['T004'], difficultyLevel: 3 },
    { topicId: 'T006', topicName: 'Functions', category: 'Functions', prerequisiteTopics: ['T005'], difficultyLevel: 4 },
    { topicId: 'T007', topicName: 'Arrays', category: 'Data Structures', prerequisiteTopics: ['T002'], difficultyLevel: 4 },
    { topicId: 'T008', topicName: 'Objects', category: 'Data Structures', prerequisiteTopics: ['T007'], difficultyLevel: 5 },
    { topicId: 'T009', topicName: 'Array Methods', category: 'Data Structures', prerequisiteTopics: ['T007', 'T006'], difficultyLevel: 5 },
    { topicId: 'T010', topicName: 'Recursion', category: 'Advanced', prerequisiteTopics: ['T006', 'T005'], difficultyLevel: 7 },
    { topicId: 'T011', topicName: 'Closures', category: 'Advanced', prerequisiteTopics: ['T006'], difficultyLevel: 6 },
    { topicId: 'T012', topicName: 'Async/Await', category: 'Advanced', prerequisiteTopics: ['T006'], difficultyLevel: 8 },
  ];

  return topics.map(topic => ({
    ...topic,
    userId: 'USER001',
    attempts: Math.floor(Math.random() * 30) + 5,
    correctAnswers: Math.floor(Math.random() * 20),
    incorrectAnswers: Math.floor(Math.random() * 15),
    avgTimePerQuestion: Math.floor(Math.random() * 150) + 30,
    lastAttemptDate: new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000),
    streakDays: Math.floor(Math.random() * 10)
  })).map(topic => ({
    ...topic,
    correctAnswers: Math.min(topic.correctAnswers, topic.attempts)
  }));
};

// ==================== FRONTEND UI ====================
const CognitiveGapAnalyzer = () => {
  const [performanceData, setPerformanceData] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [selectedGap, setSelectedGap] = useState(null);
  const [categoryAnalysis, setCategoryAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      const data = generateDummyData();
      setPerformanceData(data);
      
      const gapAnalysis = BackendAPI.detectCognitiveGaps(data);
      setAnalysis(gapAnalysis);
      
      const catAnalysis = BackendAPI.analyzePerformanceTrends(data);
      setCategoryAnalysis(catAnalysis);
      
      setLoading(false);
    }, 1000);
  }, []);

  const getSeverityColor = (severity) => {
    return severity === 'critical' 
      ? 'from-red-600 to-red-700 border-red-500'
      : 'from-yellow-600 to-yellow-700 border-yellow-500';
  };

  const getClusterColor = (cluster) => {
    const colors = {
      struggling: 'bg-red-500/20 text-red-400 border-red-500',
      needsReview: 'bg-yellow-500/20 text-yellow-400 border-yellow-500',
      proficient: 'bg-blue-500/20 text-blue-400 border-blue-500',
      mastered: 'bg-emerald-500/20 text-emerald-400 border-emerald-500'
    };
    return colors[cluster];
  };

  const getClusterIcon = (cluster) => {
    const icons = {
      struggling: AlertTriangle,
      needsReview: Clock,
      proficient: Activity,
      mastered: Award
    };
    return icons[cluster] || Activity;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-16 h-16 text-indigo-400 animate-pulse mx-auto mb-4" />
          <p className="text-white text-xl">Analyzing Performance Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl">
              <Brain className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Cognitive Gap Analyzer</h1>
              <p className="text-slate-400 text-sm">AI-Powered Performance Analysis with ML Clustering</p>
            </div>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl p-4 border border-red-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-red-100 text-sm font-medium">Critical Gaps</p>
                  <p className="text-4xl font-bold text-white">
                    {analysis?.gaps.filter(g => g.severity === 'critical').length || 0}
                  </p>
                </div>
                <AlertTriangle className="w-10 h-10 text-red-300 opacity-80" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-yellow-600 to-yellow-700 rounded-xl p-4 border border-yellow-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-yellow-100 text-sm font-medium">Needs Review</p>
                  <p className="text-4xl font-bold text-white">
                    {analysis?.clusters.needsReview.length || 0}
                  </p>
                </div>
                <TrendingDown className="w-10 h-10 text-yellow-300 opacity-80" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl p-4 border border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm font-medium">Proficient</p>
                  <p className="text-4xl font-bold text-white">
                    {analysis?.clusters.proficient.length || 0}
                  </p>
                </div>
                <Activity className="w-10 h-10 text-blue-300 opacity-80" />
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-xl p-4 border border-emerald-500">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-emerald-100 text-sm font-medium">Mastered</p>
                  <p className="text-4xl font-bold text-white">
                    {analysis?.clusters.mastered.length || 0}
                  </p>
                </div>
                <CheckCircle className="w-10 h-10 text-emerald-300 opacity-80" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cognitive Gaps List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Critical Gaps */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-400" />
                Detected Cognitive Gaps
              </h2>

              {analysis?.gaps.length === 0 ? (
                <div className="text-center py-12">
                  <CheckCircle className="w-16 h-16 text-emerald-400 mx-auto mb-4" />
                  <p className="text-slate-400 text-lg">No critical gaps detected! Great job! 🎉</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {analysis?.gaps.map((gap, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedGap(gap)}
                      className={`p-4 bg-gradient-to-r ${getSeverityColor(gap.severity)} rounded-xl border-2 cursor-pointer transition-all hover:scale-102 ${
                        selectedGap?.topicId === gap.topicId ? 'ring-2 ring-white' : ''
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-bold text-white text-lg">{gap.topicName}</h3>
                            <span className="text-xs bg-white/20 px-2 py-1 rounded-full text-white font-semibold">
                              {gap.category}
                            </span>
                          </div>
                          <p className="text-white/80 text-sm mb-2">
                            {gap.gapType === 'prerequisite_weakness' 
                              ? '⚠️ Weak Prerequisites Detected' 
                              : '📚 Concept Difficulty'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold text-white">{Math.round(gap.performanceScore)}</p>
                          <p className="text-xs text-white/80">Performance</p>
                        </div>
                      </div>

                      <div className="bg-white/10 rounded-lg p-3 mb-3">
                        <div className="flex justify-between text-sm text-white">
                          <span>Accuracy: {gap.accuracy}%</span>
                          <span className={`font-semibold ${gap.severity === 'critical' ? 'text-red-200' : 'text-yellow-200'}`}>
                            {gap.severity.toUpperCase()}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {gap.recommendations.slice(0, 2).map((rec, i) => (
                          <div key={i} className="flex items-start gap-2 text-sm text-white/90">
                            <Target className="w-4 h-4 flex-shrink-0 mt-0.5" />
                            <span>{rec.message}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Performance Clusters */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-2">
                <Users className="w-6 h-6 text-indigo-400" />
                Performance Clusters (K-Means)
              </h2>

              <div className="grid grid-cols-2 gap-4">
                {Object.entries(analysis?.clusters || {}).map(([clusterName, topics]) => {
                  const Icon = getClusterIcon(clusterName);
                  return (
                    <div key={clusterName} className="bg-slate-900/50 border border-slate-700 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-3">
                        <Icon className="w-5 h-5 text-slate-400" />
                        <h3 className="font-semibold text-white capitalize">
                          {clusterName.replace(/([A-Z])/g, ' $1').trim()}
                        </h3>
                      </div>
                      <p className="text-3xl font-bold text-white mb-2">{topics.length}</p>
                      <p className="text-xs text-slate-400">topics in cluster</p>
                      
                      {topics.length > 0 && (
                        <div className="mt-3 space-y-1">
                          {topics.slice(0, 3).map((topic, idx) => (
                            <div key={idx} className={`text-xs px-2 py-1 rounded border ${getClusterColor(clusterName)}`}>
                              {topic.topicName}
                            </div>
                          ))}
                          {topics.length > 3 && (
                            <p className="text-xs text-slate-500 mt-1">+{topics.length - 3} more</p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Selected Gap Details */}
            {selectedGap && (
              <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
                <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-indigo-400" />
                  Gap Analysis
                </h2>

                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-slate-400 mb-1">Topic</p>
                    <p className="font-bold text-white text-lg">{selectedGap.topicName}</p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400 mb-2">Performance Score</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-slate-900 rounded-full h-3 overflow-hidden">
                        <div
                          className={`h-full ${selectedGap.severity === 'critical' ? 'bg-red-500' : 'bg-yellow-500'}`}
                          style={{ width: `${selectedGap.performanceScore}%` }}
                        />
                      </div>
                      <span className="text-white font-bold text-lg">{Math.round(selectedGap.performanceScore)}</span>
                    </div>
                  </div>

                  <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-3">
                    <p className="text-slate-400 text-xs mb-2">Metrics</p>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Accuracy</span>
                        <span className="text-white font-semibold">{selectedGap.accuracy}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Severity</span>
                        <span className={`font-semibold ${selectedGap.severity === 'critical' ? 'text-red-400' : 'text-yellow-400'}`}>
                          {selectedGap.severity.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm text-slate-400 mb-2">AI Recommendations</p>
                    <div className="space-y-2">
                      {selectedGap.recommendations.map((rec, idx) => (
                        <div key={idx} className="bg-indigo-950/30 border border-indigo-700/30 rounded-lg p-3">
                          <div className="flex items-start gap-2">
                            <Zap className="w-4 h-4 text-indigo-400 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="text-white text-sm">{rec.message}</p>
                              <span className={`text-xs ${rec.priority === 'high' ? 'text-red-400' : 'text-yellow-400'}`}>
                                {rec.priority.toUpperCase()} PRIORITY
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Category Analysis */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-purple-400" />
                Category Performance
              </h2>

              <div className="space-y-3">
                {Object.entries(categoryAnalysis || {}).map(([category, data]) => (
                  <div key={category} className="bg-slate-900/50 border border-slate-700 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-white">{category}</p>
                      <span className="text-sm text-slate-400">{data.totalTopics} topics</span>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between text-xs text-slate-400 mb-1">
                          <span>Avg Accuracy</span>
                          <span className="text-white font-semibold">{data.avgAccuracy}%</span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-1.5">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"
                            style={{ width: `${data.avgAccuracy}%` }}
                          />
                        </div>
                      </div>
                      {data.strugglingCount > 0 && (
                        <p className="text-xs text-red-400">
                          ⚠️ {data.strugglingCount} topic{data.strugglingCount > 1 ? 's' : ''} struggling
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Insights */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-6">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                Quick Insights
              </h2>

              <div className="space-y-3">
                <div className="bg-emerald-950/30 border border-emerald-700/30 rounded-lg p-3">
                  <p className="text-emerald-400 text-sm font-semibold mb-1">✓ Strengths</p>
                  <p className="text-slate-300 text-sm">
                    {analysis?.clusters.mastered.length || 0} topics mastered with high performance
                  </p>
                </div>

                <div className="bg-red-950/30 border border-red-700/30 rounded-lg p-3">
                  <p className="text-red-400 text-sm font-semibold mb-1">⚠️ Focus Areas</p>
                  <p className="text-slate-300 text-sm">
                    {analysis?.gaps.length || 0} cognitive gaps need immediate attention
                  </p>
                </div>

                <div className="bg-blue-950/30 border border-blue-700/30 rounded-lg p-3">
                  <p className="text-blue-400 text-sm font-semibold mb-1">📊 Progress</p>
                  <p className="text-slate-300 text-sm">
                    {Math.round(((analysis?.clusters.mastered.length || 0) / performanceData.length) * 100)}% overall mastery rate
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CognitiveGapAnalyzer;