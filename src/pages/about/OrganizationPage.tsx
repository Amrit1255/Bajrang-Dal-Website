import { Building2, Users, MapPin, Target } from 'lucide-react';

export default function OrganizationPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">संगठन</h1>
          <p className="text-xl">Organization Structure</p>
        </div>
      </section>

      {/* Organization Structure */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Organizational <span className="text-gradient">Structure</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              A well-organized, hierarchical structure ensuring efficient coordination across all levels
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Building2,
                title: 'National Level',
                description: 'Central coordination and policy making',
                details: 'National Convener & Core Committee'
              },
              {
                icon: MapPin,
                title: 'State Level',
                description: 'State-wise implementation',
                details: 'State Conveners in all states'
              },
              {
                icon: Target,
                title: 'District Level',
                description: 'District coordination',
                details: '938 districts covered'
              },
              {
                icon: Users,
                title: 'Local Level',
                description: 'Grassroots execution',
                details: '5L+ active workers'
              }
            ].map((level, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center mb-4 mx-auto">
                  <level.icon className="w-7 h-7 text-orange-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 text-center mb-2">{level.title}</h3>
                <p className="text-sm text-gray-600 text-center mb-2">{level.description}</p>
                <p className="text-xs text-orange-600 text-center font-semibold">{level.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800">
                Organizational <span className="text-gradient">Features</span>
              </h2>
              <div className="space-y-4">
                {[
                  'Democratic structure with elected representatives at all levels',
                  'Regular meetings and coordination between different levels',
                  'Well-defined roles and responsibilities for smooth functioning',
                  'Training programs for skill development of workers',
                  'Strong communication channels for quick decision making',
                  'Transparent functioning with accountability'
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                    <p className="text-gray-700">{feature}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Working Methodology</h3>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Planning</h4>
                  <p className="text-sm text-gray-600">Strategic planning at national and state levels</p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Execution</h4>
                  <p className="text-sm text-gray-600">Implementation through district and local units</p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Review</h4>
                  <p className="text-sm text-gray-600">Regular assessment and feedback mechanism</p>
                </div>
                <div className="bg-white rounded-xl p-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Improvement</h4>
                  <p className="text-sm text-gray-600">Continuous improvement based on learnings</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
