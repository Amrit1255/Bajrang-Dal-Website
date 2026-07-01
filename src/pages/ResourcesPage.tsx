import { Users, Flag, Heart, Calendar, Shield, Droplets, GraduationCap } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">हमारी गतिविधियां</h1>
          <p className="text-xl">Resources & Activities</p>
          <p className="text-lg mt-2 hindi-text">सेवा, सुरक्षा, संस्कार - Our Three Pillars</p>
        </div>
      </section>

      {/* Main Activities */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'संगठनात्मक गतिविधि',
                subtitle: 'Organizational Activities',
                description: 'Weekly meetings, training camps, and youth development programs',
                details: ['Saptahik Milan Kendra', 'Balopasana Kendra', 'Shourya Prashikshan Varg'],
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: Flag,
                title: 'आंदोलनात्मक गतिविधि',
                subtitle: 'Movement Activities',
                description: 'Public awakening and protection of Hindu interests',
                details: ['Gau Raksha', 'Temple Protection', 'Cultural Preservation'],
                color: 'from-orange-500 to-orange-600'
              },
              {
                icon: Heart,
                title: 'सेवा कार्य',
                subtitle: 'Service Work',
                description: 'Blood donation, disaster relief, and social service',
                details: ['Blood Donation Camps', 'Disaster Relief', 'Free Education'],
                color: 'from-green-500 to-green-600'
              }
            ].map((activity, index) => (
              <div 
                key={index}
                className="group bg-white rounded-3xl shadow-lg overflow-hidden card-hover"
              >
                <div className={`h-2 bg-gradient-to-r ${activity.color}`} />
                <div className="p-8">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${activity.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <activity.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 hindi-text mb-1">{activity.title}</h3>
                  <p className="text-orange-600 font-medium mb-4">{activity.subtitle}</p>
                  <p className="text-gray-600 mb-6">{activity.description}</p>
                  
                  <ul className="space-y-2">
                    {activity.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-orange-400 rounded-full" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Events */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Special <span className="text-gradient">Events</span>
            </h2>
            <p className="text-gray-600">Annual celebrations and important occasions</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: Calendar, label: 'Akhand Bharat Diwas', hindi: '14 August', desc: 'Partition Horrors Remembrance Day' },
              { icon: Shield, label: 'Hanuman Jayanti', hindi: 'Chaitra Purnima', desc: 'Birthday of Lord Hanuman' },
              { icon: Droplets, label: 'Blood Donation', hindi: 'Hutatma Divas', desc: 'Martyrs Day Observance' },
              { icon: GraduationCap, label: 'Training Camps', hindi: 'Shourya Divas', desc: 'Courage Day Celebration' },
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-all cursor-pointer group"
              >
                <item.icon className="w-10 h-10 text-orange-600 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                <div className="font-semibold text-gray-800 mb-1">{item.label}</div>
                <div className="text-sm text-orange-600 hindi-text mb-2">{item.hindi}</div>
                <div className="text-xs text-gray-500">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Programs */}
      <section className="py-20">
        <div className="section-padding max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center">
            Our <span className="text-gradient">Programs</span>
          </h2>
          
          <div className="space-y-6">
            {[
              {
                title: 'Saptahik Milan Kendra (Weekly Meeting Centers)',
                description: 'Regular weekly gatherings where karyakartas meet to discuss organizational activities, plan events, and strengthen brotherhood among members.'
              },
              {
                title: 'Balopasana Kendra',
                description: 'Educational centers for children focusing on Hindu culture, values, and traditions. Teaching Sanskrit, yoga, and moral values to young minds.'
              },
              {
                title: 'Shourya Prashikshan Varg (Courage Training Camps)',
                description: 'Physical and mental training camps designed to build character, discipline, and leadership qualities among youth.'
              },
              {
                title: 'Gau Raksha (Cow Protection)',
                description: 'Active campaigns to protect cows and prevent illegal cattle trafficking, maintaining gaushalas and rescue operations.'
              },
              {
                title: 'Disaster Relief Operations',
                description: 'Swift response teams providing assistance during natural calamities, floods, earthquakes, and other emergencies.'
              },
            ].map((program, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-xl font-bold text-gray-800 mb-2">{program.title}</h3>
                <p className="text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
