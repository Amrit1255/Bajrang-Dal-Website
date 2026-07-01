import { Flag, Heart, Shield } from 'lucide-react';

export default function MovementsPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">आंदोलन</h1>
          <p className="text-xl">Movements & Campaigns</p>
        </div>
      </section>

      {/* Main Movements */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Major <span className="text-gradient">Movements</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Public awakening and protection of Hindu interests through peaceful movements
            </p>
          </div>

          <div className="space-y-8">
            {[
              {
                icon: Flag,
                title: 'Gau Raksha Andolan',
                subtitle: 'Cow Protection Movement',
                description: 'Active campaigns to protect cows and prevent illegal cattle trafficking. Running gaushalas and rescue operations across the country.',
                impact: 'Thousands of cattle saved, multiple gaushalas established',
                color: 'from-green-500 to-green-600'
              },
              {
                icon: Shield,
                title: 'Temple Protection',
                subtitle: 'Mandir Suraksha Abhiyan',
                description: 'Safeguarding ancient temples and Hindu religious sites from encroachment and vandalism.',
                impact: 'Hundreds of temples protected and restored',
                color: 'from-orange-500 to-orange-600'
              },
              {
                icon: Heart,
                title: 'Cultural Preservation',
                subtitle: 'Sanskriti Raksha',
                description: 'Promoting and preserving Hindu culture, traditions, festivals, and Sanskrit language.',
                impact: 'Cultural programs in 1000+ locations annually',
                color: 'from-blue-500 to-blue-600'
              }
            ].map((movement, index) => (
              <div key={index} className="bg-white rounded-3xl shadow-lg overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${movement.color}`} />
                <div className="p-8 md:flex gap-8 items-center">
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${movement.color} flex items-center justify-center mb-6 md:mb-0 flex-shrink-0`}>
                    <movement.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-800 mb-1">{movement.title}</h3>
                    <p className="text-orange-600 font-medium mb-3 hindi-text">{movement.subtitle}</p>
                    <p className="text-gray-600 mb-4">{movement.description}</p>
                    <div className="inline-block px-4 py-2 bg-orange-50 rounded-full">
                      <p className="text-sm font-semibold text-orange-700">Impact: {movement.impact}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Campaigns */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Recent <span className="text-gradient">Campaigns</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Anti-Conversion Campaign',
                description: 'Awareness programs against forced and fraudulent religious conversions.'
              },
              {
                title: 'Love Jihad Awareness',
                description: 'Creating awareness about love jihad and providing support to affected families.'
              },
              {
                title: 'Hindu Unity Programs',
                description: 'Events and campaigns promoting unity and solidarity among Hindu community.'
              },
              {
                title: 'Akhand Bharat Vision',
                description: 'Promoting the vision of united India and remembering partition horrors.'
              }
            ].map((campaign, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{campaign.title}</h3>
                <p className="text-gray-600">{campaign.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
