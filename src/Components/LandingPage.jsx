import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="font-sans text-gray-800">
      {/* Top Navbar */}
      <nav className="bg-gradient-to-r from-blue-900 to-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center space-x-6">
          <span className="flex items-center text-sm">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h12v2H6zM6 8h12v2H6zM6 12h12v2H6zM6 16h12v2H6z"/></svg>
            +91 9516991004
          </span>
          <span className="flex items-center text-sm">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
            support@Intellilearn.com
          </span>
        </div>
        <div className="flex items-center text-sm">
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
          Intellilearn.app
        </div>
      </nav>

      {/* Main Navbar */}
      <nav className="bg-white shadow-lg px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="text-2xl font-extrabold text-blue-900 flex items-center">
          <svg className="w-8 h-8 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>
          Intellilearn
        </div>
        <ul className="flex space-x-6 text-gray-700 font-semibold">
          {[
            { name: 'Home', id: 'home' },
            { name: 'Features', id: 'features' },
            { name: 'Subjects', id: 'subjects'},
            { name: 'Solutions', id: 'solutions' },
            { name: 'Insights', id: 'insights' },
            { name: 'About', id: 'about' },
            { name: 'Contact', id: 'contact' },
          ].map((item) => (
            <li key={item.id} className="flex items-center">
              <ScrollLink
                to={item.id}
                smooth={true}
                duration={500}
                className="cursor-pointer hover:text-blue-900 hover:underline hover:underline-offset-4 transition-all duration-300"
              >
                <span className="mr-1">{item.icon}</span> {item.name}
              </ScrollLink>
            </li>
          ))}
        </ul>
        <div className="flex space-x-4">
          <Link to="login" smooth={true} duration={500}>
            <button className="bg-yellow-400 text-white px-5 py-2 rounded-full hover:bg-yellow-500 hover:scale-105 transition-all duration-300 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              Student
            </button>
          </Link>
          <Link to="guardian" smooth={true} duration={500}>
            <button className="bg-yellow-500 text-white px-5 py-2 rounded-full hover:bg-yellow-600 hover:scale-105 transition-all duration-300 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M16 12c1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 3-1.34 3-3S9.66 6 8 6 5 7.34 5 9s1.34 3 3 3zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm8 0c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              Guardian
            </button>
          </Link>
          <Link to="trial" smooth={true} duration={500}>
            <button className="bg-green-400 text-white px-5 py-2 rounded-full hover:bg-green-500 hover:scale-105 transition-all duration-300 flex items-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              Trial
            </button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative bg-cover bg-center h-[600px] flex items-center justify-center"
        style={{
          backgroundImage: "url('https://ichef.bbci.co.uk/ace/standard/1920/cpsprodpb/da05/live/12c27b70-33d9-11ef-adcc-774fd4a5094b.jpg')", // Classroom scene
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center text-center px-6 md:px-12 max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white max-w-3xl mb-6 animate-fade-in">
            Your Ultimate Study Companion – Smarter. Faster. Focused.
          </h1>
          <p className="text-lg md:text-xl text-white max-w-xl mb-8 animate-slide-up">
            Unlock your potential with AI-powered tools, personalized learning, and expert resources.
          </p>
          <ScrollLink to="features" smooth={true} duration={500}>
            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300">
              Discover Now
            </button>
          </ScrollLink>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-gradient-to-b from-blue-900 to-blue-700 text-white py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12">Our Powerful Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {[
            {
              title: 'AI-Powered Learning',
              icon: '🤖',
              description: 'Get personalized study plans with advanced AI insights.',
              image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvIlqd8r6sXVr4zKzQIPbKE-UQDzBe5prurA&s', // AI/tech image
            },
            {
              title: 'Interactive Quizzes',
              icon: '🎯',
              description: 'Test your knowledge with engaging, real-time quizzes.',
              image: 'https://i.redd.it/explore-my-creation-an-interactive-quiz-crafted-with-v0-3j61st4syc9b1.png?width=1920&format=png&auto=webp&s=5ffa82aeff4dfbe858062e9dd3876bd723680cc5', // Students taking quiz
            },
            {
              title: 'Progress Tracker',
              icon: '📈',
              description: 'Monitor your growth with detailed performance analytics.',
              image: 'https://thumbs.dreamstime.com/b/hand-presenting-digital-graph-representing-financial-growth-progress-ai-generated-image-388030603.jpg', // Analytics chart
            },
          ].map((item, i) => (
            <div
              key={i}
              className="relative p-6 bg-white bg-opacity-20 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${i * 200}ms`, height: '100%' }}
            >
              <img src={item.image} alt={item.title} className="w-full h-40 object-cover rounded-t-xl mb-4" />
              <div className="text-3xl mb-4 text-center">{item.icon}</div>
              <h3 className="font-semibold text-xl mb-2 text-center text-white">{item.title}</h3>
              <p className="text-sm text-center text-gray-200">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Subjects Section */}
      <section id="subjects" className="bg-gray-100 py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">Explore Subjects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {[
            { title: 'Mathematics', description: 'Master math with tailored resources.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROpXG4DgYmReZyWldVJaV4tf4LOj-8svDYTA&s' }, // Math equations
            { title: 'Science', description: 'Dive into science with interactive experiments.', image: 'https://img.chemie.de/Portal/News/6576f56f211f6_QiR0Jsyba.png?tr=w-1365,h-1024,cm-extract,x-215,y-0:n-xzoom' }, // Science lab
            { title: 'History', description: 'Explore history with engaging timelines.', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSLDNofGqjbs8CUn7qEbswZZCbylakqni2mfg&s' }, // Historical artifacts
            { title: 'Literature', description: 'Enhance reading with literary analysis.', image: 'https://thumbs.dreamstime.com/b/humanoid-robot-sits-desk-library-writing-notebook-robotic-hand-humanoid-robot-sits-desk-327904820.jpg' }, // Books
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 bg-white rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${i * 200}ms`, height: '100%' }}
            >
              <img src={item.image} alt={item.title} className="w-full h-32 object-cover rounded-t-xl mb-4" />
              <h3 className="font-semibold text-lg mb-2 text-center">{item.title}</h3>
              <p className="text-sm text-gray-600 text-center">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="bg-white py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">Comprehensive Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          <div className="p-6 bg-blue-50 rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPFNlzGI4QIxs9U9x8Hd_rq8QQCjaqzR5u6A&s" alt="Solutions" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Dashboard */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Access detailed, step-by-step solutions to complex problems, designed to enhance your understanding and boost your performance.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              View Solutions
            </button>
          </div>
          <div className="p-6 bg-blue-50 rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://media.licdn.com/dms/image/v2/D4E12AQFvz7PCwE4Abw/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1706882087458?e=2147483647&v=beta&t=VcW8H4vQE2QDtm10rsqUg1nvExZSxXfjK3TmaWMiRtc" alt="Guide" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Guide book */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Interactive guides with video tutorials and expert tips to solve any challenge.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              Explore Guides
            </button>
          </div>
        </div>
      </section>

      {/* Insights Section */}
      <section id="insights" className="bg-gray-100 py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">Actionable Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          <div className="p-6 bg-white rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlJJ8L0AWuMZbwsoYdIJQf_6tAv_qlVPqTQA&s" alt="Analytics" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Analytics */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Gain valuable insights into your progress with personalized analytics and performance tracking.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              View Analytics
            </button>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://thumbs.dreamstime.com/b/diagram-volumetric-style-business-growth-where-increasing-levels-indicate-progress-generative-ai-301865489.jpg" alt="Tracker" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Progress tracking */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Track your strengths and weaknesses with real-time updates and recommendations.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              Track Progress
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-white py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">About Intellilearn</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          <div className="p-6 bg-gray-50 rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" alt="About" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Team */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Intellilearn is your partner in education, providing innovative tools to make learning efficient, effective, and engaging.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              Learn More
            </button>
          </div>
          <div className="p-6 bg-gray-50 rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop" alt="Mission" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Mission vision */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Our mission is to empower students worldwide with cutting-edge technology and resources.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-gray-100 py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">Get in Touch</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
          <div className="p-6 bg-white rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" alt="Contact" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Contact support */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Reach out to us at <a href="mailto:support@Intellilearn.com" className="text-blue-900 hover:underline">support@Intellilearn.com</a> or call <a href="tel:+919516991004" className="text-blue-900 hover:underline">+91 9516991004</a>.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              Contact Us
            </button>
          </div>
          <div className="p-6 bg-white rounded-xl shadow-lg flex flex-col items-center justify-center text-center h-full">
            <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" alt="Support" className="w-full h-64 object-cover rounded-xl mb-4" /> {/* Support team */}
            <p className="text-lg text-gray-700 mb-4 flex-1">
              Get 24/7 support with our dedicated team and resources.
            </p>
            <button className="bg-blue-900 text-white px-6 py-2 rounded-full hover:bg-blue-800 hover:scale-105 transition-all duration-300">
              Get Support
            </button>
          </div>
        </div>
      </section>

    

      {/* Login as Guardian Section */}
     

      {/* Trial Section */}
      <section id="trial" className="bg-gradient-to-r from-green-500 to-green-700 text-white py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center mb-12">Start Your Free Trial</h2>
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center justify-center h-full">
          <p className="text-lg mb-8">
            Begin your free trial today and explore the full range of Intellilearn's features.
          </p>
          <Link to="/trial">
  <button className="bg-white text-green-700 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 hover:scale-105 transition-all duration-300">
    Start Trial Now
  </button>
</Link>

        </div>
      </section>

      {/* Welcome Section */}
      <section id="welcome" className="bg-white py-16 px-6">
        <h2 className="text-4xl font-extrabold text-center text-blue-900 mb-12">Welcome to Intellilearn</h2>
        <div className="flex flex-col md:flex-row items-center gap-6 max-w-7xl mx-auto">
          <div className="md:w-1/2 p-6 text-center">
            <p className="text-lg text-gray-700 mb-6">
              Intellilearn is designed to boost your exam prep with smart tools, personalized progress tracking, and a massive collection of solved questions.
            </p>
            <p className="text-gray-600 text-sm">
              Whether you're preparing for school, university, or competitive exams, we’ve got everything you need – in one place.
            </p>
          </div>
          <div className="md:w-1/2 p-6">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOU2pOsI_7P02hWc2Z38lSYMAqbUJ_g0J1DA&s" // Diverse students
              alt="Students studying"
              className="rounded-xl shadow-xl hover:scale-105 transition-all duration-300 w-full h-64 object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;