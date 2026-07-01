import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, BookOpen, Facebook, Twitter, Youtube, Instagram, Send } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-br from-orange-600 to-orange-700 text-white">
      <div className="section-padding pt-16 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <img 
                  src="/logo.jpg" 
                  alt="Logo" 
                  className="w-16 h-16 rounded-full border-2 border-white/30"
                />
                <div>
                  <h3 className="text-xl font-bold hindi-text">बजरंग दल</h3>
                  <p className="text-orange-200 text-sm">Bajrang Dal</p>
                </div>
              </div>
              <p className="text-orange-100 text-sm leading-relaxed">
                A youth organization dedicated to the service, security, and cultural preservation of Hindu society.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {[
                  { label: 'About VHP', path: '/about' },
                  { label: 'Resources', path: '/resources' },
                  { label: 'History', path: '/history' },
                  { label: 'Events', path: '/conferences' },
                  { label: 'Publications', path: '/media' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className="text-orange-100 hover:text-white transition-colors text-sm flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Resources */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Resources</h4>
              <ul className="space-y-2">
                {[
                  { label: 'Media Center', path: '/media' },
                  { label: 'Gallery', path: '/gallery' },
                  { label: 'Contact Us', path: '/contact' },
                  { label: 'Presence', path: '/presence' }
                ].map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className="text-orange-100 hover:text-white transition-colors text-sm flex items-center gap-2">
                      <BookOpen className="w-4 h-4" />
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href="#" className="text-orange-100 hover:text-white transition-colors text-sm flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <div className="space-y-3 text-sm text-orange-100">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                  <span>R.K. Puram, Sector 6, New Delhi – 110022</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span>+91-11-XXXX-XXXX</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span>info@bajrangdal.org</span>
                </div>
              </div>
              
              {/* Social Media */}
              <div className="mt-4">
                <h5 className="font-semibold mb-3">Follow Us</h5>
                <div className="flex gap-2">
                  {[
                    { icon: Facebook, label: 'Facebook' },
                    { icon: Twitter, label: 'Twitter' },
                    { icon: Youtube, label: 'YouTube' },
                    { icon: Instagram, label: 'Instagram' },
                    { icon: Send, label: 'Telegram' },
                  ].map((social, index) => (
                    <a 
                      key={index}
                      href="#"
                      className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-colors group"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Bottom Bar */}
          <div className="border-t border-white/20 pt-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-orange-200 text-center md:text-left">
                © 2024 Vishva Hindu Parishad - Official Website. All rights reserved.
              </p>
              <div className="flex gap-6 text-sm text-orange-200">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
