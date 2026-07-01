export default function GalleryPage() {
  const galleries = [
    {
      category: 'Events & Celebrations',
      images: [
        { src: '/gallery-1.jpg', title: 'Hanuman Jayanti Celebration', desc: 'Annual celebration across India' },
        { src: '/gallery-2.jpg', title: 'Akhand Bharat Diwas', desc: 'Remembering partition horrors' },
        { src: '/gallery-3.jpg', title: 'National Convention', desc: 'Workers gathering in Delhi' },
        { src: '/gallery-4.jpg', title: 'Cultural Program', desc: 'Traditional dance performance' }
      ]
    },
    {
      category: 'Service Activities',
      images: [
        { src: '/gallery-5.jpg', title: 'Blood Donation Camp', desc: 'Service to humanity' },
        { src: '/gallery-6.jpg', title: 'Disaster Relief', desc: 'Flood relief operations' },
        { src: '/gallery-1.jpg', title: 'Food Distribution', desc: 'Serving the needy' },
        { src: '/gallery-2.jpg', title: 'Medical Camp', desc: 'Free health checkup' }
      ]
    },
    {
      category: 'Training & Development',
      images: [
        { src: '/gallery-3.jpg', title: 'Training Camp', desc: 'Leadership development program' },
        { src: '/gallery-4.jpg', title: 'Yoga Session', desc: 'Physical fitness training' },
        { src: '/gallery-5.jpg', title: 'Workshop', desc: 'Organizational skills development' },
        { src: '/gallery-6.jpg', title: 'Seminar', desc: 'Cultural awareness program' }
      ]
    },
    {
      category: 'Religious Programs',
      images: [
        { src: '/gallery-1.jpg', title: 'Temple Visit', desc: 'Spiritual gathering' },
        { src: '/gallery-2.jpg', title: 'Ram Navami', desc: 'Birth celebration of Lord Rama' },
        { src: '/gallery-3.jpg', title: 'Puja Ceremony', desc: 'Religious rituals' },
        { src: '/gallery-4.jpg', title: 'Bhajan Sandhya', desc: 'Devotional singing evening' }
      ]
    }
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">गैलरी</h1>
          <p className="text-xl">Photo Gallery - Capturing Moments of Service & Unity</p>
        </div>
      </section>

      {/* Gallery Sections */}
      {galleries.map((gallery, galleryIndex) => (
        <section key={galleryIndex} className={`py-20 ${galleryIndex % 2 === 0 ? 'bg-white' : 'bg-gradient-to-b from-orange-50 to-white'}`}>
          <div className="section-padding max-w-7xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
                {gallery.category.split('&')[0]} <span className="text-gradient">{gallery.category.split('&')[1] || ''}</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full" />
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {gallery.images.map((image, index) => (
                <div 
                  key={index}
                  className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer"
                >
                  <img 
                    src={image.src} 
                    alt={image.title}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="font-semibold mb-1">{image.title}</div>
                      <div className="text-sm text-gray-300">{image.desc}</div>
                    </div>
                  </div>
                  
                  {/* Hover Overlay Effect */}
                  <div className="absolute inset-0 border-2 border-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white">
        <div className="section-padding max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Be Part of Our Journey
          </h2>
          <p className="text-xl mb-8 text-orange-100">
            Join us in our mission to serve and protect Hindu culture
          </p>
          <button className="px-8 py-4 bg-white text-orange-600 rounded-full font-semibold hover:bg-orange-50 transition-all duration-300 text-lg">
            Join Bajrang Dal
          </button>
        </div>
      </section>
    </>
  );
}
