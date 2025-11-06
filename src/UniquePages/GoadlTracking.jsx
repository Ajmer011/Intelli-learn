import React, { useState, useEffect, useRef } from 'react';
import { Target, TrendingUp, Calendar, Award, Plus, Trash2 } from 'lucide-react';

export default function GoalTracker() {
  const [goals, setGoals] = useState([
    {
      id: 1,
      name: 'Read 24 Books',
      target: 24,
      current: 8,
      unit: 'books',
      deadline: '2025-12-31',
      history: [
        { date: '2025-09-01', value: 3 },
        { date: '2025-10-01', value: 5 },
        { date: '2025-11-01', value: 8 }
      ]
    },
    {
      id: 2,
      name: 'Save Money',
      target: 100000,
      current: 35000,
      unit: '₹',
      deadline: '2026-03-31',
      history: [
        { date: '2025-08-01', value: 15000 },
        { date: '2025-09-01', value: 22000 },
        { date: '2025-10-01', value: 28000 },
        { date: '2025-11-01', value: 35000 }
      ]
    }
  ]);
  const [selectedGoal, setSelectedGoal] = useState(goals[0]);
  const [newProgress, setNewProgress] = useState('');
  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const generateForecast = (goal) => {
    const history = goal.history;
    if (history.length < 2) return null;

    // Calculate growth rate
    const recent = history.slice(-3);
    let totalGrowth = 0;
    for (let i = 1; i < recent.length; i++) {
      totalGrowth += recent[i].value - recent[i - 1].value;
    }
    const avgGrowth = totalGrowth / (recent.length - 1);

    // Generate forecast
    const forecast = [];
    let currentValue = goal.current;
    let currentDate = new Date();
    const deadlineDate = new Date(goal.deadline);

    while (currentDate <= deadlineDate && currentValue < goal.target) {
      currentDate = new Date(currentDate.setMonth(currentDate.getMonth() + 1));
      currentValue += avgGrowth;
      forecast.push({
        date: currentDate.toISOString().split('T')[0],
        value: Math.min(currentValue, goal.target)
      });
    }

    // Prediction
    const willComplete = forecast.some(f => f.value >= goal.target);
    const completionDate = willComplete 
      ? forecast.find(f => f.value >= goal.target)?.date 
      : null;

    return { forecast, willComplete, completionDate, avgGrowth };
  };

  const updateChart = (goal) => {
    if (!chartRef.current) return;

    const ctx = chartRef.current.getContext('2d');
    
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const forecast = generateForecast(goal);
    const allDates = [...goal.history.map(h => h.date)];
    const actualValues = [...goal.history.map(h => h.value)];
    const forecastValues = new Array(goal.history.length).fill(null);

    if (forecast) {
      allDates.push(...forecast.forecast.map(f => f.date));
      actualValues.push(...new Array(forecast.forecast.length).fill(null));
      forecastValues.push(...forecast.forecast.map(f => f.value));
    }

    const Chart = window.Chart;
    chartInstanceRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: allDates.map(d => new Date(d).toLocaleDateString('en-US', { month: 'short', year: '2-digit' })),
        datasets: [
          {
            label: 'Actual Progress',
            data: actualValues,
            borderColor: 'rgb(129, 140, 248)',
            backgroundColor: 'rgba(129, 140, 248, 0.2)',
            borderWidth: 3,
            tension: 0.4,
            fill: true,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: 'rgb(129, 140, 248)'
          },
          {
            label: 'Predicted Progress',
            data: forecastValues,
            borderColor: 'rgb(196, 181, 253)',
            backgroundColor: 'rgba(196, 181, 253, 0.2)',
            borderWidth: 3,
            borderDash: [5, 5],
            tension: 0.4,
            fill: true,
            pointRadius: 5,
            pointHoverRadius: 7,
            pointBackgroundColor: 'rgb(196, 181, 253)'
          },
          {
            label: 'Target',
            data: new Array(allDates.length).fill(goal.target),
            borderColor: 'rgb(74, 222, 128)',
            borderWidth: 2,
            borderDash: [10, 5],
            pointRadius: 0,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              font: { size: 12 },
              usePointStyle: true,
              color: '#9ca3af'
            }
          },
          tooltip: {
            mode: 'index',
            intersect: false,
            backgroundColor: 'rgba(17, 24, 39, 0.9)',
            titleColor: '#f9fafb',
            bodyColor: '#f9fafb',
            borderColor: '#374151',
            borderWidth: 1,
            callbacks: {
              label: function(context) {
                let label = context.dataset.label || '';
                if (label) label += ': ';
                if (context.parsed.y !== null) {
                  label += goal.unit === '₹' 
                    ? `₹${context.parsed.y.toLocaleString()}` 
                    : `${context.parsed.y} ${goal.unit}`;
                }
                return label;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: '#374151'
            },
            ticks: {
              color: '#9ca3af',
              callback: function(value) {
                return goal.unit === '₹' ? `₹${value/1000}k` : value;
              }
            }
          },
          x: {
            grid: {
              color: '#374151'
            },
            ticks: {
              color: '#9ca3af'
            }
          }
        }
      }
    });
  };

  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js';
    script.async = true;
    script.onload = () => {
      if (selectedGoal) {
        setTimeout(() => updateChart(selectedGoal), 100);
      }
    };
    document.body.appendChild(script);

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, []);

  useEffect(() => {
    if (window.Chart && selectedGoal) {
      updateChart(selectedGoal);
    }
  }, [selectedGoal]);

  const addProgress = () => {
    if (!newProgress || isNaN(newProgress)) return;

    const updatedGoals = goals.map(g => {
      if (g.id === selectedGoal.id) {
        const newValue = parseFloat(newProgress);
        return {
          ...g,
          current: newValue,
          history: [
            ...g.history,
            {
              date: new Date().toISOString().split('T')[0],
              value: newValue
            }
          ]
        };
      }
      return g;
    });

    setGoals(updatedGoals);
    setSelectedGoal(updatedGoals.find(g => g.id === selectedGoal.id));
    setNewProgress('');
  };

  const forecast = selectedGoal ? generateForecast(selectedGoal) : null;
  const progress = selectedGoal ? (selectedGoal.current / selectedGoal.target) * 100 : 0;
  const daysUntilDeadline = selectedGoal 
    ? Math.ceil((new Date(selectedGoal.deadline) - new Date()) / (1000 * 60 * 60 * 24))
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-800 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Target className="w-10 h-10 text-indigo-400" />
            <h1 className="text-4xl font-bold text-gray-100">Goal Tracker</h1>
          </div>
          <p className="text-gray-400">Track your progress with AI-powered predictions</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          {/* Goal Cards */}
          <div className="md:col-span-1 space-y-4">
            <h3 className="font-semibold text-gray-300 mb-3">Your Goals</h3>
            {goals.map(goal => (
              <div
                key={goal.id}
                onClick={() => setSelectedGoal(goal)}
                className={`p-4 rounded-xl cursor-pointer transition-all ${
                  selectedGoal?.id === goal.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/50 scale-105'
                    : 'bg-gray-800 hover:bg-gray-750 border border-gray-700 text-gray-200'
                }`}
              >
                <h4 className="font-semibold mb-2">{goal.name}</h4>
                <div className="text-sm opacity-90">
                  {goal.unit === '₹' ? `₹${goal.current.toLocaleString()}` : goal.current} / {goal.unit === '₹' ? `₹${goal.target.toLocaleString()}` : `${goal.target} ${goal.unit}`}
                </div>
                <div className={`mt-2 rounded-full h-2 ${selectedGoal?.id === goal.id ? 'bg-white bg-opacity-20' : 'bg-gray-700'}`}>
                  <div
                    className={`rounded-full h-2 transition-all ${selectedGoal?.id === goal.id ? 'bg-white' : 'bg-indigo-500'}`}
                    style={{ width: `${Math.min((goal.current / goal.target) * 100, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Main Chart Area */}
          <div className="md:col-span-2">
            <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-gray-100 mb-4">{selectedGoal?.name}</h3>
              <div className="h-80">
                <canvas ref={chartRef}></canvas>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-800 border border-gray-700 rounded-xl shadow p-4 text-center">
                <div className="text-2xl font-bold text-indigo-400">{progress.toFixed(0)}%</div>
                <div className="text-xs text-gray-400 mt-1">Complete</div>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-xl shadow p-4 text-center">
                <div className="text-2xl font-bold text-purple-400">{daysUntilDeadline}</div>
                <div className="text-xs text-gray-400 mt-1">Days Left</div>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-xl shadow p-4 text-center">
                <div className="text-2xl font-bold text-green-400">
                  {forecast?.avgGrowth.toFixed(0)}
                </div>
                <div className="text-xs text-gray-400 mt-1">Avg Growth</div>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-xl shadow p-4 text-center">
                <div className="text-lg font-bold text-pink-400">
                  {forecast?.willComplete ? '✓' : '⚠'}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                  {forecast?.willComplete ? 'On Track' : 'Behind'}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prediction Card */}
        {forecast && (
          <div className={`rounded-xl shadow-lg p-6 mb-6 border-2 ${
            forecast.willComplete 
              ? 'bg-gradient-to-r from-green-900/30 to-emerald-900/30 border-green-700/50' 
              : 'bg-gradient-to-r from-orange-900/30 to-amber-900/30 border-orange-700/50'
          }`}>
            <div className="flex items-start gap-4">
              <TrendingUp className={`w-8 h-8 ${forecast.willComplete ? 'text-green-400' : 'text-orange-400'}`} />
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-100 mb-2">📊 AI Prediction</h3>
                {forecast.willComplete ? (
                  <p className="text-gray-300">
                    Based on your current pace of <strong className="text-green-400">{forecast.avgGrowth.toFixed(1)} {selectedGoal.unit}/month</strong>, 
                    you're projected to reach your goal by <strong className="text-green-400">{new Date(forecast.completionDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</strong>! 
                    Keep up the great work! 🎉
                  </p>
                ) : (
                  <p className="text-gray-300">
                    At your current pace of <strong className="text-orange-400">{forecast.avgGrowth.toFixed(1)} {selectedGoal.unit}/month</strong>, 
                    you might not reach your goal by the deadline. Consider increasing your effort to stay on track! 💪
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Update Progress */}
        <div className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-100 mb-4">Update Progress</h3>
          <div className="flex gap-3">
            <input
              type="number"
              value={newProgress}
              onChange={(e) => setNewProgress(e.target.value)}
              placeholder={`Current value (${selectedGoal?.unit})`}
              className="flex-1 px-4 py-2 bg-gray-900 border border-gray-600 text-gray-100 placeholder-gray-500 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
            <button
              onClick={addProgress}
              className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-all font-semibold shadow-lg shadow-indigo-500/50"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}