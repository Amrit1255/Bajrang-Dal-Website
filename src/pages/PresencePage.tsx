import { MapPin } from 'lucide-react';

export default function PresencePage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">विश्वव्यापी उपस्थिति</h1>
          <p className="text-xl">Hindus Abroad - Global Presence</p>
        </div>
      </section>

      {/* Nationwide Presence Section */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <div className="inline-block px-4 py-2 bg-orange-100 rounded-full text-orange-700 text-sm font-medium mb-4">
                Our Reach
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Nationwide <span className="text-gradient">Presence</span>
              </h2>
              <p className="text-gray-600 mb-8">
                Active across major cities of Bharat, Bajrang Dal has established a strong network 
                of dedicated workers committed to the service of the nation and Hindu society.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: 'इंद्रप्रस्थ', city: 'Delhi', en: 'Indraprasth' },
                  { name: 'लखनऊ', city: 'Lucknow', en: 'Lucknow' },
                  { name: 'जयपुर', city: 'Jaipur', en: 'Jaipur' },
                  { name: 'मेरठ', city: 'Meerut', en: 'Meerut' },
                  { name: 'भोपाल', city: 'Bhopal', en: 'Bhopal' },
                  { name: 'पटना', city: 'Patna', en: 'Patna' },
                  { name: 'मुंबई', city: 'Mumbai', en: 'Mumbai' },
                  { name: 'बेंगलुरु', city: 'Bengaluru', en: 'Bengaluru' },
                  { name: 'कर्णावती', city: 'Gujarat', en: 'Karnavati' },
                  { name: 'चेन्नई', city: 'Chennai', en: 'Chennai' },
                  { name: 'कोलकत्ता', city: 'Kolkata', en: 'Kolkatta' },
                  { name: 'गुवाहाटी', city: 'Guwahati', en: 'Guwahati' },
                ].map((city, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
                  >
                    <MapPin className="w-4 h-4 text-orange-500 group-hover:scale-110 transition-transform" />
                    <div>
                      <div className="font-medium text-gray-800 hindi-text text-sm">{city.name}</div>
                      <div className="text-xs text-gray-500">({city.en})</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Map Visualization */}
            <div className="relative">
              <div className="bg-white rounded-3xl shadow-xl p-8">
                <div className="aspect-square relative">
                  {/* Simplified India Map SVG */}
                  <svg viewBox="0 0 400 500" className="w-full h-full">
                    {/* India Outline */}
                    <path 
                      d="M120,80 L150,60 L200,50 L250,55 L300,70 L340,100 L360,150 L350,200 L360,250 L350,300 L330,350 L300,400 L250,440 L200,450 L150,440 L100,400 L70,350 L50,300 L40,250 L50,200 L70,150 L100,100 Z"
                      fill="url(#indiaGradient)"
                      stroke="#FF8C00"
                      strokeWidth="2"
                      className="drop-shadow-lg"
                    />
                    
                    {/* Gradient Definition */}
                    <defs>
                      <linearGradient id="indiaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF5E6" />
                        <stop offset="100%" stopColor="#FFE4CC" />
                      </linearGradient>
                    </defs>
                    
                    {/* City Markers */}
                    {[
                      { x: 180, y: 120, name: 'Delhi' },
                      { x: 220, y: 160, name: 'Lucknow' },
                      { x: 140, y: 200, name: 'Jaipur' },
                      { x: 280, y: 280, name: 'Kolkata' },
                      { x: 120, y: 320, name: 'Mumbai' },
                      { x: 200, y: 380, name: 'Chennai' },
                      { x: 160, y: 360, name: 'Bengaluru' },
                    ].map((city, index) => (
                      <g key={index}>
                        <circle 
                          cx={city.x} 
                          cy={city.y} 
                          r="8" 
                          fill="#FF8C00"
                          className="animate-pulse"
                        />
                        <circle 
                          cx={city.x} 
                          cy={city.y} 
                          r="12" 
                          fill="none"
                          stroke="#FF8C00"
                          strokeWidth="2"
                          opacity="0.5"
                          className="animate-ping"
                          style={{ animationDuration: '2s' }}
                        />
                      </g>
                    ))}
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-gradient">Impact</span>
            </h2>
            <p className="text-gray-600">Serving Hindu society across the nation</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { number: '938', label: 'Districts', sublabel: 'जिले' },
              { number: '5L+', label: 'Active Workers', sublabel: 'कार्यकर्ता' },
              { number: '40+', label: 'Years of Service', sublabel: 'वर्ष' },
              { number: '1000+', label: 'Units', sublabel: 'इकाइयाँ' },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <div className="text-4xl font-bold text-gradient mb-2">{stat.number}</div>
                <div className="text-gray-800 font-semibold">{stat.label}</div>
                <div className="text-sm text-orange-600 hindi-text">{stat.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
