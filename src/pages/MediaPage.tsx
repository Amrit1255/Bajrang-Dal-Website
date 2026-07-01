import { Newspaper, Video, FileText, ExternalLink } from 'lucide-react';

export default function MediaPage() {
  const pressReleases = [
    {
      title: 'Bajrang Dal Organizes Massive Blood Donation Camp',
      date: 'March 15, 2024',
      excerpt: 'Over 500 units of blood collected across multiple cities in nationwide campaign.',
      category: 'Press Release'
    },
    {
      title: 'Youth Training Program Successfully Concluded',
      date: 'March 10, 2024',
      excerpt: '1000+ young volunteers trained in leadership and social service.',
      category: 'News'
    },
    {
      title: 'Disaster Relief Operations in Flood-Affected Areas',
      date: 'February 28, 2024',
      excerpt: 'Bajrang Dal workers provide immediate relief to flood victims.',
      category: 'Press Release'
    },
    {
      title: 'Cultural Festival Celebrates Hindu Heritage',
      date: 'February 20, 2024',
      excerpt: 'Grand celebration of traditional arts, music, and dance forms.',
      category: 'Event'
    },
    {
      title: 'Gau Raksha Initiative Saves 100+ Cattle',
      date: 'February 15, 2024',
      excerpt: 'Successful operation prevents illegal cattle trafficking.',
      category: 'News'
    },
    {
      title: 'National Convention Draws Thousands',
      date: 'January 30, 2024',
      excerpt: 'Historic gathering of workers from across the nation.',
      category: 'Event'
    }
  ];

  const videos = [
    {
      title: 'Hanuman Jayanti Celebration 2024',
      thumbnail: '/gallery-1.jpg',
      duration: '12:45'
    },
    {
      title: 'Blood Donation Camp Highlights',
      thumbnail: '/gallery-2.jpg',
      duration: '8:30'
    },
    {
      title: 'Youth Training Program',
      thumbnail: '/gallery-3.jpg',
      duration: '15:20'
    },
    {
      title: 'Cultural Festival Documentary',
      thumbnail: '/gallery-4.jpg',
      duration: '22:15'
    }
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">मीडिया केंद्र</h1>
          <p className="text-xl">Media Center - News, Press Releases & Updates</p>
        </div>
      </section>

      {/* Press Releases */}
      <section className="py-20">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Latest <span className="text-gradient">News</span>
              </h2>
              <p className="text-gray-600">Recent updates and press releases</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pressReleases.map((article, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="inline-block px-3 py-1 bg-orange-100 rounded-full text-orange-700 text-xs font-medium">
                    {article.category}
                  </span>
                  <Newspaper className="w-5 h-5 text-gray-400 group-hover:text-orange-500 transition-colors" />
                </div>
                
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">{article.excerpt}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{article.date}</span>
                  <ExternalLink className="w-4 h-4 text-orange-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Videos Section */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                Video <span className="text-gradient">Gallery</span>
              </h2>
              <p className="text-gray-600">Watch our activities and events</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((video, index) => (
              <div 
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-all"
              >
                <div className="relative">
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Video className="w-8 h-8 text-orange-600" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 text-white text-xs rounded">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 group-hover:text-orange-600 transition-colors">
                    {video.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section className="py-20">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              <span className="text-gradient">Publications</span>
            </h2>
            <p className="text-gray-600">Download our magazines, newsletters and reports</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Monthly Newsletter', description: 'March 2024 Edition', size: '2.5 MB' },
              { title: 'Annual Report 2023', description: 'Yearly Activities Summary', size: '5.2 MB' },
              { title: 'Training Manual', description: 'For New Karyakartas', size: '3.8 MB' },
            ].map((publication, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{publication.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{publication.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{publication.size}</span>
                  <button className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium">
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
