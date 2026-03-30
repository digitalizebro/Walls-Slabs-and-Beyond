import { useState , useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, Instagram, CheckCircle2, Home, Building2, Ruler, PaintBucket, ClipboardCheck, Sparkles } from 'lucide-react';
import logoWhite from './images/logo white.png';
import logoDark from './images/logo.png';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  const whatsappNumber = "+918336805748"; // your number (no +)

  const message = `Hello Walls Slabs & Beyond 👋

I came across your website and would like to enquire about your services.

👤 Name: ${formData.name}
📞 Phone: ${formData.phone}
📝 Requirement: ${formData.message}

Please get back to me. Thank you!`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  window.open(whatsappURL, "_blank");

  // Clear form after sending
  setFormData({ name: '', phone: '', message: '' });
};

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="bg-stone-50 text-stone-900">
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-md'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <img
                src={scrolled ? logoDark : logoWhite}
                alt="Walls Slabs & Beyond Logo"
                className="w-auto object-contain transition-all duration-300 h-12"
              />
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('home')}
                className={`font-medium transition-colors ${
                  scrolled ? 'text-stone-700 hover:text-amber-600' : 'text-white hover:text-amber-400'
                }`}
              >
                Home
              </button>

              <button
                onClick={() => scrollToSection('about')}
                className={`font-medium transition-colors ${
                  scrolled ? 'text-stone-700 hover:text-amber-600' : 'text-white hover:text-amber-400'
                }`}
              >
                About
              </button>

              <button
                onClick={() => scrollToSection('services')}
                className={`font-medium transition-colors ${
                  scrolled ? 'text-stone-700 hover:text-amber-600' : 'text-white hover:text-amber-400'
                }`}
              >
                Services
              </button>

              <button
                onClick={() => scrollToSection('why-us')}
                className={`font-medium transition-colors ${
                  scrolled ? 'text-stone-700 hover:text-amber-600' : 'text-white hover:text-amber-400'
                }`}
              >
                Why Choose Us
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className={`font-medium transition-colors ${
                  scrolled ? 'text-stone-700 hover:text-amber-600' : 'text-white hover:text-amber-400'
                }`}
              >
                Contact
              </button>

              <button
                onClick={() => scrollToSection('contact')}
                className={`px-6 py-2.5 rounded-md font-semibold transition-all shadow-md hover:shadow-lg ${
                  scrolled
                    ? 'bg-amber-600 text-white hover:bg-amber-700'
                    : 'bg-amber-600 text-white hover:bg-amber-700'
                }`}
              >
                Get Consultation
              </button>
            </div>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden">
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-3">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left py-2 text-stone-700 hover:text-amber-600">Home</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left py-2 text-stone-700 hover:text-amber-600">About</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left py-2 text-stone-700 hover:text-amber-600">Services</button>
              <button onClick={() => scrollToSection('why-us')} className="block w-full text-left py-2 text-stone-700 hover:text-amber-600">Why Choose Us</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left py-2 text-stone-700 hover:text-amber-600">Contact</button>
              <button onClick={() => scrollToSection('contact')} className="w-full bg-amber-600 text-white px-6 py-2.5 rounded-md hover:bg-amber-700 transition-all font-semibold">
                Get Consultation
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-0 px-0 relative overflow-hidden min-h-screen flex items-center">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-stone-900/85 via-stone-900/70 to-stone-900/50" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left relative z-10 py-32">
          <div className="max-w-3xl">
            <h2 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              You Dream. We Deliver.
            </h2>
            <p className="text-xl md:text-2xl text-stone-200 mb-8 leading-relaxed">
              End-to-end construction, design, and project management tailored to your vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button onClick={() => scrollToSection('services')} className="bg-amber-600 text-white px-8 py-4 rounded-md hover:bg-amber-700 transition-all font-semibold text-lg shadow-lg hover:shadow-xl">
                Start Your Project
              </button>
              <button onClick={() => scrollToSection('contact')} className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-md hover:bg-white/20 transition-all font-semibold text-lg shadow-lg border-2 border-white/30">
                Contact Us
              </button>
            </div>
            <p className="text-stone-300 text-lg font-medium mb-8">
              One Team. One Vision. One Result.
            </p>
            <div className="flex flex-wrap gap-6 text-white">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <MapPin className="h-5 w-5 text-amber-400" />
                <span>Bengaluru</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
                <MapPin className="h-5 w-5 text-amber-400" />
                <span>Mysore</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3862130/pexels-photo-3862130.jpeg?auto=compress&cs=tinysrgb&w=1200"
                alt="Modern architecture and construction"
                className="rounded-lg shadow-xl object-cover h-[500px] w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-6 rounded-lg shadow-xl max-w-xs">
                <p className="text-3xl font-bold mb-1">100+</p>
                <p className="text-sm">Projects Delivered</p>
              </div>
            </div>
            <div>
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-8">About Us</h3>
              <p className="text-lg md:text-xl text-stone-700 leading-relaxed mb-6">
                Walls Slabs & Beyond is a Bengaluru and Mysore based design, construction, and project management consultancy. From concept to completion, we bring together architectural creativity, structural precision, and transparent execution to deliver spaces that truly reflect your vision.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 p-2 rounded-full mt-1">
                    <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Expert Team</h4>
                    <p className="text-stone-600">Skilled architects, engineers, and project managers</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 p-2 rounded-full mt-1">
                    <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Quality Assurance</h4>
                    <p className="text-stone-600">Premium materials and meticulous attention to detail</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="bg-amber-100 p-2 rounded-full mt-1">
                    <CheckCircle2 className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-stone-900 mb-1">Client-Centric</h4>
                    <p className="text-stone-600">Your vision is our priority at every step</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-stone-50">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4 text-center">Our Services</h3>
          <p className="text-center text-stone-600 mb-12 text-lg">Comprehensive solutions for every aspect of your construction journey</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all border border-stone-200 group overflow-hidden">
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src="https://images.pexels.com/photos/1268127/pexels-photo-1268127.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Architectural Design"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <Ruler className="h-6 w-6 text-amber-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-stone-900">Architectural Design</h4>
                </div>
                <p className="text-stone-600 leading-relaxed">Innovative and functional design planning</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all border border-stone-200 group overflow-hidden">
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src="https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Structural Planning"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <Building2 className="h-6 w-6 text-amber-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-stone-900">Structural & MEP</h4>
                </div>
                <p className="text-stone-600 leading-relaxed">Complete technical planning with realistic visualization</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all border border-stone-200 group overflow-hidden">
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src="https://images.pexels.com/photos/1268857/pexels-photo-1268857.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Construction"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <Home className="h-6 w-6 text-amber-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-stone-900">Construction</h4>
                </div>
                <p className="text-stone-600 leading-relaxed">From foundation to final handover</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all border border-stone-200 group overflow-hidden">
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src="https://images.pexels.com/photos/8969435/pexels-photo-8969435.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Project Management"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <ClipboardCheck className="h-6 w-6 text-amber-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-stone-900">Project Management</h4>
                </div>
                <p className="text-stone-600 leading-relaxed">Dedicated SPOC ensuring smooth execution</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all border border-stone-200 group overflow-hidden">
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src="https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Interior Design"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <PaintBucket className="h-6 w-6 text-amber-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-stone-900">Interior & Renovation</h4>
                </div>
                <p className="text-stone-600 leading-relaxed">Transforming spaces with modern design</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all border border-stone-200 group overflow-hidden">
              <div className="h-48 overflow-hidden bg-gray-200">
                <img
                  src="https://images.pexels.com/photos/4481461/pexels-photo-4481461.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Custom Solutions"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-amber-600 transition-colors">
                    <Sparkles className="h-6 w-6 text-amber-600 group-hover:text-white" />
                  </div>
                  <h4 className="text-2xl font-bold text-stone-900">Custom Solutions</h4>
                </div>
                <p className="text-stone-600 leading-relaxed">Tailored services to meet your unique requirements</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlight Offer Section */}
      <section className="py-20 px-4 relative overflow-hidden">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/416405/pexels-photo-416405.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          }}
        />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-amber-600/95 to-amber-700/95" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border-2 border-white/20">
            <h3 className="text-3xl md:text-5xl font-bold mb-4 text-white">Start your complete Design & Build journey with just ₹1,00,000</h3>
            <p className="text-xl md:text-2xl text-white/95 mb-6">No per sqft confusion. Just a smooth and transparent building experience.</p>
            <button onClick={() => scrollToSection('contact')} className="bg-white text-amber-700 px-8 py-4 rounded-md hover:bg-stone-100 transition-all font-bold text-lg shadow-lg hover:shadow-xl">
              Get Started Today
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4 text-center">We Plan. We Execute. We Deliver.</h3>
          <p className="text-center text-stone-600 mb-12 text-lg">Why partner with us for your construction needs</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'In-house Design & Execution',
              'No Hidden Charges',
              'Pay As You Build Model',
              'No Lump Sum Pressure',
              'Complete Transparency',
              'On-Time Delivery',
              'Budget-Friendly Completion',
              'Dedicated Support Till Handover'
            ].map((feature, index) => (
              <div key={index} className="flex items-start gap-3 p-4 bg-stone-50 rounded-lg hover:bg-amber-50 transition-colors">
                <CheckCircle2 className="h-6 w-6 text-amber-600 flex-shrink-0 mt-1" />
                <span className="text-stone-800 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-stone-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-5">
          <img
            src="https://images.pexels.com/photos/210158/pexels-photo-210158.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Blueprint background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4 text-center">Our Process</h3>
          <p className="text-center text-stone-600 mb-12 text-lg max-w-2xl mx-auto">A systematic approach from initial consultation to final handover</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">1</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3">We Plan</h4>
              <p className="text-stone-600">Understanding your vision and requirements in detail</p>
            </div>

            <div className="text-center bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">2</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3">We Design</h4>
              <p className="text-stone-600">Creating architectural and structural excellence</p>
            </div>

            <div className="text-center bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">3</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3">We Execute</h4>
              <p className="text-stone-600">Professional construction management</p>
            </div>

            <div className="text-center bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow">
              <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-lg">4</div>
              <h4 className="text-xl font-bold text-stone-900 mb-3">We Deliver</h4>
              <p className="text-stone-600">On-time, quality completion</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-white relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 opacity-5">
          <img
            src="https://images.pexels.com/photos/1029233/pexels-photo-1029233.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Contact background"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h3 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 mb-4 text-center">Get In Touch</h3>
          <p className="text-center text-stone-600 mb-12 text-lg">Let's discuss your dream project</p>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h4 className="text-2xl font-bold text-stone-900 mb-6">Contact Information</h4>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Phone</p>
                    <a href="tel:+918336805748" className="text-stone-600 hover:text-amber-600 transition-colors">+91 8336805748</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Email</p>
                    <a href="mailto:wallslabsandbeyondoperations@gmail.com" className="text-stone-600 hover:text-amber-600 transition-colors break-all">wallslabsandbeyondoperations@gmail.com</a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Locations</p>
                    <p className="text-stone-600">Bengaluru | Mysore</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-amber-100 p-3 rounded-full">
                    <Instagram className="h-6 w-6 text-amber-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-stone-900">Instagram</p>
                    <a href="https://www.instagram.com/_wallsslabsandbeyond_" target="_blank" rel="noopener noreferrer" className="text-stone-600 hover:text-amber-600 transition-colors">@_wallsslabsandbeyond_</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-stone-900 mb-6">Send Us a Message</h4>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-stone-700 font-medium mb-2">Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-2">Phone</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-2">Message</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 border border-stone-300 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-600 focus:border-transparent resize-none"
                    placeholder="Tell us about your project"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-amber-600 text-white px-8 py-4 rounded-md hover:bg-amber-700 transition-all font-semibold shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-stone-900 text-stone-300 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center">
                <img
                  src={logoWhite}
                  alt="Walls Slabs & Beyond Logo"
                  className={`w-auto object-contain transition-all duration-300 h-16 ${
                    scrolled ? '' : 'invert brightness-200'
                  }`}
                />
              </div>
              <p className="text-stone-400">Building dreams with precision and excellence.</p>
            </div>

            <div>
              <h5 className="text-lg font-bold text-white mb-4">Quick Links</h5>
              <div className="space-y-2">
                <button onClick={() => scrollToSection('home')} className="block text-stone-400 hover:text-amber-600 transition-colors">Home</button>
                <button onClick={() => scrollToSection('about')} className="block text-stone-400 hover:text-amber-600 transition-colors">About</button>
                <button onClick={() => scrollToSection('services')} className="block text-stone-400 hover:text-amber-600 transition-colors">Services</button>
                <button onClick={() => scrollToSection('contact')} className="block text-stone-400 hover:text-amber-600 transition-colors">Contact</button>
              </div>
            </div>

            <div>
              <h5 className="text-lg font-bold text-white mb-4">Connect</h5>
              <div className="space-y-2">
                <p className="text-stone-400">+91 8336805748</p>
                <p className="text-stone-400 break-all">wallslabsandbeyondoperations@gmail.com</p>
                <a href="https://www.instagram.com/_wallsslabsandbeyond_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-stone-400 hover:text-amber-600 transition-colors">
                  <Instagram className="h-5 w-5" />
                  <span>@_wallsslabsandbeyond_</span>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-8 text-center text-stone-400">
            <p>© 2026 Walls Slabs & Beyond. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
