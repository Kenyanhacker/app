"use client";

import { useState, useEffect } from "react";
import {
  ChevronDown,
  Smartphone,
  Globe,
  Wifi,
  Laptop,
  Code,
  Star,
  ArrowRight,
  CheckCircle,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";

export default function HomePage() {
  const [isVisible, setIsVisible] = useState({});
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 },
    );

    const elements = document.querySelectorAll("[id]");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const services = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Application Design",
      description:
        "Custom mobile apps that deliver exceptional user experiences across iOS and Android platforms.",
      features: [
        "Native & Cross-platform",
        "UI/UX Design",
        "App Store Optimization",
      ],
      color: "from-blue-500 to-purple-600",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Website Design",
      description:
        "Professional websites that combine stunning visuals with powerful functionality.",
      features: [
        "Responsive Design",
        "E-commerce Solutions",
        "SEO Optimization",
      ],
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: <Wifi className="w-8 h-8" />,
      title: "Internet Provision Services",
      description:
        "Reliable, high-speed internet solutions for businesses and residential clients.",
      features: ["Fiber Optic", "24/7 Support", "Custom Packages"],
      color: "from-green-500 to-blue-600",
    },
    {
      icon: <Laptop className="w-8 h-8" />,
      title: "IT Equipment Check-ups",
      description:
        "Comprehensive diagnostics and maintenance for all your technology needs.",
      features: [
        "Hardware Diagnostics",
        "Performance Optimization",
        "Preventive Maintenance",
      ],
      color: "from-orange-500 to-red-600",
    },
    {
      icon: <Code className="w-8 h-8" />,
      title: "Programming & Maintenance",
      description:
        "Expert development and ongoing support for your digital infrastructure.",
      features: ["Custom Development", "System Updates", "Technical Support"],
      color: "from-indigo-500 to-purple-600",
    },
  ];

  const testimonials = [
    {
      name: "Junior Masoud",
      company: "TechStart Inc.",
      text: "Ceejay transformed our digital presence completely. Their attention to detail and professional approach exceeded our expectations.",
      rating: 5,
    },
    {
      name: "Paul Thuo",
      company: "Global Solutions",
      text: "Outstanding service quality and technical expertise. The team delivered exactly what we needed, on time and within budget.",
      rating: 5,
    },
    {
      name: "Vincent Odhiambo",
      company: "Creative Agency",
      text: "Professional, reliable, and innovative. Ceejay has been our go-to partner for all technology solutions.",
      rating: 5,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-black text-white font-inter overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-pulse-slow"
          style={{
            left: mousePosition.x * 0.02 + "%",
            top: mousePosition.y * 0.02 + "%",
            transform: "translate(-50%, -50%)",
          }}
        />
        <div
          className="absolute w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse-slow-delayed"
          style={{
            right: 100 - mousePosition.x * 0.02 + "%",
            bottom: 100 - mousePosition.y * 0.02 + "%",
            transform: "translate(50%, 50%)",
          }}
        />
      </div>

      {/* Enhanced Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-white/10 transition-all duration-500 hover:bg-black/95">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:scale-110 transition-transform duration-300 cursor-pointer">
              CEEJAY
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="/" className="relative group">
                <span className="hover:text-blue-400 transition-colors duration-300">
                  Home
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-300"></div>
              </a>
              <a href="/about" className="relative group">
                <span className="hover:text-blue-400 transition-colors duration-300">
                  About
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-300"></div>
              </a>
              <a href="/pricing" className="relative group">
                <span className="hover:text-blue-400 transition-colors duration-300">
                  Pricing
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-300"></div>
              </a>
              <a href="/contact" className="relative group">
                <span className="hover:text-blue-400 transition-colors duration-300">
                  Contact
                </span>
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-600 group-hover:w-full transition-all duration-300"></div>
              </a>
            </div>
            <a
              href="/contact"
              className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50 group"
            >
              <span className="relative z-10">Get Started</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            </a>
          </div>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl animate-float"></div>
        <div className="absolute top-40 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-float-delayed"></div>
        <div className="absolute bottom-40 left-20 w-16 h-16 bg-pink-500/20 rounded-full blur-xl animate-float-slow"></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div
            className={`transform transition-all duration-1000 ${isVisible.hero ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            id="hero"
          >
            <div className="relative mb-8">
              <Sparkles className="absolute -top-6 -left-6 w-8 h-8 text-yellow-400 animate-pulse" />
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight hover:scale-105 transition-transform duration-500">
                <span className="bg-gradient-to-r from-white via-blue-200 to-purple-200 bg-clip-text text-transparent hover:from-blue-300 hover:via-purple-300 hover:to-pink-300 transition-all duration-500">
                  Premium Technology
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
                  Solutions
                </span>
              </h1>
              <Sparkles className="absolute -bottom-6 -right-6 w-6 h-6 text-blue-400 animate-pulse-delayed" />
            </div>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto hover:text-gray-200 transition-colors duration-300">
              Elevating businesses through innovative design, reliable
              infrastructure, and expert technical services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="group relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50"
              >
                <span className="relative z-10 flex items-center justify-center">
                  Start Your Project
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </a>
              <a
                href="/pricing"
                className="group border-2 border-white/20 px-8 py-4 rounded-full text-lg font-semibold hover:border-blue-400 hover:text-blue-400 hover:bg-blue-400/10 transition-all duration-300 transform hover:scale-105 hover:shadow-xl"
              >
                <span className="flex items-center justify-center">
                  View Pricing
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hover:animate-pulse cursor-pointer">
          <ChevronDown className="w-8 h-8 text-white/60 hover:text-white transition-colors duration-300" />
        </div>
      </section>

      {/* Enhanced About Section */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-transparent to-purple-500/5"></div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div
            className={`text-center mb-16 transform transition-all duration-1000 delay-200 ${isVisible.about ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            id="about"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
              About Ceejay
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto hover:text-gray-200 transition-colors duration-300">
              We are a premier technology company dedicated to delivering
              exceptional digital solutions. With years of expertise and a
              commitment to excellence, we transform ideas into powerful,
              scalable technology that drives business success.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: "500+",
                label: "Projects Completed",
                icon: <Trophy className="w-8 h-8" />,
                color: "from-yellow-400 to-orange-500",
              },
              {
                number: "98%",
                label: "Client Satisfaction",
                icon: <Star className="w-8 h-8" />,
                color: "from-green-400 to-blue-500",
              },
              {
                number: "24/7",
                label: "Support Available",
                icon: <Users className="w-8 h-8" />,
                color: "from-purple-400 to-pink-500",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className={`group relative text-center p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 transform transition-all duration-1000 hover:scale-110 hover:-translate-y-4 cursor-pointer ${isVisible.about ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div
                  className={`text-transparent bg-gradient-to-r ${stat.color} bg-clip-text mb-4 flex justify-center group-hover:scale-125 transition-transform duration-500`}
                >
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-white mb-2 group-hover:text-5xl transition-all duration-500">
                  {stat.number}
                </div>
                <div className="text-gray-300 group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </div>

                {/* Hover Effect Particles */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300"></div>
                <div
                  className="absolute bottom-2 left-2 w-1 h-1 bg-purple-400 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-opacity duration-300"
                  style={{ animationDelay: "0.5s" }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Services Section */}
      <section className="py-20 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-900/5 via-transparent to-purple-900/5"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 relative">
          <div
            className={`text-center mb-16 transform transition-all duration-1000 ${isVisible.services ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            id="services"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:from-purple-400 hover:to-pink-600 transition-all duration-500">
              Our Services
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto hover:text-gray-200 transition-colors duration-300">
              Comprehensive technology solutions tailored to meet your unique
              business requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 hover:border-blue-400/50 transition-all duration-700 transform hover:scale-105 hover:-translate-y-4 hover:rotate-1 cursor-pointer ${isVisible.services ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Animated Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-700`}
                ></div>

                {/* Floating Icon */}
                <div className="relative">
                  <div className="text-blue-400 mb-6 group-hover:text-purple-400 transition-colors duration-500 group-hover:scale-125 group-hover:rotate-12 transform">
                    {service.icon}
                  </div>
                  {/* Icon Glow Effect */}
                  <div
                    className={`absolute top-0 left-0 w-8 h-8 bg-gradient-to-r ${service.color} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`}
                  ></div>
                </div>

                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors duration-300 group-hover:scale-105 transform">
                  {service.title}
                </h3>
                <p className="text-gray-300 mb-6 group-hover:text-white transition-colors duration-300">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li
                      key={featureIndex}
                      className="flex items-center text-gray-400 group-hover:text-gray-200 transition-colors duration-300 group-hover:translate-x-2 transform"
                      style={{ transitionDelay: `${featureIndex * 100}ms` }}
                    >
                      <CheckCircle className="w-4 h-4 text-green-400 mr-2 flex-shrink-0 group-hover:scale-125 transition-transform duration-300" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <a
                    href="/pricing"
                    className="inline-flex items-center text-blue-400 hover:text-purple-400 transition-colors duration-300 group-hover:translate-x-4 transform font-semibold"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform duration-300" />
                  </a>
                </div>

                {/* Corner Decorations */}
                <div className="absolute top-3 right-3 w-2 h-2 bg-blue-400/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500"></div>
                <div
                  className="absolute bottom-3 left-3 w-1 h-1 bg-purple-400/50 rounded-full opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-500"
                  style={{ animationDelay: "0.3s" }}
                ></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div
            className={`text-center mb-16 transform transition-all duration-1000 ${isVisible.testimonials ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            id="testimonials"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              What Our Clients Say
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`p-12 text-center transition-all duration-500 ${index === currentTestimonial ? "opacity-100 transform translate-x-0" : "opacity-0 transform translate-x-full absolute inset-0"}`}
                >
                  <div className="flex justify-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-6 h-6 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-xl md:text-2xl text-gray-200 mb-8 italic">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <div className="font-bold text-white text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-blue-400">{testimonial.company}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentTestimonial ? "bg-blue-400 scale-125" : "bg-white/30 hover:bg-white/50"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="max-w-4xl mx-auto text-center px-6">
          <div
            className={`transform transition-all duration-1000 ${isVisible.cta ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            id="cta"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our premium technology solutions can elevate
              your business to new heights.
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
            >
              Get Your Free Consultation
            </a>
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
                <li>
                  <a
                    href="/pricing"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Mobile Apps
                  </a>
                </li>
                <li>
                  <a
                    href="/pricing"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Web Design
                  </a>
                </li>
                <li>
                  <a
                    href="/pricing"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Internet Services
                  </a>
                </li>
                <li>
                  <a
                    href="/pricing"
                    className="hover:text-blue-400 transition-colors"
                  >
                    IT Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="/" className="hover:text-blue-400 transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="/pricing"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Pricing
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="hover:text-blue-400 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>jothammasoud@gmail.com</li>
                <li>+254 (758) 934-463</li>
                <li>Mfangano Street, Rainbow Hotel</li>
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
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        
        @keyframes pulse-slow-delayed {
          0%, 100% { opacity: 0.2; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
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
      `}</style>
    </div>
  );
}
