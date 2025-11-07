import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
const HomePage = () => {
  const [stats, setStats] = useState({ students: 0, subjects: 0, quizzes: 0, success: 0 });

  // Animate stats counter
  useEffect(() => {
    const animateStats = () => {
      const target = { students: 50000, subjects: 200, quizzes: 100000, success: 98 };
      const duration = 2500;
      const steps = 80;
      const increment = duration / steps;
      let currentStep = 0;

      const timer = setInterval(() => {
        currentStep++;
        setStats({
          students: Math.min(Math.floor(target.students * (currentStep / steps)), target.students),
          subjects: Math.min(Math.floor(target.subjects * (currentStep / steps)), target.subjects),
          quizzes: Math.min(Math.floor(target.quizzes * (currentStep / steps)), target.quizzes),
          success: Math.min(Math.floor(target.success * (currentStep / steps)), target.success),
        });
        if (currentStep >= steps) clearInterval(timer);
      }, increment);
    };

    const timer = setTimeout(animateStats, 1500);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="font-sans text-gray-100 bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 min-h-screen relative overflow-x-hidden">
      {/* Animated Background Particles */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-blue-400 rounded-full opacity-20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          ></div>
        ))}
      </div>

      {/* Top Navbar */}
      <nav className="bg-slate-900 bg-opacity-90 backdrop-blur-xl text-white px-6 py-4 flex justify-between items-center shadow-2xl border-b border-blue-900 border-opacity-20">
        <div className="flex items-center space-x-8">
          <span className="flex items-center text-sm opacity-90 hover:opacity-100 transition-opacity">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            +91 9516991004
          </span>
          <span className="flex items-center text-sm opacity-90 hover:opacity-100 transition-opacity">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
            support@Intellilearn.com
          </span>
        </div>
        <div className="flex items-center text-sm opacity-90 hover:opacity-100 transition-opacity">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H7v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
          Intellilearn.app
        </div>
      </nav>

      {/* Main Navbar */}
      <nav className="bg-slate-900 bg-opacity-95 backdrop-blur-2xl shadow-2xl px-6 py-4 flex justify-between items-center sticky top-0 z-50 border-b border-blue-900 border-opacity-10">
        <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 flex items-center">
          <svg className="w-10 h-10 mr-3 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>
          Intellilearn
        </div>
        <ul className="hidden md:flex space-x-10 text-gray-300 font-semibold">
          {[
            { name: 'Home', id: 'home' },
            { name: 'Features', id: 'features' },
            { name: 'Subjects', id: 'subjects' },
            { name: 'Solutions', id: 'solutions' },
            { name: 'Insights', id: 'insights' },
            { name: 'About', id: 'about' },
            { name: 'Contact', id: 'contact' },
          ].map((item) => (
            <li key={item.id} className="relative group">
              <button
                onClick={() => scrollToSection(item.id)}
                className="cursor-pointer hover:text-blue-300 transition-all duration-300"
              >
                {item.name}
              </button>
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>
        <div className="flex space-x-4">
          <Link to="/login"><button className="bg-gradient-to-r from-blue-900/80 to-indigo-900/80 text-white px-4 py-2.5 rounded-full hover:scale-105 transition-all duration-300 flex items-center backdrop-blur-sm border border-blue-700/30 shadow-lg text-sm font-medium">
        <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
        Student Login
      </button></Link>

      <Link to="/guardian"> <button className="bg-gradient-to-r from-blue-900/80 to-indigo-900/80 text-white px-4 py-2.5 rounded-full hover:scale-105 transition-all duration-300 flex items-center backdrop-blur-sm border border-blue-700/30 shadow-lg text-sm font-medium">
        <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
        </svg>
        Guardian Portal
      </button></Link>

      <Link to="/trial">
        <button className="bg-gradient-to-r from-green-800/80 to-teal-800/80 text-white px-4 py-2.5 rounded-full hover:scale-105 transition-all duration-300 flex items-center backdrop-blur-sm border border-green-700/30 shadow-lg text-sm font-medium">
          <svg className="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
          </svg>
          Free Trial
        </button>
        </Link>
        </div>
      </nav>

      {/* Hero Section */}
     <section
  id="home"
  className="relative h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2070&auto=format&fit=crop')",
  }}
>
  {/* Layered Gradient Overlays */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-blue-900/80"></div>
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,0,50,0.4),_transparent_70%)]"></div>

  {/* Main Content */}
  <div className="relative z-10 text-center px-6 md:px-12 max-w-6xl mx-auto animate-fade-in">
    {/* Top Badge */}
    <div className="mb-6">
      <span className="inline-block px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm md:text-base font-semibold rounded-full shadow-lg animate-pulse-slow backdrop-blur-md">
        🚀 AI-Powered Learning Platform
      </span>
    </div>

    {/* Main Heading */}
    <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-2xl">
      Master Learning with <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">IntelliLearn</span>
    </h1>

    {/* Description */}
    <p className="text-lg md:text-2xl text-blue-200 max-w-3xl mx-auto mb-10 leading-relaxed drop-shadow-md animate-slide-up">
      Empower your academic journey with <span className="text-white font-semibold">personalized AI tutors</span>, <span className="text-white font-semibold">adaptive quizzes</span>, and <span className="text-white font-semibold">real-time progress tracking</span> — designed just for students like you.
    </p>

    {/* CTA Buttons */}
    <div className="flex flex-col sm:flex-row justify-center gap-6 animate-slide-up">
      <button
        onClick={() => scrollToSection('features')}
        className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white px-10 py-4 rounded-full font-bold text-lg md:text-xl hover:from-blue-600 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-2xl border border-blue-500/40 backdrop-blur-sm"
      >
        Explore Features
      </button>
      <button
        onClick={() => scrollToSection('trial')}
        className="bg-gradient-to-r from-emerald-700 to-teal-800 text-white px-10 py-4 rounded-full font-bold text-lg md:text-xl hover:from-emerald-600 hover:to-teal-700 hover:scale-105 transition-all duration-300 shadow-2xl border border-emerald-500/40 backdrop-blur-sm"
      >
        Start Free Trial
      </button>
    </div>

    {/* Trust Bar */}
    <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-blue-300 opacity-80 animate-slide-up">
      <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
        <span className="text-lg font-semibold text-white">💡 Trusted by 50K+ Students</span>
      </div>
      <div className="h-1 w-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full hidden sm:block"></div>
      <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
        <span className="text-lg font-semibold text-white">🎯 98% Success Rate</span>
      </div>
    </div>
  </div>

  {/* Subtle Floating Glow Effect */}
  <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-blue-700/40 rounded-full blur-[180px] animate-pulse-slow"></div>
