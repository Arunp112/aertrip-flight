import React, { useState } from 'react';

const Visa = () => {
  const [selectedCountry, setSelectedCountry] = useState(null);

  const visaData = [
    {
      id: 1,
      country: 'India',
      flag: '🇮🇳',
      visaTypes: ['Tourist (30 days)', 'Business (90 days)', 'Student (1 year)'],
      processingDays: '5-7',
      fee: 1500,
      requirements: 3,
      documents: ['Passport', 'Photo', 'Bank Statement'],
    },
    {
      id: 2,
      country: 'USA',
      flag: '🇺🇸',
      visaTypes: ['Tourist (B1/B2)', 'Business (L1)', 'Student (F1)'],
      processingDays: '15-21',
      fee: 15000,
      requirements: 8,
      documents: ['Passport', 'I-20', 'Bank Statement', 'Interview'],
    },
    {
      id: 3,
      country: 'Thailand',
      flag: '🇹🇭',
      visaTypes: ['Tourist (30 days)', 'Long-term (1 year)', 'Education'],
      processingDays: '3-5',
      fee: 2000,
      requirements: 2,
      documents: ['Passport', 'Photo'],
    },
    {
      id: 4,
      country: 'Singapore',
      flag: '🇸🇬',
      visaTypes: ['Tourist (30 days)', 'Work Pass', 'Student'],
      processingDays: '5-10',
      fee: 5000,
      requirements: 4,
      documents: ['Passport', 'Offer Letter', 'Bank Statement', 'Medical'],
    },
    {
      id: 5,
      country: 'Australia',
      flag: '🇦🇺',
      visaTypes: ['Tourist (3 months)', 'Work (1-2 years)', 'Student'],
      processingDays: '10-15',
      fee: 8000,
      requirements: 6,
      documents: ['Passport', 'Offer Letter', 'Bank Statement', 'Medical'],
    },
    {
      id: 6,
      country: 'Canada',
      flag: '🇨🇦',
      visaTypes: ['Tourist (6 months)', 'Work (2 years)', 'Student'],
      processingDays: '20-25',
      fee: 12000,
      requirements: 7,
      documents: ['Passport', 'Offer Letter', 'Medical', 'Interview'],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold">🛂 Visa Information & Services</h1>
          <p className="mt-2 text-red-100">Get visa information for your dream destination</p>
        </div>
      </div>

      {/* Visa Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visaData.map(visa => (
            <div
              key={visa.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:scale-105"
              onClick={() => setSelectedCountry(selectedCountry?.id === visa.id ? null : visa)}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-red-400 to-pink-500 p-6 text-white">
                <div className="text-5xl mb-3">{visa.flag}</div>
                <h3 className="text-2xl font-bold">{visa.country}</h3>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Processing Time & Fee */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 font-semibold">Processing Time</p>
                    <p className="text-lg font-bold text-blue-600">{visa.processingDays} days</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-600 font-semibold">Fee</p>
                    <p className="text-lg font-bold text-green-600">₹{visa.fee.toLocaleString()}</p>
                  </div>
                </div>

                {/* Visa Types */}
                <div>
                  <p className="text-sm font-semibold text-gray-700 mb-2">Visa Types:</p>
                  <ul className="space-y-1">
                    {visa.visaTypes.map((type, idx) => (
                      <li key={idx} className="text-sm text-gray-600">✓ {type}</li>
                    ))}
                  </ul>
                </div>

                {/* Requirements Count */}
                <div className="bg-yellow-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600 font-semibold">Documents Required</p>
                  <p className="text-lg font-bold text-yellow-600">{visa.requirements} documents</p>
                </div>

                {/* Action Button */}
                <button className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold hover:bg-red-700 transition">
                  Learn More
                </button>
              </div>

              {/* Expanded Details */}
              {selectedCountry?.id === visa.id && (
                <div className="bg-gray-50 p-4 border-t border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-3">Documents Required:</h4>
                  <ul className="space-y-2">
                    {visa.documents.map((doc, idx) => (
                      <li key={idx} className="text-sm text-gray-700 flex items-center gap-2">
                        <span className="text-green-500">✓</span> {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '📋', title: 'Document Verification', desc: 'Expert review of all documents' },
              { icon: '🤝', title: 'Visa Consultation', desc: '1-on-1 consultation with experts' },
              { icon: '⚡', title: 'Fast Processing', desc: 'Quick turnaround on visa applications' },
            ].map((service, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visa;
