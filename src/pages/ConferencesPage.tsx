import { Calendar, Users, MapPin, Clock } from 'lucide-react';

export default function ConferencesPage() {
  const conferences = [
    {
      title: 'Vishwa Hindu Parishad Dharma Sansad',
      date: 'March 2024',
      location: 'Prayagraj, Uttar Pradesh',
      attendees: '10,000+',
      description: 'Major gathering of saints, scholars, and Hindu leaders to discuss dharmic issues and cultural preservation.',
      image: '/gallery-1.jpg'
    },
    {
      title: 'National Youth Convention',
      date: 'January 2024',
      location: 'New Delhi',
      attendees: '5,000+',
      description: 'Annual convention bringing together Bajrang Dal workers from across India for training and strategy planning.',
      image: '/gallery-2.jpg'
    },
    {
      title: 'Regional Karyakarta Training Camp',
      date: 'December 2023',
      location: 'Nagpur, Maharashtra',
      attendees: '3,000+',
      description: 'Intensive training program for regional coordinators focusing on organizational skills and leadership development.',
      image: '/gallery-3.jpg'
    },
    {
      title: 'Hindu Unity Sammelan',
      date: 'October 2023',
      location: 'Ayodhya, Uttar Pradesh',
      attendees: '15,000+',
      description: 'Grand assembly commemorating the establishment of Bajrang Dal with cultural programs and discussions.',
      image: '/gallery-4.jpg'
    }
  ];

  const upcomingEvents = [
    {
      title: 'Hanuman Jayanti Celebration',
      date: 'April 2024',
      location: 'Nationwide',
      type: 'Religious Festival'
    },
    {
      title: 'Gau Raksha Conference',
      date: 'May 2024',
      location: 'Mathura, UP',
      type: 'Conference'
    },
    {
      title: 'Youth Leadership Summit',
      date: 'June 2024',
      location: 'Bangalore, Karnataka',
      type: 'Training'
    }
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">सम्मेलन और कार्यक्रम</h1>
          <p className="text-xl">Conferences & Events</p>
        </div>
      </section>

      {/* Past Conferences */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Past <span className="text-gradient">Conferences</span>
            </h2>
            <p className="text-gray-600">Major gatherings and conventions organized across India</p>
          </div>
          
          <div className="space-y-8">
            {conferences.map((conference, index) => (
              <div 
                key={index}
                className={`bg-white rounded-3xl shadow-lg overflow-hidden card-hover ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex flex-col md:flex-row`}
              >
                <div className="md:w-5/12">
                  <img 
                    src={conference.image} 
                    alt={conference.title}
                    className="w-full h-64 md:h-full object-cover"
                  />
                </div>
                <div className="md:w-7/12 p-8">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">{conference.title}</h3>
                  <p className="text-gray-600 mb-6">{conference.description}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="flex items-center gap-2 text-gray-700">
                      <Calendar className="w-5 h-5 text-orange-500" />
                      <div>
                        <div className="text-xs text-gray-500">Date</div>
                        <div className="font-medium">{conference.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <MapPin className="w-5 h-5 text-orange-500" />
                      <div>
                        <div className="text-xs text-gray-500">Location</div>
                        <div className="font-medium">{conference.location}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-700">
                      <Users className="w-5 h-5 text-orange-500" />
                      <div>
                        <div className="text-xs text-gray-500">Attendees</div>
                        <div className="font-medium">{conference.attendees}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Upcoming <span className="text-gradient">Events</span>
            </h2>
            <p className="text-gray-600">Mark your calendar for these important gatherings</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-orange-600" />
                </div>
                <div className="inline-block px-3 py-1 bg-orange-100 rounded-full text-orange-700 text-xs font-medium mb-3">
                  {event.type}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{event.title}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-orange-500" />
                    {event.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-orange-500" />
                    {event.location}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