</section>


      {/* Stats Section */}
      <section className="bg-slate-900 bg-opacity-50 py-20 px-6 border-b border-blue-900 border-opacity-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          {[
            { value: stats.students, label: 'Students Empowered', icon: '👨‍🎓' },
            { value: stats.subjects, label: 'Subjects Mastered', icon: '📚' },
            { value: stats.quizzes, label: 'Quizzes Conquered', icon: '🎯' },
            { value: `${stats.success}%`, label: 'Exam Success', icon: '🏆' },
          ].map((stat, i) => (
            <div key={i} className="p-8 bg-slate-800 bg-opacity-50 rounded-3xl backdrop-blur-md border border-blue-800 border-opacity-30 hover:bg-slate-700 hover:bg-opacity-60 transition-all duration-500 transform hover:scale-110 shadow-2xl" style={{ animation: 'fade-in 1s ease-out forwards', animationDelay: `${i * 150}ms` }}>
              <div className="text-6xl mb-4">{stat.icon}</div>
              <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200 mb-2">{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</div>
              <p className="text-gray-400 text-lg font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gradient-to-b from-slate-900 to-slate-950 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-6xl font-black text-center mb-20 drop-shadow-2xl bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Features Built for Students</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Adaptive AI Tutor',
                icon: '🤖',
                description: 'Your personal mentor that adapts to your learning style, explaining concepts in simple terms with interactive examples.',
                image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=2070&auto=format&fit=crop',
              },
              {
                title: 'Smart Quiz Engine',
                icon: '🎯',
                description: 'Generate unlimited practice quizzes with instant feedback and difficulty scaling to match your progress.',
                image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=2070&auto=format&fit=crop',
              },
              {
                title: 'Daily Progress Journal',
                icon: '📈',
                description: 'Visual dashboards tracking your study hours, retention rates, and predicting exam scores with actionable tips.',
                image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2070&auto=format&fit=crop',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="group relative overflow-hidden rounded-3xl bg-slate-800 bg-opacity-60 backdrop-blur-xl border border-blue-800 border-opacity-40 p-10 hover:bg-slate-700 hover:bg-opacity-80 transition-all duration-700 transform hover:scale-105 shadow-2xl"
                style={{ animation: 'slide-up 0.8s ease-out forwards', animationDelay: `${i * 250}ms` }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 from-opacity-20 to-purple-500 to-opacity-20 rounded-full transform -translate-y-16 translate-x-16 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-700 opacity-0 group-hover:opacity-100"></div>
                <img src={item.image} alt={item.title} className="w-full h-52 object-cover rounded-2xl mb-8 group-hover:scale-110 transition-transform duration-700" />
                <div className="text-6xl mb-6 text-center" style={{ animation: 'bounce-slow 2s ease-in-out infinite' }}>{item.icon}</div>
                <h3 className="text-3xl font-bold mb-6 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{item.title}</h3>
                <p className="text-gray-300 text-center leading-relaxed text-lg">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section id="subjects" className="bg-slate-950 py-24 px-6 border-y border-blue-900 border-opacity-10">
        <h2 className="text-6xl font-black text-center mb-20 text-blue-200 drop-shadow-2xl">Subjects Designed for Mastery</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
          {[
            { title: 'Mathematics', description: 'From algebra to calculus—solve problems step-by-step with visual aids.', image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2070&auto=format&fit=crop' },
            { title: 'Science', description: 'Hands-on simulations for physics, chemistry, and biology experiments.', image: 'https://images.unsplash.com/photo-1534801022146-4d77778aa412?q=80&w=2070&auto=format&fit=crop' },
            { title: 'History', description: 'Interactive timelines and AR reconstructions of key events.', image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=2070&auto=format&fit=crop' },
            { title: 'Literature', description: 'Deep dives into texts with AI-guided discussions and annotations.', image: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?q=80&w=2070&auto=format&fit=crop' },
          ].map((item, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-3xl bg-slate-800 bg-opacity-60 backdrop-blur-xl border border-blue-800 border-opacity-40 p-8 hover:bg-slate-700 hover:bg-opacity-80 transition-all duration-700 transform hover:scale-105 shadow-2xl"
              style={{ animation: 'fade-in 1s ease-out forwards', animationDelay: `${i * 200}ms` }}
            >
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-700" />
              <h3 className="text-2xl font-bold mb-4 text-center text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{item.title}</h3>
              <p className="text-gray-300 text-center leading-relaxed">{item.description}</p>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900 from-opacity-30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="bg-gradient-to-b from-slate-950 to-slate-900 py-24 px-6">
        <h2 className="text-6xl font-black text-center mb-20 text-white drop-shadow-2xl">Solutions for Student Success</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
          {[
            {
              title: 'Exam Mastery Toolkit',
              description: 'Step-by-step solved papers, mock tests, and AI feedback to ace any exam.',
              image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop',
              cta: 'Access Toolkit',
              badge: '95% Pass Rate',
            },
            {
              title: 'Personalized Study Guides',
              description: 'Custom roadmaps with video lessons, notes, and adaptive challenges.',
              image: 'https://images.unsplash.com/photo-1524178232363-9330c6db27d2?q=80&w=2070&auto=format&fit=crop',
              cta: 'Build Guide',
              badge: 'Tailored for You',
            },
          ].map((item, i) => (
            <div key={i} className="group relative flex flex-col overflow-hidden rounded-3xl bg-slate-800 bg-opacity-60 backdrop-blur-xl border border-blue-800 border-opacity-40 shadow-2xl hover:shadow-blue-900 hover:shadow-opacity-50 transition-all duration-700" style={{ animation: 'slide-up 0.8s ease-out forwards', animationDelay: `${i * 250}ms` }}>
              <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-green-500 to-teal-500 text-white text-sm font-bold rounded-full opacity-0 group-hover:opacity-100 transition-opacity">{item.badge}</div>
              <img src={item.image} alt={item.title} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="p-10 flex-1 flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{item.title}</h3>
                <p className="text-gray-300 mb-8 leading-relaxed text-lg">{item.description}</p>
                <button onClick={() => scrollToSection('trial')} className="self-center bg-gradient-to-r from-blue-700 to-indigo-800 text-white px-8 py-4 rounded-full font-bold hover:from-blue-600 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-xl border border-blue-500 border-opacity-30">
                  {item.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Insights Section */}
      <section id="insights" className="bg-slate-950 py-24 px-6 border-y border-blue-900 border-opacity-10">
        <h2 className="text-6xl font-black text-center mb-20 text-blue-200 drop-shadow-2xl">Insights That Drive Learning</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-7xl mx-auto">
          {[
            {
              title: 'Real-Time Analytics',
              description: 'Visualize your study patterns, retention curves, and weak areas with AI recommendations.',
              image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
              cta: 'View Insights',
            },
            {
              title: 'Predictive Exam Prep',
              description: 'Forecast scores and get customized plans to hit your target grades.',
              image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2070&auto=format&fit=crop',
              cta: 'Predict My Score',
            },
          ].map((item, i) => (
            <div key={i} className="group relative flex flex-col overflow-hidden rounded-3xl bg-slate-800 bg-opacity-60 backdrop-blur-xl border border-blue-800 border-opacity-40 shadow-2xl hover:shadow-blue-900 hover:shadow-opacity-50 transition-all duration-700" style={{ animation: 'slide-up 0.8s ease-out forwards', animationDelay: `${i * 250}ms` }}>
              <img src={item.image} alt={item.title} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="p-10 flex-1 flex flex-col justify-center">
                <h3 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">{item.title}</h3>
                <p className="text-gray-300 mb-8 leading-relaxed text-lg">{item.description}</p>
                <button onClick={() => scrollToSection('trial')} className="self-center bg-gradient-to-r from-green-700 to-teal-800 text-white px-8 py-4 rounded-full font-bold hover:from-green-600 hover:to-teal-700 hover:scale-105 transition-all duration-300 shadow-xl border border-green-500 border-opacity-30">
                  {item.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 py-24 px-6">
        <h2 className="text-6xl font-black text-center mb-20 text-white drop-shadow-2xl">Voices from the Classroom</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { 
              quote: "Intellilearn turned my C's into A's— the AI tutor feels like a personal coach!", 
              name: "Aisha Rahman", 
              role: "Grade 12 | CBSE Topper", 
              avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=300&auto=format&fit=crop',
              rating: 5 
            },
            { 
              quote: "Mock tests predicted my JEE score accurately—passed with flying colors!", 
              name: "Raj Kumar", 
              role: "JEE Advanced Qualifier", 
              avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=300&auto=format&fit=crop',
              rating: 5 
            },
            { 
              quote: "As a parent, the progress reports give me peace of mind—excellent for monitoring.", 
              name: "Priya Mehta", 
              role: "Guardian | Working Mom", 
              avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=300&auto=format&fit=crop',
              rating: 5 
            },
          ].map((testimonial, i) => (
            <div key={i} className="p-8 bg-slate-800 bg-opacity-60 rounded-3xl backdrop-blur-xl border border-blue-800 border-opacity-40 text-center hover:bg-slate-700 hover:bg-opacity-80 transition-all duration-500 transform hover:scale-105 shadow-2xl" style={{ animation: 'fade-in 1s ease-out forwards', animationDelay: `${i * 250}ms` }}>
              <img src={testimonial.avatar} alt={testimonial.name} className="w-20 h-20 rounded-full mx-auto mb-6 border-4 border-blue-500 border-opacity-30 shadow-lg" />
              <p className="text-gray-300 italic mb-6 leading-relaxed text-lg">"{testimonial.quote}"</p>
              <div className="flex justify-center mb-2">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <svg key={j} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                ))}
              </div>
              <div className="font-bold text-blue-300">{testimonial.name}</div>
              <div className="text-sm text-gray-500">{testimonial.role}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-slate-950 py-24 px-6 border-b border-blue-900 border-opacity-10">
        <h2 className="text-6xl font-black text-center mb-20 text-blue-200 drop-shadow-2xl">Our Mission: Fuel Student Excellence</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto items-center">
          <div className="space-y-8">
            <h3 className="text-4xl font-bold text-white mb-6">Revolutionizing Student Learning</h3>
            <p className="text-gray-300 leading-relaxed text-lg mb-6">At Intellilearn, we believe every student deserves a learning experience as unique as they are. Our AI platform adapts to your needs, turning challenges into triumphs with tools crafted for real academic success.</p>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center"><svg className="w-5 h-5 mr-3 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>200+ Subjects Covered</li>
              <li className="flex items-center"><svg className="w-5 h-5 mr-3 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>24/7 AI Support</li>
              <li className="flex items-center"><svg className="w-5 h-5 mr-3 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>Proven Exam Boost</li>
            </ul>
            <button className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white px-8 py-4 rounded-full font-bold hover:from-blue-600 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-xl border border-blue-500 border-opacity-30">
              Discover Our Journey
            </button>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
              alt="Students collaborating in a modern learning space"
              className="rounded-3xl shadow-2xl w-full h-auto hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-full opacity-90">Student-Centric</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gradient-to-b from-slate-900 to-black py-24 px-6">
        <h2 className="text-6xl font-black text-center mb-20 text-white drop-shadow-2xl">Student Support at Your Fingertips</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 max-w-7xl mx-auto">
          <div className="space-y-8">
            <h3 className="text-4xl font-bold text-blue-300">Have Questions? We're Here</h3>
            <p className="text-gray-300 leading-relaxed text-lg mb-8">Our dedicated support team is ready to help you navigate your learning path. From setup to advanced features, get answers fast.</p>
            <div className="space-y-6">
              <div className="flex items-center p-4 bg-slate-800 bg-opacity-50 rounded-2xl border border-blue-800 border-opacity-30 hover:bg-slate-700 hover:bg-opacity-60 transition-all">
                <svg className="w-8 h-8 mr-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                <div>
                  <p className="font-semibold text-white">Call Us</p>
                  <a href="tel:+919516991004" className="text-blue-300 hover:underline">+91 9516991004</a>
                </div>
              </div>
              <div className="flex items-center p-4 bg-slate-800 bg-opacity-50 rounded-2xl border border-blue-800 border-opacity-30 hover:bg-slate-700 hover:bg-opacity-60 transition-all">
                <svg className="w-8 h-8 mr-4 text-blue-400" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                <div>
                  <p className="font-semibold text-white">Email Us</p>
                  <a href="mailto:support@Intellilearn.com" className="text-blue-300 hover:underline">support@Intellilearn.com</a>
                </div>
              </div>
            </div>
          </div>
          <form className="space-y-6 p-8 bg-slate-800 bg-opacity-60 rounded-3xl backdrop-blur-xl border border-blue-800 border-opacity-40 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">Send a Message</h3>
            <input type="text" placeholder="Your Name" className="w-full px-6 py-4 bg-slate-900 bg-opacity-70 border border-blue-800 border-opacity-40 rounded-2xl text-white placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 transition-all" />
            <input type="email" placeholder="Your Email" className="w-full px-6 py-4 bg-slate-900 bg-opacity-70 border border-blue-800 border-opacity-40 rounded-2xl text-white placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 transition-all" />
            <textarea rows={4} placeholder="Tell us how we can help your learning journey" className="w-full px-6 py-4 bg-slate-900 bg-opacity-70 border border-blue-800 border-opacity-40 rounded-2xl text-white placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 resize-none transition-all"></textarea>
            <button type="submit" className="w-full bg-gradient-to-r from-blue-700 to-indigo-800 text-white py-4 rounded-2xl font-bold hover:from-blue-600 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-xl border border-blue-500 border-opacity-30">
              Submit Query
            </button>
          </form>
        </div>
      </section>

      {/* Trial Section */}
      <section id="trial" className="bg-gradient-to-r from-indigo-900 via-purple-900 to-blue-900 text-white py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cg fill=\"none\" fill-rule=\"evenodd\"%3E%3Cg fill=\"%23ffffff\" fill-opacity=\"0.05\"%3E%3Ccircle cx=\"30\" cy=\"30\" r=\"2\"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')" }}></div>
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-block px-6 py-3 bg-gradient-to-r from-green-500 to-teal-500 text-white font-bold rounded-full mb-8" style={{ animation: 'pulse-slow 4s ease-in-out infinite' }}>Limited Time: Free Trial Ends Soon</div>
          <h2 className="text-6xl font-black mb-6 drop-shadow-2xl">Ready to Ace Your Exams?</h2>
          <p className="text-2xl mb-10 opacity-90">Join now and get instant access to premium features—personalized plans, unlimited quizzes, and expert support.</p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
             <Link to="/trial">

      <button
        className="bg-white text-indigo-900 px-12 py-5 rounded-full font-bold text-xl 
                   hover:bg-gray-100 hover:scale-105 transition-all duration-300 
                   shadow-2xl border border-white border-opacity-20"
      >
        Start Free Trial
      </button>
  </Link>
          
            <Link to="/forgot-password" className="hover:text-blue-500">
                       Forgot Password?
                     </Link>



            <button onClick={() => scrollToSection('features')} className="border-2 border-white border-opacity-30 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-white hover:bg-opacity-10 hover:scale-105 transition-all duration-300">
              See All Features
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="bg-slate-950 py-16 px-6 border-t border-blue-900 border-opacity-10">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-4 text-blue-300">Level Up Your Study Game</h3>
          <p className="text-gray-400 mb-8 text-lg">Subscribe for weekly learning tips, exam strategies, and exclusive student resources.</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
            <input type="email" placeholder="Enter your student email" className="flex-1 px-6 py-4 bg-slate-800 bg-opacity-60 border border-blue-800 border-opacity-40 rounded-2xl text-white placeholder-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 transition-all" />
            <button type="submit" className="bg-gradient-to-r from-blue-700 to-indigo-800 text-white px-8 py-4 rounded-2xl font-bold hover:from-blue-600 hover:to-indigo-700 hover:scale-105 transition-all duration-300 shadow-lg">
              Get Tips
            </button>
          </form>
          <p className="text-sm text-gray-500 mt-4">No spam—only valuable insights for your success.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 bg-opacity-90 backdrop-blur-xl py-16 px-6 border-t border-blue-900 border-opacity-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Intellilearn</h3>
            <p className="text-gray-400 leading-relaxed">Your AI companion for smarter studying and exam excellence.</p>
            <div className="flex space-x-6">
              {['facebook', 'twitter', 'linkedin', 'instagram', 'youtube'].map((social) => (
                <a key={social} href="#" className="text-gray-500 hover:text-blue-400 transition-all duration-300 transform hover:scale-110">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-blue-300 mb-6">Student Resources</h4>
            <ul className="space-y-3 text-gray-400">
              {['Study Guides', 'Exam Tips', 'Subject Overviews', 'Success Stories'].map((link) => (
                <li key={link}><button onClick={() => scrollToSection('features')} className="hover:text-blue-400 transition-colors">{link}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-blue-300 mb-6">Quick Links</h4>
            <ul className="space-y-3 text-gray-400">
              {[
                { name: 'Home', id: 'home' },
                { name: 'Features', id: 'features' },
                { name: 'Subjects', id: 'subjects' },
                { name: 'Trial', id: 'trial' }
              ].map((link) => (
                <li key={link.name}><button onClick={() => scrollToSection(link.id)} className="hover:text-blue-400 transition-colors">{link.name}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-blue-300 mb-6">Legal</h4>
            <ul className="space-y-3 text-gray-400">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((legal) => (
                <li key={legal}><a href="#" className="hover:text-blue-400 transition-colors">{legal}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-blue-900 border-opacity-20 mt-12 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2025 Intellilearn. Empowering Student Excellence Worldwide.</p>
        </div>
      </footer>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(180deg); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.6; }
          50% { opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default HomePage;