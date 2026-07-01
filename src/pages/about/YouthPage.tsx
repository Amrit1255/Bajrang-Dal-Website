import { Users, Target, Sparkles, TrendingUp } from 'lucide-react';

export default function YouthPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">युवा शक्ति</h1>
          <p className="text-xl">Youth Programs & Empowerment</p>
        </div>
      </section>

      {/* Youth Focus */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Empowering <span className="text-gradient">Youth</span>
              </h2>
              <p className="text-gray-600 mb-4">
                Bajrang Dal focuses on channeling the energy and enthusiasm of young Indians towards nation-building 
                and cultural preservation. Our youth programs are designed to develop leadership, character, and a 
                sense of responsibility towards society.
              </p>
              <p className="text-gray-600 mb-4 hindi-text">
                युवा शक्ति ही राष्ट्र की असली शक्ति है। बजरंग दल युवाओं को संस्कारित, संगठित और सशक्त बनाने का कार्य करता है।
              </p>
            </div>
            <div className="relative">
              <img 
                src="/gallery-2.jpg" 
                alt="Youth Programs" 
                className="rounded-3xl shadow-2xl w-full object-cover h-[400px]"
              />
            </div>
          </div>

          {/* Youth Programs */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: 'Leadership Training',
                description: 'Developing future leaders with strong values and vision',
                color: 'from-blue-500 to-blue-600'
              },
              {
                icon: Target,
                title: 'Skill Development',
                description: 'Various skill-building programs for career growth',
                color: 'from-green-500 to-green-600'
              },
              {
                icon: Sparkles,
                title: 'Character Building',
                description: 'Focus on moral values, discipline, and integrity',
                color: 'from-purple-500 to-purple-600'
              },
              {
                icon: TrendingUp,
                title: 'Career Guidance',
                description: 'Mentorship and guidance for professional success',
                color: 'from-orange-500 to-orange-600'
              }
            ].map((program, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all group">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${program.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <program.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{program.title}</h3>
                <p className="text-sm text-gray-600">{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Youth Activities */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Youth <span className="text-gradient">Activities</span>
          </h2>
          <div className="space-y-6">
            {[
              {
                title: 'Sports & Fitness Programs',
                description: 'Regular sports activities, yoga sessions, and fitness camps to develop physical strength and discipline.'
              },
              {
                title: 'Cultural Events',
                description: 'Participation in festivals, cultural programs, and traditional celebrations to strengthen cultural roots.'
              },
              {
                title: 'Educational Support',
                description: 'Free coaching classes, study material distribution, and scholarship programs for needy students.'
              },
              {
                title: 'Community Service',
                description: 'Blood donation camps, cleanliness drives, and various social service activities.'
              },
              {
                title: 'Awareness Programs',
                description: 'Sessions on various social issues, drug abuse prevention, and career counseling.'
              }
            ].map((activity, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{activity.title}</h3>
                <p className="text-gray-600">{activity.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
