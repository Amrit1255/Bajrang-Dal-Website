import { Users, Shield } from 'lucide-react';

export default function IntroductionPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">परिचय</h1>
          <p className="text-xl">Introduction to Bajrang Dal</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-3xl opacity-20 blur-2xl transform rotate-3" />
              <img 
                src="/gallery-1.jpg" 
                alt="Bajrang Dal Workers" 
                className="relative rounded-3xl shadow-2xl w-full object-cover h-[400px] lg:h-[500px]"
              />
            </div>
            
            {/* Content */}
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-orange-100 rounded-full text-orange-700 text-sm font-medium">
                Introduction
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
                About <span className="text-gradient">Bajrang Dal</span>
              </h2>
              
              <div className="space-y-4 text-gray-600">
                <p className="hindi-text text-lg leading-relaxed">
                  बजरंग दल की स्थापना 8 अक्टूबर 1984 को अयोध्या में हुई। 'श्रीराम जानकी रथ यात्रा' अयोध्या से प्रस्थान के समय 
                  तत्कालीन सरकार ने सुरक्षा देने से मना कर दिया। उस समय संतों के आवाहन पर विश्व हिन्दू परिषद द्वारा वहां 
                  उपस्थित युवाओं को यात्रा की सुरक्षा का दायित्व दिया।
                </p>
                <p className="leading-relaxed">
                  Bajrang Dal was formed during the Shri Ram Janaki Rath Yatra to protect the sacred journey. 
                  The organization is not against anyone but was formed to protect Hindus from anti-social elements. 
                  Today, it has grown into a nationwide movement with over 5 lakh active workers.
                </p>
                <p className="leading-relaxed">
                  Named after Lord Hanuman (Bajrangbali), the epitome of strength, devotion, and selfless service, 
                  Bajrang Dal embodies these values in its work. The organization focuses on three main pillars: 
                  Service (सेवा), Protection (सुरक्षा), and Cultural Values (संस्कार).
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-orange-50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                    <Users className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="font-semibold text-gray-800">Youth Power</div>
                  <div className="text-sm text-gray-600">Empowering young Hindus</div>
                </div>
                <div className="bg-orange-50 rounded-xl p-4">
                  <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                    <Shield className="w-5 h-5 text-orange-600" />
                  </div>
                  <div className="font-semibold text-gray-800">Protection</div>
                  <div className="text-sm text-gray-600">Safeguarding Hindu interests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core <span className="text-gradient">Values</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'सेवा (Service)',
                description: 'Dedicated to serving society through various welfare programs and community service.'
              },
              {
                title: 'सुरक्षा (Protection)',
                description: 'Safeguarding Hindu culture, values, and traditions from any threats or challenges.'
              },
              {
                title: 'संस्कार (Ethics)',
                description: 'Promoting traditional values, ethics, and cultural heritage among the youth.'
              }
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 text-center">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
