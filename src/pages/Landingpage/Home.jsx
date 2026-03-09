import React, { useState, useEffect } from 'react';
import { QrCode, Shield, Search, Star, MapPin, Bell, ChevronRight, Check, Menu, X, Play } from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const features = [
    {
      icon: <QrCode className="w-8 h-8" />,
      title: "Instant QR Verification",
      description: "Generate unique QR codes for your vehicle. Customers can scan and view your verified driver profile instantly."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Build Trust & Credibility",
      description: "Showcase your verified credentials, ratings, and vehicle details to build passenger confidence."
    },
    {
      icon: <Star className="w-8 h-8" />,
      title: "Rating System",
      description: "Receive ratings from customers and maintain a stellar reputation. Higher ratings mean more business."
    },
    {
      icon: <Bell className="w-8 h-8" />,
      title: "Real-Time Notifications",
      description: "Get instant alerts for reports, ratings, and profile views. Stay connected with your customers."
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Incident Tracking",
      description: "Track and respond to customer feedback. Transparent incident management system."
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "Public Search",
      description: "Customers can search drivers by plate number or QR code for added verification."
    }
  ];

  const howItWorks = [
    {
      step: "1",
      title: "Sign Up & Verify",
      description: "Create your motorist profile with vehicle and driver details. Complete verification process."
    },
    {
      step: "2",
      title: "Get Your QR Code",
      description: "Receive a unique QR code linked to your profile. Download and display it on your vehicle."
    },
    {
      step: "3",
      title: "Customers Scan",
      description: "Passengers scan your QR to view your verified profile, ratings, and vehicle information."
    },
    {
      step: "4",
      title: "Build Your Reputation",
      description: "Receive ratings and feedback. Maintain a stellar profile to attract more customers."
    }
  ];

  const stats = [
    { number: "10,000+", label: "Verified Motorists" },
    { number: "50,000+", label: "QR Scans Daily" },
    { number: "4.8/5", label: "Average Rating" },
    { number: "99.9%", label: "Uptime" }
  ];

  const testimonials = [
    {
      name: "James Mwangi",
      role: "Taxi Driver, Nairobi",
      image: "https://i.pravatar.cc/150?img=12",
      text: "Since displaying my QR code, customers trust me more. My ratings improved and I get more repeat customers!"
    },
    {
      name: "Sarah Akinyi",
      role: "Matatu Driver, Mombasa",
      image: "https://i.pravatar.cc/150?img=45",
      text: "The verification system is brilliant. Passengers feel safer, and I've received excellent feedback through the platform."
    },
    {
      name: "Peter Kamau",
      role: "Boda Boda Rider, Kisumu",
      image: "https://i.pravatar.cc/150?img=33",
      text: "Easy to set up, professional looking. My business has grown 40% since joining the platform!"
    }
  ];

  const pricingPlans = [
    {
      name: "Basic",
      price: "Free",
      period: "Forever",
      features: [
        "Personal QR Code",
        "Basic Profile",
        "Public Ratings",
        "Report Management",
        "Standard Support"
      ],
      highlighted: false
    },
    {
      name: "Professional",
      price: "KSh 500",
      period: "per month",
      features: [
        "Everything in Basic",
        "Premium Badge",
        "Custom QR Design",
        "Priority Support",
        "Advanced Analytics",
        "SMS Notifications",
        "Profile Highlighting"
      ],
      highlighted: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "Contact us",
      features: [
        "Everything in Pro",
        "Fleet Management",
        "API Access",
        "Dedicated Account Manager",
        "Custom Branding",
        "Training & Onboarding"
      ],
      highlighted: false
    }
  ];

  const faqs = [
    {
      q: "How does the QR verification work?",
      a: "After signing up, you receive a unique QR code linked to your verified profile. Display it on your vehicle, and customers can scan it to view your credentials, ratings, and vehicle details instantly."
    },
    {
      q: "Is my personal information safe?",
      a: "Absolutely. We use bank-level encryption and only display information you choose to make public. Your phone number can be masked, and sensitive details are never shared without permission."
    },
    {
      q: "Can customers report incidents?",
      a: "Yes, customers can submit reports with descriptions, photos, and locations. You'll be notified immediately and can respond. This transparency builds trust and helps maintain high service standards."
    },
    {
      q: "How do I improve my rating?",
      a: "Provide excellent service, maintain your vehicle, be professional, and respond promptly to feedback. Higher ratings increase customer trust and can lead to more business."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Navigation */}
      <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                <QrCode className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MotoristVerify
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition">How It Works</a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition">Pricing</a>
              <a href="#faq" className="text-gray-700 hover:text-blue-600 transition">FAQ</a>
              <a href="/login">
                <button className="text-blue-600 hover:text-blue-700 font-medium">Login</button>
              </a>
              <a href="/signup">
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition transform hover:scale-105">
                  Get Started
                </button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col gap-4">
                <a href="#features" className="text-gray-700 hover:text-blue-600">Features</a>
                <a href="#how-it-works" className="text-gray-700 hover:text-blue-600">How It Works</a>
                <a href="#pricing" className="text-gray-700 hover:text-blue-600">Pricing</a>
                <a href="#faq" className="text-gray-700 hover:text-blue-600">FAQ</a>
                <a href="/login">
                  <button className="text-blue-600 text-left">Login</button>
                </a>
                <a href="/signup">
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg w-full">
                    Get Started
                  </button>
                </a>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium">
                  🚗 Trusted by 10,000+ Motorists
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                Build Trust Through{' '}
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Verified Identity
                </span>
              </h1>
              <p className="text-xl text-gray-600">
                Generate your unique QR code. Let customers scan and verify your credentials instantly. Build reputation, earn trust, grow your business.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="/signup">
                  <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition transform hover:scale-105 flex items-center justify-center gap-2">
                    Start Free Today
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </a>
                <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition flex items-center justify-center gap-2">
                  <Play className="w-5 h-5" />
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500" />
                  Setup in 5 minutes
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">JM</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">James Mwangi</h3>
                      <p className="text-gray-600">Verified Driver</p>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-8 flex items-center justify-center mb-6">
                    <div className="bg-white p-4 rounded-lg">
                      <QrCode className="w-32 h-32 text-gray-800" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Vehicle:</span>
                      <span className="font-semibold">Toyota Corolla - KCA 123A</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Rating:</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">4.9/5.0</span>
                      </div>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Trips:</span>
                      <span className="font-semibold">1,234 completed</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-green-500 text-white px-6 py-3 rounded-full shadow-lg font-semibold">
                ✓ Verified Profile
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center text-white">
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powerful Features for Modern Motorists
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Everything you need to build trust, manage your reputation, and grow your transportation business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition border border-gray-100 group hover:border-blue-200">
                <div className="bg-gradient-to-br from-blue-100 to-purple-100 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get Started in 4 Simple Steps
            </h2>
            <p className="text-xl text-gray-600">
              From sign-up to your first verified ride in minutes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 text-white w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mb-6">
                    {step.step}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
                {idx < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-gray-300" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Loved by Motorists Across Kenya
            </h2>
            <p className="text-xl text-gray-600">
              See how drivers are growing their business with verified profiles
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Choose the plan that fits your needs. Upgrade anytime.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, idx) => (
              <div key={idx} className={`bg-white rounded-2xl shadow-lg p-8 ${plan.highlighted ? 'ring-4 ring-blue-600 scale-105' : ''}`}>
                {plan.highlighted && (
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-bold px-4 py-2 rounded-full inline-block mb-4">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  {plan.period !== "Contact us" && <span className="text-gray-600"> / {plan.period}</span>}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                <a href={plan.price === "Custom" ? "#" : "/signup"}>
                  <button className={`w-full py-3 rounded-lg font-semibold transition ${
                    plan.highlighted 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg' 
                      : 'border-2 border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
                  }`}>
                    {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                  </button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to know about MotoristVerify
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg p-8">
                <h3 className="text-xl font-bold mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Build Trust with Your Customers?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of verified motorists. Start for free today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/signup">
              <button className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:shadow-xl transition transform hover:scale-105">
                Create Free Account
              </button>
            </a>
            <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition">
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                  <QrCode className="w-6 h-6" />
                </div>
                <span className="text-xl font-bold">MotoristVerify</span>
              </div>
              <p className="text-gray-400">
                Building trust in transportation through verified identities.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#features" className="hover:text-white transition">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#how-it-works" className="hover:text-white transition">How It Works</a></li>
                <li><a href="#faq" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About Us</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>© 2025 MotoristVerify. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}