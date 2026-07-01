import { Link } from 'react-router-dom';
import { ChevronDown, Shield, Users, Flag, Heart, Calendar, FileText, Newspaper, Edit3, HandHeart } from 'lucide-react';
import { useState } from 'react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('press-release');

  const tabs = [
    { id: 'press-release', label: 'Press Release', icon: Newspaper },
    { id: 'news-events', label: 'News & Events', icon: Calendar },
    { id: 'featured', label: 'Featured Articles', icon: FileText },
    { id: 'editorial', label: 'Editorial', icon: Edit3 },
    { id: 'vhp-seva', label: 'विहिप सेवा कार्य', icon: HandHeart }
  ];

  const notificationData = {
    'press-release': [
      {
        date: 'Feb 5, 2026',
        title: 'National Convention 2026 Dates Announced',
        excerpt: 'The annual National Convention of Bajrang Dal will be held in New Delhi from March 15-17, 2026.',
        tag: 'Important'
      },
      {
        date: 'Feb 1, 2026',
        title: 'Blood Donation Camp Success',
        excerpt: 'Over 5,000 units of blood collected across 50 cities in January 2026.',
        tag: 'Achievement'
      },
      {
        date: 'Jan 28, 2026',
        title: 'New Training Centers Inaugurated',
        excerpt: 'Ten new training centers opened in various states to strengthen youth empowerment programs.',
        tag: 'Expansion'
      }
    ],
    'news-events': [
      {
        date: 'Feb 7, 2026',
        title: 'Republic Day Celebrations',
        excerpt: 'Bajrang Dal members participated in Republic Day parades and cultural programs across India.',
        tag: 'Events'
      },
      {
        date: 'Feb 3, 2026',
        title: 'Youth Leadership Workshop',
        excerpt: 'Three-day workshop on leadership and nation-building organized in Mumbai.',
        tag: 'Training'
      },
      {
        date: 'Jan 30, 2026',
        title: 'Disaster Relief Initiative',
        excerpt: 'Swift response team deployed for flood relief operations in affected regions.',
        tag: 'Relief'
      }
    ],
    'featured': [
      {
        date: 'Feb 6, 2026',
        title: 'Preserving Hindu Heritage in Modern Times',
        excerpt: 'An in-depth look at how Bajrang Dal balances tradition with contemporary youth engagement.',
        tag: 'Culture'
      },
      {
        date: 'Feb 2, 2026',
        title: 'The Power of Service: 40 Years Journey',
        excerpt: 'Reflecting on four decades of service, protection, and cultural preservation.',
        tag: 'History'
      },
      {
        date: 'Jan 25, 2026',
        title: 'Youth Empowerment Through Values',
        excerpt: 'How character-building programs are shaping the future generation.',
        tag: 'Youth'
      }
    ],
    'editorial': [
      {
        date: 'Feb 4, 2026',
        title: 'Unity in Diversity: Hindu Society Today',
        excerpt: 'Opinion piece on strengthening Hindu unity while respecting diversity.',
        tag: 'Opinion'
      },
      {
        date: 'Jan 29, 2026',
        title: 'Role of Youth in Nation Building',
        excerpt: 'Editorial discussing the critical importance of youth participation in national development.',
        tag: 'Editorial'
      },
      {
        date: 'Jan 20, 2026',
        title: 'Cultural Renaissance in the 21st Century',
        excerpt: 'Thoughts on reviving and preserving ancient Hindu traditions.',
        tag: 'Culture'
      }
    ],
    'vhp-seva': [
      {
        date: 'Feb 7, 2026',
        title: 'निःशुल्क चिकित्सा शिविर - Free Medical Camp',
        excerpt: 'मुंबई में आयोजित चिकित्सा शिविर में 2000+ मरीजों का उपचार। Over 2000 patients treated.',
        tag: 'Medical'
      },
      {
        date: 'Feb 4, 2026',
        title: 'गौ सेवा अभियान - Cow Protection Drive',
        excerpt: 'उत्तर प्रदेश में गौशालाओं के लिए चारा वितरण कार्यक्रम। Fodder distribution program.',
        tag: 'Gau Seva'
      },
      {
        date: 'Jan 31, 2026',
        title: 'शिक्षा सहायता - Education Support',
        excerpt: 'ग्रामीण क्षेत्रों में 500 छात्रों को निःशुल्क शिक्षा सामग्री वितरित। Free study materials distributed.',
        tag: 'Education'
      }
    ]
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pb-16 overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-orange-300 rounded-full opacity-20 blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-yellow-300 rounded-full opacity-20 blur-3xl" />
        
        <div className="relative z-10 w-full section-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            {/* Content */}
            <div className="space-y-6 text-center lg:text-left">
              <div className="inline-block px-4 py-2 bg-orange-100 rounded-full text-orange-700 text-sm font-medium animate-fade-in">
                Est. 1984 | Ayodhya
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold animate-slide-up">
                <span className="text-gradient hindi-text block">बजरंग दल</span>
                <span className="text-gray-800 block mt-2">Bajrang Dal</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-orange-600 font-semibold hindi-text animate-slide-up stagger-1">
                सेवा, सुरक्षा, संस्कार
              </p>
              
              <p className="text-gray-600 text-lg max-w-xl mx-auto lg:mx-0 animate-slide-up stagger-2">
                A powerful youth organization dedicated to the protection of Hindu culture, values, and society. 
                Established on October 8, 1984, in Ayodhya.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-slide-up stagger-3">
                <Link to="/history" className="btn-primary">
                  Explore Our Journey
                </Link>
                <Link 
                  to="/resources"
                  className="px-8 py-3 rounded-full font-semibold text-orange-600 border-2 border-orange-500 hover:bg-orange-50 transition-all duration-300"
                >
                  Our Activities
                </Link>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8 animate-slide-up stagger-4">
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600">5L+</div>
                  <div className="text-sm text-gray-600">Active Workers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600">938</div>
                  <div className="text-sm text-gray-600">Districts</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-orange-600">40+</div>
                  <div className="text-sm text-gray-600">Years</div>
                </div>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="relative flex justify-center lg:justify-end animate-scale-in stagger-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-400 to-yellow-400 rounded-full opacity-30 blur-3xl scale-110 animate-pulse-slow" />
                <img 
                  src="/hanuman-hero.png" 
                  alt="Lord Hanuman" 
                  className="relative z-10 w-full max-w-md lg:max-w-lg drop-shadow-2xl"
                />
                
                {/* Floating Badge */}
                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <Shield className="w-6 h-6 text-orange-600" />
                    </div>
                    <div>
                      <div className="font-bold text-gray-800">Service</div>
                      <div className="text-sm text-gray-500">Since 1984</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
          <ChevronDown className="w-8 h-8 text-orange-500" />
        </div>
      </section>

      {/* Notifications Section */}
      <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Latest <span className="text-gradient">Updates</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stay informed with our latest news, events, and activities
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-orange-50 hover:text-orange-600 border border-gray-200'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="text-sm">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notificationData[activeTab as keyof typeof notificationData].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 group cursor-pointer border border-gray-100 hover:border-orange-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date}
                  </span>
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    item.tag === 'Important' || item.tag === 'Medical' ? 'bg-red-100 text-red-700' :
                    item.tag === 'Achievement' || item.tag === 'Events' ? 'bg-green-100 text-green-700' :
                    item.tag === 'Expansion' || item.tag === 'Training' ? 'bg-blue-100 text-blue-700' :
                    item.tag === 'Education' || item.tag === 'Youth' ? 'bg-purple-100 text-purple-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {item.tag}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                  {item.title}
                </h3>
                
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {item.excerpt}
                </p>
                
                <button className="text-orange-600 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all">
                  Read More <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                </button>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link 
              to="/media"
              className="inline-block px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold hover:shadow-lg transition-all"
            >
              View All Updates
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Overview Section */}
      <section className="py-20 bg-white">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              What We Stand <span className="text-gradient">For</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Three pillars that define our mission and guide our actions
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'सेवा - Service',
                description: 'Dedicated to serving Hindu society through blood donation camps, disaster relief, and social welfare programs.',
                link: '/resources'
              },
              {
                icon: Shield,
                title: 'सुरक्षा - Protection',
                description: 'Safeguarding Hindu culture, values, and traditions from anti-social elements and threats.',
                link: '/about'
              },
              {
                icon: Heart,
                title: 'संस्कार - Ethics',
                description: 'Promoting traditional Hindu values, ethics, and cultural heritage among the youth.',
                link: '/resources'
              }
            ].map((pillar, index) => (
              <Link 
                key={index}
                to={pillar.link}
                className="group bg-gradient-to-br from-orange-50 to-white rounded-3xl shadow-lg p-8 card-hover border border-orange-100"
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <pillar.icon className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-800 mb-4">{pillar.title}</h3>
                <p className="text-gray-600">{pillar.description}</p>
                
                <div className="mt-6 text-orange-600 font-semibold flex items-center gap-2 group-hover:gap-4 transition-all">
                  Learn More <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
