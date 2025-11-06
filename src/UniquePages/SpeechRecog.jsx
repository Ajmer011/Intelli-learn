import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, RotateCcw, Brain } from 'lucide-react';

export default function ConceptClarityEvaluator() {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [topic, setTopic] = useState('');
  const recognitionRef = useRef(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript + ' ';
          }
        }
        if (finalTranscript) {
          setTranscript(prev => prev + finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }
  }, []);

  const analyzeClarity = (text) => {
    const words = text.toLowerCase().split(/\s+/);
    const wordCount = words.length;

    // Key concept indicators
    const structureWords = ['first', 'second', 'then', 'next', 'finally', 'because', 'therefore', 'thus', 'however', 'although'];
    const definitionWords = ['is', 'means', 'refers to', 'defined as', 'consists of', 'essentially'];
    const exampleWords = ['example', 'instance', 'such as', 'like', 'for instance', 'specifically'];
    const causeEffectWords = ['causes', 'leads to', 'results in', 'due to', 'because of', 'affects'];

    const countMatches = (keywords) => {
      return keywords.filter(kw => text.toLowerCase().includes(kw)).length;
    };

    const structureScore = countMatches(structureWords);
    const definitionScore = countMatches(definitionWords);
    const exampleScore = countMatches(exampleWords);
    const causeEffectScore = countMatches(causeEffectWords);

    // Calculate clarity score (0-100)
    const totalScore = structureScore + definitionScore + exampleScore + causeEffectScore;
    const clarityScore = Math.min(100, Math.round((totalScore / wordCount) * 100 * 10 + (wordCount > 30 ? 20 : 0)));

    // Determine feedback
    let feedback = '';
    let level = '';
    if (clarityScore >= 70) {
      level = 'Excellent';
      feedback = 'Your explanation is well-structured with clear definitions and examples!';
    } else if (clarityScore >= 50) {
      level = 'Good';
      feedback = 'Solid explanation! Try adding more examples or structure words.';
    } else if (clarityScore >= 30) {
      level = 'Fair';
      feedback = 'You\'re on the right track. Consider defining terms more clearly.';
    } else {
      level = 'Needs Work';
      feedback = 'Try organizing your thoughts with structure words and clear definitions.';
    }

    return {
      score: clarityScore,
      level,
      feedback,
      wordCount,
      breakdown: {
        structure: structureScore,
        definitions: definitionScore,
        examples: exampleScore,
        causeEffect: causeEffectScore
      }
    };
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      if (transcript) {
        setAnalysis(analyzeClarity(transcript));
      }
    } else {
      setTranscript('');
      setAnalysis(null);
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const reset = () => {
    setTranscript('');
    setAnalysis(null);
    setIsListening(false);
    recognitionRef.current?.stop();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Brain className="w-10 h-10 text-indigo-600" />
            <h1 className="text-4xl font-bold text-gray-800">Concept Clarity Evaluator</h1>
          </div>
          <p className="text-gray-600">Explain any topic and get instant feedback on your clarity</p>
        </div>

        {/* Topic Input */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            What topic are you explaining? (optional)
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., Photosynthesis, Machine Learning, Economics..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Recording Controls */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6">
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={toggleListening}
              className={`px-8 py-4 rounded-full font-semibold text-white transition-all transform hover:scale-105 ${
                isListening
                  ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isListening ? (
                <span className="flex items-center gap-2">
                  <MicOff className="w-5 h-5" />
                  Stop & Analyze
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Mic className="w-5 h-5" />
                  Start Speaking
                </span>
              )}
            </button>
            <button
              onClick={reset}
              className="p-4 rounded-full bg-gray-200 hover:bg-gray-300 transition-all"
              title="Reset"
            >
              <RotateCcw className="w-5 h-5 text-gray-700" />
            </button>
          </div>

          {isListening && (
            <div className="text-center text-indigo-600 font-medium">
              🎤 Listening... Start explaining!
            </div>
          )}
        </div>

        {/* Transcript */}
        {transcript && (
          <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Your Explanation:</h3>
            <p className="text-gray-700 leading-relaxed">{transcript}</p>
          </div>
        )}

        {/* Analysis Results */}
        {analysis && (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Clarity Analysis</h3>
            
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Clarity Score</span>
                <span className="text-2xl font-bold text-indigo-600">{analysis.score}/100</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${analysis.score}%` }}
                />
              </div>
              <div className="mt-2 text-center">
                <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold ${
                  analysis.score >= 70 ? 'bg-green-100 text-green-800' :
                  analysis.score >= 50 ? 'bg-blue-100 text-blue-800' :
                  analysis.score >= 30 ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {analysis.level}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <p className="text-gray-700 italic">"{analysis.feedback}"</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-indigo-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-indigo-600">{analysis.breakdown.structure}</div>
                <div className="text-xs text-gray-600 mt-1">Structure Words</div>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-purple-600">{analysis.breakdown.definitions}</div>
                <div className="text-xs text-gray-600 mt-1">Definitions</div>
              </div>
              <div className="bg-pink-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-pink-600">{analysis.breakdown.examples}</div>
                <div className="text-xs text-gray-600 mt-1">Examples</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-600">{analysis.breakdown.causeEffect}</div>
                <div className="text-xs text-gray-600 mt-1">Cause/Effect</div>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600 text-center">
              Word count: {analysis.wordCount}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}