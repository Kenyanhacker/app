'use client';

import { useState, useEffect } from 'react';
import { Smartphone, Globe, Wifi, Laptop, Code, Check, Star, ArrowRight, Crown, Zap, Shield } from 'lucide-react';

export default function PricingPage() {
  const [isVisible, setIsVisible] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  const pricingData = [
    {
      category: 'mobile',
      icon: <Smartphone className="w-12 h-12" />,
      title: "Mobile Application Design",
      subtitle: "iOS & Android Development",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop&crop=center",
      description: "Custom mobile applications that deliver exceptional user experiences across all platforms.",
      packages: [
        {
          name: "Basic App",
          price: "KES 80,000 - 150,000",
          duration: "4-6 weeks",
          features: [
            "Single platform (iOS or Android)",
            "Up to 5 screens",
            "Basic UI/UX design",
            "Core functionality",
            "App store submission",
            "30 days support"
          ],
          popular: false
        },
        {
          name: "Professional App",
          price: "KES 150,000 - 400,000",
          duration: "6-10 weeks",
          features: [
            "Cross-platform (iOS & Android)",
            "Up to 15 screens",
            "Advanced UI/UX design",
            "Custom animations",
            "API integrations",
            "Push notifications",
            "Analytics integration",
            "90 days support"
          ],
          popular: true
        },
        {
          name: "Enterprise App",
          price: "KES 400,000 - 1,500,000",
          duration: "10-16 weeks",
          features: [
            "Cross-platform development",
            "Unlimited screens",
            "Premium UI/UX design",
            "Advanced animations",
            "Multiple API integrations",
            "Real-time features",
            "Admin dashboard",
            "Security features",
            "6 months support"
          ],
          popular: false
        }
      ]
    },
    {
      category: 'web',
      icon: <Globe className="w-12 h-12" />,
      title: "Website Design",
      subtitle: "Professional Web Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=center",
      description: "Modern, responsive websites that convert visitors into customers.",
      packages: [
        {
          name: "Business Website",
          price: "KES 25,000 - 60,000",
          duration: "2-3 weeks",
          features: [
            "Up to 5 pages",
            "Responsive design",
            "Contact forms",
            "SEO optimization",
            "Social media integration",
            "30 days support"
          ],
          popular: false
        },
        {
          name: "E-commerce Website",
          price: "KES 100,000 - 250,000",
          duration: "4-6 weeks",
          features: [
            "Up to 20 pages",
            "Online store setup",
            "Payment gateway integration",
            "Inventory management",
            "Customer accounts",
            "Analytics dashboard",
            "90 days support"
          ],
          popular: true
        },
        {
          name: "Custom Web Platform",
          price: "KES 300,000 - 1,000,000",
          duration: "8-12 weeks",
          features: [
            "Unlimited pages",
            "Custom functionality",
            "User management system",
            "Advanced integrations",
            "Performance optimization",
            "Security features",
            "6 months support"
          ],
          popular: false
        }
      ]
    },
    {
      category: 'internet',
      icon: <Wifi className="w-12 h-12" />,
      title: "Internet Provision Services",
      subtitle: "High-Speed Connectivity Solutions",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&crop=center",
      description: "Reliable, high-speed internet solutions for businesses and homes.",
      packages: [
        {
          name: "Home Internet",
          price: "KES 2,000 - 5,000",
          duration: "Monthly",
          features: [
            "Up to 100 Mbps",
            "Unlimited data",
            "Wi-Fi router included",
            "24/7 customer support",
            "Easy installation",
            "No contract required"
          ],
          popular: false
        },
        {
          name: "Business Internet",
          price: "KES 5,000 - 10,000",
          duration: "Monthly",
          features: [
            "Up to 500 Mbps",
            "Unlimited data",
            "Static IP address",
            "Priority support",
            "Professional installation",
            "Service level agreement",
            "Network monitoring"
          ],
          popular: true
        },
        {
          name: "Enterprise Internet",
          price: "KES 10,000 - 30,000",
          duration: "Monthly",
          features: [
            "Up to 1 Gbps",
            "Dedicated connection",
            "Multiple static IPs",
            "24/7 technical support",
            "Redundant connections",
            "Custom solutions",
            "On-site support"
          ],
          popular: false
        }
      ]
    },
    {
      category: 'it-support',
      icon: <Laptop className="w-12 h-12" />,
      title: "IT Equipment Check-ups",
      subtitle: "Comprehensive IT Maintenance",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop&crop=center",
      description: "Professional diagnostics and maintenance for all your technology needs.",
      packages: [
        {
          name: "Basic Check-up",
          price: "KES 99",
          duration: "Per device",
          features: [
            "Hardware diagnostics",
            "Software optimization",
            "Virus/malware removal",
            "Performance tuning",
            "Basic data backup",
            "Service report"
          ],
          popular: false
        },
        {
          name: "Comprehensive Service",
          price: "KES 199",
          duration: "Per device",
          features: [
            "Complete hardware analysis",
            "Software updates",
            "Security audit",
            "Performance optimization",
            "Data backup & recovery",
            "Hardware cleaning",
            "30-day warranty"
          ],
          popular: true
        },
        {
          name: "Enterprise Package",
          price: "KES 499",
          duration: "Up to 10 devices",
          features: [
            "Fleet-wide diagnostics",
            "Preventive maintenance",
            "Security assessment",
            "Network optimization",
            "Complete data solutions",
            "Priority support",
            "Quarterly check-ups"
          ],
          popular: false
        }
      ]
    },
    {
      category: 'programming',
      icon: <Code className="w-12 h-12" />,
      title: "Programming & Maintenance",
      subtitle: "Custom Development Solutions",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop&crop=center",
      description: "Expert development and ongoing support for your digital infrastructure.",
      packages: [
        {
          name: "Basic Development",
          price: "KES 750/hour",
          duration: "Hourly rate",
          features: [
            "Custom programming",
            "Bug fixes",
            "Code optimization",
            "Documentation",
            "Basic testing",
            "Email support"
          ],
          popular: false
        },
        {
          name: "Project-Based",
          price: "KES 20,500",
          duration: "Per project",
          features: [
            "Complete project delivery",
            "Custom development",
            "Testing & QA",
            "Documentation",
            "Training sessions",
            "90 days support",
            "Source code included"
          ],
          popular: true
        },
        {
          name: "Maintenance Contract",
          price: "KES 8,000/month-Unfixed",
          duration: "Monthly retainer",
          features: [
            "Ongoing maintenance",
            "Priority support",
            "Regular updates",
            "Performance monitoring",
            "Security patches",
            "24/7 emergency support",
            "Monthly reports"
          ],
          popular: false
        }
      ]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'web', name: 'Web Design' },
    { id: 'internet', name: 'Internet Services' },
    { id: 'it-support', name: 'IT Support' },
    { id: 'programming', name: 'Programming' }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? pricingData 
    : pricingData.filter(service => service.category === selectedCategory);

  return (
    <div className="min-h-screen bg-black text-white font-inter">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-black/90 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              CEEJAY
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="/" className="hover:text-blue-400 transition-colors duration-300">Home</a>
              <a href="/pricing" className="text-blue-400">Pricing</a>
              <a href="/contact" className="hover:text-blue-400 transition-colors duration-300">Contact</a>
            </div>
            <a href="/contact" className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-blue-900/20 to-purple-900/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className={`transform transition-all duration-1000 ${isVisible.hero ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="hero">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Transparent Pricing
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Choose the perfect solution for your business needs. No hidden fees, no surprises.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-20">
            {filteredServices.map((service, serviceIndex) => (
              <div key={service.category} className={`transform transition-all duration-1000 ${isVisible[service.category] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id={service.category}>
                {/* Service Header */}
                <div className="text-center mb-12">
                  <div className="flex justify-center mb-6">
                    <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-400/30">
                      <div className="text-blue-400">
                        {service.icon}
                      </div>
                    </div>
                  </div>
                  <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                    {service.title}
                  </h2>
                  <p className="text-xl text-gray-300 mb-6">{service.subtitle}</p>
                  <p className="text-gray-400 max-w-2xl mx-auto">{service.description}</p>
                </div>

                {/* Pricing Cards */}
                <div className="grid md:grid-cols-3 gap-8">
                  {service.packages.map((pkg, index) => (
                    <div key={index} className={`relative group p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 hover:shadow-2xl ${
                      pkg.popular 
                        ? 'border-blue-400/50 hover:border-blue-400 shadow-blue-500/20' 
                        : 'border-white/10 hover:border-purple-400/50 hover:shadow-purple-500/20'
                    }`} style={{ transitionDelay: `${index * 150}ms` }}>
                      {pkg.popular && (
                        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                          <div className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 rounded-full text-sm font-semibold flex items-center">
                            <Crown className="w-4 h-4 mr-2" />
                            Most Popular
                          </div>
                        </div>
                      )}

                      <div className="text-center mb-8">
                        <h3 className="text-2xl font-bold mb-2 group-hover:text-blue-400 transition-colors duration-300">
                          {pkg.name}
                        </h3>
                        <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                          {pkg.price}
                        </div>
                        <div className="text-gray-400">{pkg.duration}</div>
                      </div>

                      <ul className="space-y-4 mb-8">
                        {pkg.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-300 group-hover:text-white transition-colors duration-300">
                            <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>

                      <a href="/contact" className={`block w-full text-center py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 ${
                        pkg.popular
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
                          : 'border-2 border-white/20 hover:border-blue-400 hover:text-blue-400 text-white'
                      }`}>
                        Get Started
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transform transition-all duration-1000 ${isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} id="features">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
              Why Choose Ceejay?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Crown className="w-8 h-8" />,
                title: "Premium Quality",
                description: "We deliver only the highest quality solutions that exceed industry standards."
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Fast Delivery",
                description: "Quick turnaround times without compromising on quality or attention to detail."
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: "Ongoing Support",
                description: "Comprehensive support and maintenance to keep your solutions running smoothly."
              }
            ].map((feature, index) => (
              <div key={index} className={`text-center p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 transform transition-all duration-1000 hover:scale-105 hover:border-blue-400/50 ${isVisible.features ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`} style={{ transitionDelay: `${index * 200}ms` }}>
                <div className="text-blue-400 mb-6 flex justify-center group-hover:text-purple-400 transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-300">
                  {feature.description}
                </p>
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
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and custom quote tailored to your specific needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" className="bg-white text-blue-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
                Get Free Quote
              </a>
              <a href="/" className="border-2 border-white/30 px-8 py-4 rounded-full text-lg font-semibold text-white hover:border-white hover:bg-white/10 transition-all duration-300 transform hover:scale-105">
                Learn More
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
                <li><a href="/" className="hover:text-blue-400 transition-colors">About</a></li>
                <li><a href="/pricing" className="hover:text-blue-400 transition-colors">Pricing</a></li>
                <li><a href="/contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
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
      `}</style>
    </div>
  );
}