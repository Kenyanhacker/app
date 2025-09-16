'use client';

import { useState, useEffect } from 'react';
import { 
  Users, 
  Target, 
  Award, 
  Lightbulb, 
  Heart, 
  Shield, 
  Zap, 
  Globe,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Trophy,
  Clock,
  Star,
  TrendingUp,
  Rocket,
  Eye,
  Handshake
} from 'lucide-react';

export default function AboutPage() {
  const [isVisible, setIsVisible] = useState({});
  const [currentMember, setCurrentMember] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[id]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const teamMembers = [
    {
      name: "Alex Rodriguez",
      position: "Chief Technology Officer",
      bio: "10+ years in enterprise software architecture and cloud solutions.",
      skills: ["Cloud Architecture", "DevOps", "AI/ML"],
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Sarah Chen",
      position: "Lead UI/UX Designer",
      bio: "Award-winning designer with expertise in user-centered design principles.",
      skills: ["UI/UX Design", "Product Strategy", "User Research"],
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Marcus Johnson",
      position: "Senior Full-Stack Developer",
      bio: "Full-stack developer passionate about creating scalable web applications.",
      skills: ["React", "Node.js", "Database Design"],
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face"
    },
    {
      name: "Emily Park",
      position: "Mobile Development Lead",
      bio: "Specialized in cross-platform mobile development and app optimization.",
      skills: ["React Native", "iOS/Android", "Performance"],
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face"
    }
  ];

  const values = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Customer First",
      description: "Every decision we make starts with our clients' success in mind.",
      color: "from-red-500 to-pink-600"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Innovation",
      description: "We embrace cutting-edge technologies to deliver forward-thinking solutions.",
      color: "from-yellow-500 to-orange-600"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Reliability",
      description: "Dependable service and robust solutions you can count on.",
      color: "from-blue-500 to-indigo-600"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Excellence",
      description: "We set the highest standards for quality in everything we deliver.",
      color: "from-purple-500 to-violet-600"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Global Impact",
      description: "Creating solutions that make a difference worldwide.",
      color: "from-green-500 to-teal-600"
    },
    {
      icon: <Handshake className="w-8 h-8" />,
      title: "Partnership",
      description: "Building long-term relationships based on trust and mutual success.",
      color: "from-orange-500 to-red-600"
    }
  ];

  const milestones = [
    {
      year: "2019",
      title: "Company Founded",
      description: "Started with a vision to revolutionize technology solutions.",
      icon: <Rocket className="w-6 h-6" />
    },
    {
      year: "2020",
      title: "First 100 Clients",
      description: "Reached our first major milestone in customer growth.",
      icon: <Users className="w-6 h-6" />
    },
    {
      year: "2021",
      title: "Industry Recognition",
      description: "Won 'Tech Startup of the Year' award.",
      icon: <Award className="w-6 h-6" />
    },
    {
      year: "2022",
      title: "Global Expansion",
      description: "Opened offices in 5 countries worldwide.",
      icon: <Globe className="w-6 h-6" />
    },
    {
      year: "2023",
      title: "500+ Projects",
      description: "Successfully completed over 500 client projects.",
      icon: <Trophy className="w-6 h-6" />
    },
    {
      year: "2025",
      title: "Future Vision",
      description: "Continuing to innovate and lead the industry.",
      icon: <Eye className="w-6 h-6" />
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentMember((prev) => (prev + 1) % teamMembers.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [teamMembers.length]);

  return (
    <div className="min-h-screen bg-black text-white font-inter overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div 
          className="absolute w-96 h-96 bg-blue-600/5 rounded-full blur-3xl animate-pulse-slow"
          style={{ 
            left: mousePosition.x * 0.01 + '%', 
            top: mousePosition.y * 0.01 + '%',
            transform: 'translate(-50%, -50%)'
          }}
        />
        <div 
          className="absolute w-96 h-96 bg-purple-600/5 rounded-full blur-3xl animate-pulse-slow-delayed"
          style={{ 
            right: (100 - mousePosition.x * 0.01) + '%', 
            bottom: (100 - mousePosition.y * 0.01) + '%',
            transform: 'translate(50%, 50%)'
          }}
        />
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-white/10 transition-all duration-500 hover:bg-black/95">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:scale-110 transition-transform duration-300 cursor-pointer">
              CEEJAY
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="/" className="relative group">
                <span className="hover:text-blue-400 transition-colors duration-300">Home</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-300"></div>
              </a>
              <a href="/about" className="relative group">
                <span className="text-blue-400">About</span>
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-400 to-purple-600"></div>
              </a>
              <a href="/pricing" className="relative group">
                <span className="hover:text-blue-400 transition-colors duration-300">Pricing</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-300"></div>
              </a>
              <a href="/contact" className="relative group">
                <span className="hover:text-blue-400 transition-colors duration-300">Contact</span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-300"></div>
              </a>
            </div>
            <a href="/contact" className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50 group">
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-900/20 to-purple-900/20 relative overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/10 rounded-full blur-xl animate-float-delayed"></div>
        <div className="absolute bottom-20 left-1/4 w-16 h-16 bg-pink-500/10 rounded-full blur-xl animate-float-slow"></div>

        <div className="max-w-7xl mx-auto px-6 text-center relative">
          <div className={`transform transition-all duration-1000 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="hero">
            <div className="relative mb-8">
              <Sparkles className="absolute -top-6 -left-6 w-8 h-8 text-yellow-400 animate-pulse" />
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
                About Ceejay
              </h1>
              <Sparkles className="absolute -bottom-6 -right-6 w-6 h-6 text-blue-400 animate-pulse-delayed" />
            </div>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto hover:text-gray-200 transition-colors duration-300">
              Pioneering the future of technology through innovation, expertise, and unwavering commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Mission */}
            <div className={`transform transition-all duration-1000 ${isVisible.mission ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="mission">
              <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-700 transform hover:scale-105 hover:-translate-y-2 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="flex items-center mb-6">
                    <Target className="w-12 h-12 text-blue-400 group-hover:text-purple-400 transition-colors duration-300 group-hover:scale-125 group-hover:rotate-12 transform mr-4" />
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Our Mission</h2>
                  </div>
                  <p className="text-xl text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                    To empower businesses worldwide with cutting-edge technology solutions that drive growth, 
                    enhance efficiency, and create lasting value. We believe in transforming complex challenges 
                    into simple, elegant solutions that make a real difference.
                  </p>
                  {/* Decorative Elements */}
                  <div className="absolute top-4 right-4 w-2 h-2 bg-blue-400/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-500"></div>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className={`transform transition-all duration-1000 delay-300 ${isVisible.mission ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <div className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-purple-400/50 transition-all duration-700 transform hover:scale-105 hover:-translate-y-2 cursor-pointer">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="flex items-center mb-6">
                    <Eye className="w-12 h-12 text-purple-400 group-hover:text-pink-400 transition-colors duration-300 group-hover:scale-125 group-hover:rotate-12 transform mr-4" />
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Our Vision</h2>
                  </div>
                  <p className="text-xl text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                    To be the global leader in innovative technology solutions, setting new standards for 
                    excellence and creativity in the digital landscape. We envision a future where technology 
                    seamlessly enhances human potential and drives sustainable progress.
                  </p>
                  {/* Decorative Elements */}
                  <div className="absolute bottom-4 left-4 w-1 h-1 bg-purple-400/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-20 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/5 via-transparent to-purple-900/5"></div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible.values ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="values">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
              Our Values
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto hover:text-gray-200 transition-colors duration-300">
              The principles that guide everything we do and shape our company culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className={`group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-opacity-50 transition-all duration-700 transform hover:scale-105 hover:-translate-y-4 hover:rotate-1 cursor-pointer ${isVisible.values ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${value.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-700`}></div>
                
                {/* Icon with Glow */}
                <div className="relative mb-6">
                  <div className={`text-transparent bg-gradient-to-r ${value.color} bg-clip-text group-hover:scale-125 group-hover:rotate-12 transition-transform duration-500`}>
                    {value.icon}
                  </div>
                  <div className={`absolute top-0 left-0 w-8 h-8 bg-gradient-to-r ${value.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`}></div>
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors duration-300">
                  {value.title}
                </h3>
                <p className="text-gray-300 group-hover:text-white transition-colors duration-300">
                  {value.description}
                </p>

                {/* Hover Decorations */}
                <div className="absolute top-3 right-3 w-2 h-2 bg-blue-400/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500"></div>
                <div className="absolute bottom-3 left-3 w-1 h-1 bg-purple-400/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500" style={{ animationDelay: '0.3s' }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible.timeline ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="timeline">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
              Our Journey
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto hover:text-gray-200 transition-colors duration-300">
              Key milestones that have shaped our growth and success story.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-400 via-purple-500 to-pink-600"></div>
            
            {milestones.map((milestone, index) => (
              <div key={index} className={`relative flex items-center mb-12 ${index % 2 === 0 ? 'justify-start' : 'justify-end'} ${isVisible.timeline ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: `${index * 200}ms` }}>
                <div className={`group w-5/12 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className={`relative p-6 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 cursor-pointer ${index % 2 === 0 ? 'hover:translate-x-2' : 'hover:-translate-x-2'}`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative">
                      <div className={`flex items-center mb-4 ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
                        <div className="text-blue-400 group-hover:text-purple-400 transition-colors duration-300 group-hover:scale-125 transform mr-3">
                          {milestone.icon}
                        </div>
                        <span className="text-2xl font-bold text-blue-400 group-hover:text-purple-400 transition-colors duration-300">
                          {milestone.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors duration-300">
                        {milestone.title}
                      </h3>
                      <p className="text-gray-300 group-hover:text-white transition-colors duration-300">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Timeline Dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-blue-400 to-purple-600 rounded-full border-4 border-black hover:scale-150 transition-transform duration-300 cursor-pointer z-10"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/5 via-transparent to-blue-900/5"></div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible.team ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="team">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto hover:text-gray-200 transition-colors duration-300">
              The brilliant minds behind our innovative solutions and exceptional service.
            </p>
          </div>

          {/* Featured Team Member */}
          <div className="max-w-4xl mx-auto mb-16">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-700">
              {teamMembers.map((member, index) => (
                <div key={index} className={`p-8 md:p-12 transition-all duration-500 ${index === currentMember ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}>
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="relative group">
                      <div className="w-64 h-64 mx-auto rounded-full overflow-hidden border-4 border-blue-400/50 group-hover:border-purple-400/50 transition-all duration-500 transform group-hover:scale-105">
                        <img 
                          src={member.image} 
                          alt={member.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      {/* Glow Effect */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500"></div>
                    </div>
                    
                    <div className="text-center md:text-left">
                      <h3 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                        {member.name}
                      </h3>
                      <p className="text-xl text-blue-400 mb-4">{member.position}</p>
                      <p className="text-gray-300 mb-6 text-lg leading-relaxed">{member.bio}</p>
                      <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                        {member.skills.map((skill, skillIndex) => (
                          <span key={skillIndex} className="px-3 py-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-400/30 rounded-full text-blue-400 text-sm hover:scale-110 transition-transform duration-300 cursor-pointer">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Team Member Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {teamMembers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentMember(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentMember ? 'bg-blue-400 scale-125' : 'bg-white/30 hover:bg-white/50'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible.stats ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="stats">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
              Our Impact
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "500+", label: "Projects Completed", icon: <Trophy className="w-8 h-8" />, color: "from-yellow-400 to-orange-500" },
              { number: "98%", label: "Client Satisfaction", icon: <Star className="w-8 h-8" />, color: "from-green-400 to-blue-500" },
              { number: "5+", label: "Years Experience", icon: <Clock className="w-8 h-8" />, color: "from-purple-400 to-pink-500" },
              { number: "50+", label: "Team Members", icon: <Users className="w-8 h-8" />, color: "from-blue-400 to-indigo-500" }
            ].map((stat, index) => (
              <div key={index} className={`group text-center p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 transform transition-all duration-1000 hover:scale-110 hover:-translate-y-4 cursor-pointer ${isVisible.stats ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${index * 150}ms` }}>
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className={`text-transparent bg-gradient-to-r ${stat.color} bg-clip-text mb-4 flex justify-center group-hover:scale-125 transition-transform duration-500`}>
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2 group-hover:text-5xl transition-all duration-500">
                  {stat.number}
                </div>
                <div className="text-gray-300 group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </div>
                
                {/* Particles */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300"></div>
                <div className="absolute bottom-2 left-2 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300" style={{ animationDelay: '0.5s' }}></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="max-w-4xl mx-auto text-center px-6">
          <div className={`transform transition-all duration-1000 ${isVisible.cta ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="cta">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of satisfied clients who trust us to deliver exceptional technology solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="group relative overflow-hidden bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                <span className="relative z-10 flex items-center justify-center">
                  Start Your Project
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </a>
              <a href="/pricing" className="border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold text-white hover:border-white hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                View Our Services
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-white/10 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
                CEEJAY
              </div>
              <p className="text-gray-400">
                Premium technology solutions for modern businesses.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/pricing" className="hover:text-blue-400 transition-colors">Mobile Apps</a></li>
                <li><a href="/pricing" className="hover:text-blue-400 transition-colors">Web Design</a></li>
                <li><a href="/pricing" className="hover:text-blue-400 transition-colors">Internet Services</a></li>
                <li><a href="/pricing" className="hover:text-blue-400 transition-colors">IT Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="/" className="hover:text-blue-400 transition-colors">Home</a></li>
                <li><a href="/about" className="hover:text-blue-400 transition-colors">About</a></li>
                <li><a href="/pricing" className="hover:text-blue-400 transition-colors">Pricing</a></li>
                <li><a href="/contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>jothammasoud@gmail.com/</li>
                <li>+25 (475) 893-4463</li>
                <li>Mfangano street, Rainbow Hotel</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Ceejay. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        html {
          scroll-behavior: smooth;
        }
        
        .font-inter {
          font-family: 'Inter', sans-serif;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        
        @keyframes float-delayed {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-3deg); }
        }
        
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(2deg); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        
        @keyframes pulse-slow-delayed {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.03); }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float-delayed 8s ease-in-out infinite;
          animation-delay: 2s;
        }
        
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
          animation-delay: 4s;
        }
        
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
        
        .animate-pulse-slow-delayed {
          animation: pulse-slow-delayed 6s ease-in-out infinite;
          animation-delay: 2s;
        }
        
        .animate-pulse-delayed {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          animation-delay: 1s;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}