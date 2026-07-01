import { Calendar, Users, BookOpen } from 'lucide-react';

export default function OrganizationalPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">संगठनात्मक गतिविधियाँ</h1>
          <p className="text-xl">Organizational Activities</p>
        </div>
      </section>

      {/* Main Activities */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our <span className="text-gradient">Activities</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: 'साप्ताहिक मिलन केंद्र',
                subtitle: 'Weekly Meeting Centers',
                description: 'Regular weekly gatherings where workers meet to discuss organizational activities, plan events, and strengthen bonds.',
                details: [
                  'Every Sunday meetings',
                  'Discussion on current issues',
                  'Activity planning',
                  'Coordination meetings'
                ]
              },
              {
                icon: BookOpen,
                title: 'बालोपासना केंद्र',
                subtitle: 'Child Development Centers',
                description: 'Educational centers focusing on Hindu values, culture, and traditions for young children.',
                details: [
                  'Moral education',
                  'Sanskrit language classes',
                  'Yoga and meditation',
                  'Cultural programs'
                ]
              },
              {
                icon: Users,
                title: 'शौर्य प्रशिक्षण वर्ग',
                subtitle: 'Training Camps',
                description: 'Physical and mental training programs to build character, discipline, and leadership.',
                details: [
                  'Physical fitness training',
                  'Leadership development',
                  'Self-defense classes',
                  'Team building activities'
                ]
              }
            ].map((activity, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mb-6">
                  <activity.icon className="w-8 h-8 text-orange-600" />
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
            ))}
          </div>
        </div>
      </section>

      {/* Annual Programs */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Annual <span className="text-gradient">Programs</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'National Convention',
                description: 'Annual gathering of workers from across the country for strategic planning and training.'
              },
              {
                title: 'State Level Camps',
                description: 'State-wise training camps focusing on regional issues and coordination.'
              },
              {
                title: 'District Meetings',
                description: 'Regular district-level meetings for local coordination and planning.'
              },
              {
                title: 'Youth Conferences',
                description: 'Special conferences focused on youth development and engagement.'
              }
            ].map((program, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{program.title}</h3>
                <p className="text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
