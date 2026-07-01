import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQsPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      question: 'What is Bajrang Dal?',
      answer: 'Bajrang Dal is a youth organization established in 1984, dedicated to the service, protection, and cultural preservation of Hindu society. Named after Lord Hanuman (Bajrangbali), the organization works towards strengthening Hindu unity and safeguarding Hindu interests.'
    },
    {
      question: 'When and where was Bajrang Dal founded?',
      answer: 'Bajrang Dal was founded on October 8, 1984, in Ayodhya during the Shri Ram Janaki Rath Yatra. It was formed to provide security to the Rath Yatra when the government refused to do so.'
    },
    {
      question: 'What are the main objectives of Bajrang Dal?',
      answer: 'The main objectives are: 1) Service (सेवा) - Social welfare and community service, 2) Protection (सुरक्षा) - Safeguarding Hindu culture and society, 3) Cultural Values (संस्कार) - Promoting Hindu values and traditions among youth.'
    },
    {
      question: 'How can I join Bajrang Dal?',
      answer: 'You can join Bajrang Dal by contacting your nearest local unit or district coordinator. Visit our Contact Us page for details. Membership is open to all Hindu youth who believe in our values and are willing to work for the cause.'
    },
    {
      question: 'What activities does Bajrang Dal conduct?',
      answer: 'Bajrang Dal conducts various activities including: Weekly meetings (Saptahik Milan Kendra), Training camps (Shourya Prashikshan Varg), Blood donation camps, Disaster relief operations, Cultural programs, Educational support, Gau Raksha (cow protection), Temple protection, and awareness programs.'
    },
    {
      question: 'Is Bajrang Dal a political organization?',
      answer: 'No, Bajrang Dal is not a political organization. It is a cultural and social organization focused on youth empowerment, social service, and preservation of Hindu culture. It does not participate in electoral politics.'
    },
    {
      question: 'What is the organizational structure?',
      answer: 'Bajrang Dal has a well-organized hierarchical structure: National level (Central coordination), State level (State conveners), District level (938 districts), and Local level (5+ lakh active workers). This ensures efficient coordination across all levels.'
    },
    {
      question: 'What kind of training is provided?',
      answer: 'Training includes: Physical fitness and self-defense, Leadership development, Organizational skills, Cultural education, Public speaking, First aid and disaster management, and Character building programs.'
    },
    {
      question: 'How is Bajrang Dal funded?',
      answer: 'Bajrang Dal is funded through voluntary donations from well-wishers and supporters. The organization maintains complete transparency in its financial operations and all funds are used for social service and organizational activities.'
    },
    {
      question: 'What is the relationship with VHP?',
      answer: 'Bajrang Dal is the youth wing of Vishva Hindu Parishad (VHP). While maintaining its independent identity and functioning, it works in coordination with VHP for larger goals of Hindu society.'
    },
    {
      question: 'How many members does Bajrang Dal have?',
      answer: 'Bajrang Dal has over 5 lakh (500,000) active workers across India, spread over 938 districts. The organization has presence in all major cities and towns of the country.'
    },
    {
      question: 'What is the age group for membership?',
      answer: 'Bajrang Dal primarily focuses on youth, typically aged 16-40 years. However, there are programs and activities for different age groups including children (Balopasana Kendra) and senior citizens.'
    },
    {
      question: 'Does Bajrang Dal work only for Hindus?',
      answer: 'While Bajrang Dal focuses on Hindu cultural preservation, many of its social service activities like blood donation camps, disaster relief, and medical camps benefit all sections of society regardless of religion.'
    },
    {
      question: 'How can I contribute to Bajrang Dal activities?',
      answer: 'You can contribute by: Becoming an active member, Volunteering in activities, Donating to social service programs, Participating in training camps, Spreading awareness about cultural values, or Supporting local initiatives.'
    },
    {
      question: 'Where are Bajrang Dal offices located?',
      answer: 'Bajrang Dal has offices in all major cities across India. The headquarters is located at Sankat Mochan Hanuman Mandir Ashram, R.K. Puram, Sector 6, New Delhi – 110022. Contact details of state and district offices are available on our Presence page.'
    }
  ];

  return (
    <>
      {/* Hero Banner */}
      <section className="relative py-20 bg-gradient-to-br from-orange-600 to-orange-500 text-white overflow-hidden">
        <div className="relative section-padding max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl hindi-text">अक्सर पूछे जाने वाले प्रश्न</p>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20">
        <div className="section-padding max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <HelpCircle className="w-8 h-8 text-orange-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Have Questions? <span className="text-gradient">We're Here to Help</span>
            </h2>
            <p className="text-gray-600">
              Find answers to commonly asked questions about Bajrang Dal
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-orange-50 transition-colors"
                >
                  <span className="font-semibold text-gray-800 pr-4">{faq.question}</span>
                  <ChevronDown 
                    className={`w-5 h-5 text-orange-600 flex-shrink-0 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact CTA */}
          <div className="mt-12 text-center bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-3">
              Still Have Questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Feel free to reach out to us for any additional information
            </p>
            <a 
              href="/contact"
              className="inline-block px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold hover:shadow-lg transition-all"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
