import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import Footer from './Footer';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsAboutDropdownOpen(false);
    setIsMobileAboutOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Hindus Abroad', href: '/presence' },
    { label: 'Resources', href: '/resources' },
    { label: 'Shri Ram Janmabhumi', href: '/history' },
    { label: 'Conferences', href: '/conferences' },
    { label: 'Media', href: '/media' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const aboutDropdownItems = [
    { label: 'Introduction', href: '/about/introduction' },
    { label: 'Organization', href: '/about/organization' },
    { label: 'Organizational', href: '/about/organizational' },
    { label: 'Movements', href: '/about/movements' },
    { label: 'Youth', href: '/about/youth' },
    { label: 'Social Service', href: '/about/social-service' },
    { label: "FAQ's", href: '/about/faqs' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Floating Particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="floating-particle"
            style={{
              width: `${Math.random() * 8 + 3}px`,
              height: `${Math.random() * 8 + 3}px`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 15}s`,
              animationDuration: `${Math.random() * 10 + 15}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? 'glass-effect shadow-lg py-2' : 'glass-effect py-4'
        }`}
      >
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-orange-600 to-orange-500 text-white text-xs py-1.5 hidden md:block">
          <div className="section-padding text-center hindi-text">
            युगाब्द 5126, विक्रमी संवत 2081, शालिवाहन शक संवत 1946
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="section-padding">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <img 
                src="/logo.jpg" 
                alt="Bajrang Dal Logo"
                className="h-12 w-12 rounded-full"
              />
              <div>
                <h1 className="text-2xl font-bold text-gradient">Bajrang Dal</h1>
                <p className="text-xs text-gray-600">बजरंग दल</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-4">
              {navItems.slice(0, 1).map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className={`nav-link text-sm ${location.pathname === item.href ? 'text-orange-600' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
              
              {/* VHP at a Glance Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setIsAboutDropdownOpen(true)}
                onMouseLeave={() => setIsAboutDropdownOpen(false)}
              >
                <button
                  className={`nav-link text-sm flex items-center gap-1 ${
                    location.pathname.startsWith('/about') ? 'text-orange-600' : ''
                  }`}
                >
                  VHP at a Glance
                  <ChevronDown className={`w-4 h-4 transition-transform ${isAboutDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {/* Dropdown Menu */}
                <div 
                  className={`absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden transition-all duration-200 ${
                    isAboutDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                  }`}
                >
                  {aboutDropdownItems.map((item, index) => (
                    <Link
                      key={index}
                      to={item.href}
                      className={`block px-4 py-3 text-sm hover:bg-orange-50 hover:text-orange-600 transition-colors ${
                        location.pathname === item.href ? 'bg-orange-50 text-orange-600 font-semibold' : 'text-gray-700'
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>

              {navItems.slice(1).map((item, index) => (
                <Link
                  key={index}
                  to={item.href}
                  className={`nav-link text-sm ${location.pathname === item.href ? 'text-orange-600' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden md:block">
              <button className="btn-primary text-sm">
                Join Us
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-gray-700 hover:text-orange-600 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div 
          className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${
            isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
        >
          <div className="section-padding py-4 space-y-2">
            {/* Home Link */}
            <Link
              to="/"
              className={`block w-full text-left py-2 px-4 rounded-lg transition-colors ${
                location.pathname === '/' 
                  ? 'bg-orange-100 text-orange-600' 
                  : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
              }`}
            >
              Home
            </Link>

            {/* VHP at a Glance Dropdown */}
            <div>
              <button
                onClick={() => setIsMobileAboutOpen(!isMobileAboutOpen)}
                className={`flex items-center justify-between w-full text-left py-2 px-4 rounded-lg transition-colors ${
                  location.pathname.startsWith('/about') 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                VHP at a Glance
                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileAboutOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {/* Mobile Dropdown Items */}
              <div className={`ml-4 mt-1 space-y-1 overflow-hidden transition-all duration-300 ${
                isMobileAboutOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
              }`}>
                {aboutDropdownItems.map((item, index) => (
                  <Link
                    key={index}
                    to={item.href}
                    className={`block py-2 px-4 text-sm rounded-lg transition-colors ${
                      location.pathname === item.href 
                        ? 'bg-orange-50 text-orange-600 font-semibold' 
                        : 'text-gray-600 hover:bg-orange-50 hover:text-orange-600'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Other Nav Items */}
            {navItems.slice(1).map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className={`block w-full text-left py-2 px-4 rounded-lg transition-colors ${
                  location.pathname === item.href 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            
            <button className="btn-primary w-full mt-4">
              Join Us
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24">
        {children}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
