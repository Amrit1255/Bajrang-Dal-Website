export default function HistoryPage() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{ backgroundImage: 'url(/ram-mandir.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }} />
        </div>
        
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 hindi-text">श्री राम जन्मभूमि</h1>
          <p className="text-xl">Shri Ram Janmabhumi - The Sacred Journey</p>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-b from-white to-orange-50">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-2 bg-orange-100 rounded-full text-orange-700 text-sm font-medium mb-4">
              Our Timeline
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
              Key <span className="text-gradient">Milestones</span>
            </h2>
            <p className="text-gray-600 mt-4">The journey of Bajrang Dal in service of Hindu society</p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-400 to-orange-600 md:-translate-x-1/2" />
            
            {/* Timeline Events */}
            {[
              {
                year: '1984',
                title: 'Establishment in Ayodhya',
                description: 'Bajrang Dal was formed during the Shri Ram Janaki Rath Yatra to protect the sacred journey.',
                hindi: 'अयोध्या में स्थापना',
                side: 'left'
              },
              {
                year: '1986',
                title: 'Expansion Across States',
                description: 'Youth across Bharat joined, forming units in multiple states.',
                hindi: 'राज्यों में विस्तार',
                side: 'right'
              },
              {
                year: '1990',
                title: 'Kar Seva Movement',
                description: 'Historic participation in the Ram Janmabhumi movement. Martyrs sacrificed their lives.',
                hindi: 'कारसेवा आंदोलन',
                side: 'left'
              },
              {
                year: '1992',
                title: 'Shourya Divas',
                description: 'A defining moment in Hindu awakening. The nation witnessed unprecedented unity.',
                hindi: 'शौर्य दिवस',
                side: 'right'
              },
              {
                year: '1993',
                title: 'All India Organization',
                description: 'Formal organizational structure established across all provinces.',
                hindi: 'अखिल भारतीय संगठन',
                side: 'left'
              },
              {
                year: '2019',
                title: 'Supreme Court Verdict',
                description: 'Landmark judgment paving the way for Ram Mandir construction.',
                hindi: 'सर्वोच्च न्यायालय का फैसला',
                side: 'right'
              },
              {
                year: '2024',
                title: 'Ram Mandir Inauguration',
                description: 'Historic consecration ceremony of Shri Ram Lalla in the new temple.',
                hindi: 'राम मंदिर प्राण प्रतिष्ठा',
                side: 'left'
              },
              {
                year: 'Today',
                title: 'Active Nationwide',
                description: 'Over 5 lakh active workers serving across 938 districts.',
                hindi: 'राष्ट्रव्यापी सक्रियता',
                side: 'right'
              }
            ].map((event, index) => (
              <div 
                key={index} 
                className={`relative flex items-center mb-12 ${
                  event.side === 'left' ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`ml-12 md:ml-0 md:w-5/12 ${
                  event.side === 'left' ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'
                }`}>
                  <div className="bg-white rounded-2xl shadow-lg p-6 card-hover">
                    <div className="text-3xl font-bold text-gradient mb-1">{event.year}</div>
                    <div className="text-lg font-semibold text-gray-800 hindi-text mb-1">{event.hindi}</div>
                    <div className="text-md font-medium text-orange-600 mb-2">{event.title}</div>
                    <p className="text-gray-600 text-sm">{event.description}</p>
                  </div>
                </div>
                
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-orange-500 rounded-full border-4 border-white shadow-lg md:-translate-x-1/2 z-10" />
                
                {/* Empty Space */}
                <div className="hidden md:block md:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ram Mandir Section */}
      <section className="py-20">
        <div className="section-padding max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl shadow-xl p-8 md:p-12">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 hindi-text">
                श्री राम मंदिर - एक सपना साकार
              </h2>
              <p className="text-xl text-orange-600">Shri Ram Mandir - A Dream Fulfilled</p>
            </div>
            
            <div className="prose prose-lg max-w-none text-gray-700 space-y-4">
              <p>
                The Ram Janmabhoomi movement has been one of the most significant cultural and spiritual movements 
                in modern Indian history. For centuries, Hindus believed that the birthplace of Lord Rama in Ayodhya 
                was marked by a temple that was demolished in the 16th century.
              </p>
              <p className="hindi-text">
                अयोध्या में श्री राम जन्मभूमि पर भव्य मंदिर का निर्माण हिन्दू समाज की सदियों पुरानी आस्था और 
                संघर्ष का प्रतीक है। इस आंदोलन में बजरंग दल ने महत्वपूर्ण भूमिका निभाई।
              </p>
              <p>
                Bajrang Dal played a crucial role in the Ram Janmabhumi movement, with countless workers dedicating  
                their lives to the cause. The organization provided security during yatras, participated in kar sevas, 
                and mobilized public support across the nation.
              </p>
              <p>
                The Supreme Court's historic verdict in 2019 and the subsequent consecration ceremony in 2024 marked 
                the culmination of this long journey. Today, the magnificent Ram Mandir stands as a testament to the 
                unwavering faith and determination of millions of Hindus.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
