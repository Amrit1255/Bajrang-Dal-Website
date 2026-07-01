import { Heart, Droplets, HandHeart, Users, Home, BookOpen } from 'lucide-react';

export default function SocialServicePage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">समाज सेवा</h1>
          <p className="text-xl">Social Service Activities</p>
        </div>
      </section>

      {/* Main Service Areas */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Service to <span className="text-gradient">Humanity</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto hindi-text">
              सेवा परमो धर्मः - Service is the highest duty
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Droplets,
                title: 'रक्तदान शिविर',
                subtitle: 'Blood Donation Camps',
                description: 'Regular blood donation camps organized across the country, saving thousands of lives.',
                stats: '10,000+ units annually',
                color: 'from-red-500 to-red-600'
              },
              {
                icon: Heart,
                title: 'आपदा राहत',
                subtitle: 'Disaster Relief',
                description: 'Swift response during natural calamities providing food, shelter, and medical aid.',
                stats: 'Present in all major disasters',
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: HandHeart,
                title: 'निःशुल्क चिकित्सा',
                subtitle: 'Free Medical Camps',
                description: 'Medical camps providing free checkups, medicines, and health awareness.',
                stats: '500+ camps yearly',
                color: 'from-green-500 to-green-600'
              }
            ].map((service, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden group hover:shadow-xl transition-all">
                <div className={`h-2 bg-gradient-to-r ${service.color}`} />
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 hindi-text mb-1">{service.title}</h3>
                  <p className="text-orange-600 font-medium mb-4">{service.subtitle}</p>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <div className="inline-block px-4 py-2 bg-orange-50 rounded-full">
                    <p className="text-sm font-semibold text-orange-700">{service.stats}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Other <span className="text-gradient">Service Activities</span>
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: BookOpen,
                title: 'Free Education',
                description: 'Free coaching classes and educational support for underprivileged students'
              },
              {
                icon: Users,
                title: 'Old Age Care',
                description: 'Support and care for elderly people living alone or in need'
              },
              {
                icon: Home,
                title: 'Orphanage Support',
                description: 'Regular visits and support to orphanages with food and supplies'
              },
              {
                icon: Heart,
                title: 'Food Distribution',
                description: 'Free food distribution for poor and needy during festivals and special occasions'
              },
              {
                icon: Droplets,
                title: 'Water Distribution',
                description: 'Drinking water facilities and distribution during summer months'
              },
              {
                icon: HandHeart,
                title: 'Blanket Distribution',
                description: 'Distribution of blankets and warm clothes during winter season'
              }
            ].map((activity, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <activity.icon className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{activity.title}</h3>
                <p className="text-sm text-gray-600">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-20">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl p-8 md:p-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
              Our <span className="text-gradient">Impact</span>
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              {[
                { number: '10,000+', label: 'Blood Units Donated' },
                { number: '500+', label: 'Medical Camps' },
                { number: '50,000+', label: 'People Helped' },
                { number: '100+', label: 'Disaster Relief Ops' }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">{stat.number}</div>
                  <div className="text-gray-700 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
