import React, { useState, useEffect, useRef } from 'react';
import { Brain, Send, User, Bot, Settings, Trash2, Download, Sparkles, TrendingUp, BookOpen, Zap, MessageSquare, Loader } from 'lucide-react';

// Simulated AI responses (since we can't make real API calls in artifacts)
const AIEngine = {
  detectLearningLevel: (messages) => {
    const userMessages = messages.filter(m => m.role === 'user');
    const totalWords = userMessages.reduce((sum, m) => sum + m.content.split(' ').length, 0);
    const avgWords = totalWords / (userMessages.length || 1);
    const complexity = userMessages.some(m => 
      m.content.match(/\b(advanced|complex|algorithm|architecture|optimization)\b/i)
    );
    
    if (complexity || avgWords > 20) return { level: 'Advanced', score: 85 };
    if (avgWords > 10) return { level: 'Intermediate', score: 60 };
    return { level: 'Beginner', score: 35 };
  },
  
  analyzeContext: (messages) => {
    const recentMessages = messages.slice(-5);
    const topics = new Set();
    const keywords = ['javascript', 'react', 'python', 'data', 'algorithm', 'design', 'api', 'database'];
    
    recentMessages.forEach(m => {
      keywords.forEach(k => {
        if (m.content.toLowerCase().includes(k)) topics.add(k);
      });
    });
    
    return {
      topics: Array.from(topics),
      contextLength: recentMessages.length,
      lastTopic: topics.size > 0 ? Array.from(topics)[topics.size - 1] : 'general'
    };
  },
  
  generateResponse: (userMessage, chatHistory, learningLevel) => {
    const level = learningLevel.level;
    const context = AIEngine.analyzeContext(chatHistory);
    
    // Simulate different response styles based on learning level
    const responses = {
      'Beginner': {
        'hello': "Hi there! 👋 I'm your AI Mentor. I'm here to help you learn at your own pace. What would you like to explore today?",
        'help': "I can help you with programming, concepts, problem-solving, and more! Start by asking me about any topic you're curious about. I'll explain things step-by-step.",
        'explain': `Let me break this down into simple steps for you:\n\n1. **Start with basics** - We'll build a strong foundation\n2. **Practice examples** - Learn by doing\n3. **Ask questions** - No question is too small!\n\nWhat specific topic interests you?`,
        'default': `Great question! As a beginner, let me explain this in simple terms:\n\n${userMessage.includes('?') ? 'This concept' : 'What you mentioned'} is fundamental to understanding programming. Think of it like learning to ride a bike - we start with training wheels!\n\nWould you like me to:\n• Explain with a simple analogy\n• Show a basic example\n• Break it into smaller steps`
      },
      'Intermediate': {
        'hello': "Hello! 🎯 I see you have some experience. Let's dive deeper into concepts and optimize your learning path. What are you working on?",
        'help': "I can assist with intermediate concepts, best practices, debugging strategies, and project guidance. What challenges are you facing?",
        'explain': `Here's a comprehensive explanation:\n\n**Core Concept**: ${userMessage.substring(0, 50)}...\n\n**How it works**: This builds on fundamentals you already know. The key insight is understanding the relationship between components.\n\n**Practical applications**: You'll use this in real-world scenarios like API integration, state management, and optimization.\n\nShall we explore a specific use case?`,
        'default': `Interesting question! At your level, you're ready to understand the nuances:\n\n**Key Points**:\n• This concept scales beyond basics\n• Consider performance implications\n• Think about edge cases\n\n**Best Practice**: ${context.topics.length > 0 ? `Since you're learning ${context.topics[0]}, this ties directly into that.` : 'This is commonly used in production environments.'}\n\nWant to see a more advanced implementation?`
      },
      'Advanced': {
        'hello': "Welcome! 🚀 I can see you're experienced. Let's tackle complex problems, architectural decisions, and advanced patterns. What's on your mind?",
        'help': "I specialize in advanced topics: system design, performance optimization, scalability, architectural patterns, and cutting-edge techniques. How can I assist?",
        'explain': `Let's analyze this from an architectural perspective:\n\n**Technical Deep Dive**:\n• Low-level implementation details\n• Performance characteristics (Big-O analysis)\n• Trade-offs and design decisions\n\n**Advanced Patterns**: You might consider combining this with ${context.topics[0] || 'related patterns'} for optimal results.\n\n**Industry Context**: This approach is used by companies like Netflix, Google, and Uber for handling scale.\n\nInterested in the underlying algorithms?`,
        'default': `Excellent question - this gets into advanced territory:\n\n**Architectural Considerations**:\n1. Scalability implications\n2. Memory/CPU trade-offs\n3. Distributed system challenges\n\n**Optimization Strategy**: Given your experience, you'd want to consider:\n• Caching layers\n• Async patterns\n• Microservices architecture\n\n**Research**: Recent papers from ACM/IEEE discuss novel approaches to this problem.\n\nShall we dive into implementation details or explore alternative architectures?`
      }
    };
    
    const levelResponses = responses[level];
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return levelResponses['hello'];
    }
    if (lowerMessage.includes('help')) {
      return levelResponses['help'];
    }
    if (lowerMessage.includes('explain') || lowerMessage.includes('what is')) {
      return levelResponses['explain'];
    }
    
    return levelResponses['default'];
  }
};

const AIMentorChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "Hello! 👋 I'm your AI Mentor. I adapt my teaching style to your learning level. Ask me anything about programming, concepts, or problem-solving!",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [learningLevel, setLearningLevel] = useState({ level: 'Beginner', score: 35 });
  const [showSettings, setShowSettings] = useState(false);
  const [chatStats, setChatStats] = useState({ totalMessages: 0, topics: [] });
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  useEffect(() => {
    const level = AIEngine.detectLearningLevel(messages);
    setLearningLevel(level);
    
    const context = AIEngine.analyzeContext(messages);
    setChatStats({
      totalMessages: messages.filter(m => m.role === 'user').length,
      topics: context.topics
    });
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;
    
    const userMessage = {
      id: messages.length + 1,
      role: 'user',
      content: inputMessage,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    
    // Simulate AI thinking time
    setTimeout(() => {
      const aiResponse = AIEngine.generateResponse(inputMessage, [...messages, userMessage], learningLevel);
      
      const assistantMessage = {
        id: messages.length + 2,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  const clearChat = () => {
    setMessages([{
      id: 1,
      role: 'assistant',
      content: "Chat cleared! Let's start fresh. What would you like to learn today?",
      timestamp: new Date().toISOString()
    }]);
  };
  
  const exportChat = () => {
    const chatText = messages.map(m => 
      `[${new Date(m.timestamp).toLocaleTimeString()}] ${m.role === 'user' ? 'You' : 'AI Mentor'}: ${m.content}`
    ).join('\n\n');
    
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mentor-chat-${Date.now()}.txt`;
    a.click();
  };
  
  const getLevelColor = (level) => {
    const colors = {
      'Beginner': 'from-green-500 to-emerald-600',
      'Intermediate': 'from-blue-500 to-indigo-600',
      'Advanced': 'from-purple-500 to-pink-600'
    };
    return colors[level] || colors['Beginner'];
  };
  
  const getLevelBadgeColor = (level) => {
    const colors = {
      'Beginner': 'bg-green-500/20 text-green-400 border-green-500',
      'Intermediate': 'bg-blue-500/20 text-blue-400 border-blue-500',
      'Advanced': 'bg-purple-500/20 text-purple-400 border-purple-500'
    };
    return colors[level] || colors['Beginner'];
  };
  
  const quickPrompts = [
    { text: "Explain a concept simply", icon: BookOpen },
    { text: "Help me debug", icon: Zap },
    { text: "Best practices", icon: TrendingUp },
    { text: "Project guidance", icon: MessageSquare }
  ];
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 border-b border-slate-700 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl">
                <Brain className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">AI Mentor</h1>
                <p className="text-slate-400 text-sm">Adaptive Learning Assistant</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Learning Level Badge */}
              <div className={`px-4 py-2 rounded-lg border ${getLevelBadgeColor(learningLevel.level)} flex items-center gap-2`}>
                <Sparkles className="w-4 h-4" />
                <span className="font-semibold text-sm">{learningLevel.level}</span>
              </div>
              
              {/* Action Buttons */}
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              >
                <Settings className="w-5 h-5 text-slate-300" />
              </button>
              <button
                onClick={exportChat}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              >
                <Download className="w-5 h-5 text-slate-300" />
              </button>
              <button
                onClick={clearChat}
                className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors"
              >
                <Trash2 className="w-5 h-5 text-slate-300" />
              </button>
            </div>
          </div>
          
          {/* Settings Panel */}
          {showSettings && (
            <div className="mt-4 p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
              <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Learning Analytics
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-slate-900/50 p-3 rounded-lg">
                  <p className="text-slate-400 text-xs mb-1">Messages Sent</p>
                  <p className="text-white text-2xl font-bold">{chatStats.totalMessages}</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded-lg">
                  <p className="text-slate-400 text-xs mb-1">Learning Level</p>
                  <p className="text-white text-2xl font-bold">{learningLevel.score}</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded-lg">
                  <p className="text-slate-400 text-xs mb-1">Topics Explored</p>
                  <p className="text-white text-2xl font-bold">{chatStats.topics.length}</p>
                </div>
              </div>
              {chatStats.topics.length > 0 && (
                <div className="mt-3">
                  <p className="text-slate-400 text-xs mb-2">Recent Topics:</p>
                  <div className="flex flex-wrap gap-2">
                    {chatStats.topics.map((topic, idx) => (
                      <span key={idx} className="px-2 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-xs">
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Main Chat Area */}
      <div className="flex-1 overflow-hidden flex flex-col max-w-5xl w-full mx-auto">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {message.role === 'assistant' && (
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getLevelColor(learningLevel.level)} flex items-center justify-center flex-shrink-0`}>
                  <Bot className="w-6 h-6 text-white" />
                </div>
              )}
              
              <div
                className={`max-w-[70%] rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-indigo-600 to-indigo-700 text-white'
                    : 'bg-slate-800 text-slate-100 border border-slate-700'
                }`}
              >
                <div className="prose prose-invert max-w-none">
                  {message.content.split('\n').map((line, idx) => (
                    <p key={idx} className="mb-2 last:mb-0 text-sm leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
                <p className="text-xs opacity-60 mt-2">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </p>
              </div>
              
              {message.role === 'user' && (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center flex-shrink-0">
                  <User className="w-6 h-6 text-white" />
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex gap-3 justify-start">
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getLevelColor(learningLevel.level)} flex items-center justify-center`}>
                <Bot className="w-6 h-6 text-white" />
              </div>
              <div className="bg-slate-800 border border-slate-700 rounded-2xl p-4">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        {/* Quick Prompts */}
        {messages.length === 1 && (
          <div className="px-4 pb-4">
            <p className="text-slate-400 text-sm mb-3">Quick start:</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {quickPrompts.map((prompt, idx) => {
                const Icon = prompt.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => setInputMessage(prompt.text)}
                    className="flex items-center gap-2 p-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors text-left"
                  >
                    <Icon className="w-4 h-4 text-indigo-400 flex-shrink-0" />
                    <span className="text-slate-200 text-sm">{prompt.text}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        
        {/* Input Area */}
        <div className="p-4 bg-slate-800/50 border-t border-slate-700">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-3">
              <textarea
                ref={inputRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything... (Press Enter to send)"
                className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows="3"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className={`px-6 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                  inputMessage.trim() && !isTyping
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-500/20'
                    : 'bg-slate-700 text-slate-500 cursor-not-allowed'
                }`}
              >
                {isTyping ? (
                  <Loader className="w-5 h-5 animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
            <p className="text-slate-500 text-xs mt-2 text-center">
              AI adapts to your {learningLevel.level.toLowerCase()} level • {chatStats.totalMessages} messages sent
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIMentorChat;