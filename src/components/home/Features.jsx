import React from 'react';

const features = [
  {
    id: 1,
    title: 'Premium MS Timber Quality',
    description: 'Durable, strong, and industrial-grade wood for all your needs.',
    icon: (
      <svg className="w-7 h-7 text-[#0e6037]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'Fast & Safe Delivery',
    description: 'Reliable transport for bulk timber, firewood & heavy loads.',
    icon: (
      <svg className="w-7 h-7 text-[#0e6037]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3m-1 4a2 2 0 11-4 0 2 2 0 014 0zm-8 0a2 2 0 11-4 0 2 2 0 014 0zm5-4h2" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'Consistent Thickness',
    description: 'Laser-accurate cutting ensures smooth packing & construction use.',
    icon: (
      <svg className="w-7 h-7 text-[#0e6037]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    id: 4,
    title: 'Direct Coordination',
    description: 'Direct coordination with Salauddin G. Nedariya for exact orders.',
    icon: (
      <svg className="w-7 h-7 text-[#0e6037]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    )
  },
  {
    id: 5,
    title: '22+ Years Experience',
    description: 'Trusted MS Timber supplier across North Gujarat for years.',
    icon: (
      <svg className="w-7 h-7 text-[#0e6037]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    id: 6,
    title: 'Reliable Material Support',
    description: '100% stable, high-quality wood professionally cut every time.',
    icon: (
      <svg className="w-7 h-7 text-[#0e6037]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-[#fafdfc]">
      <div className="global-container">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#112635] mb-4">
            Why Choose Our MS Timber?
          </h2>
          <p className="text-gray-500 text-[17px] max-w-2xl mx-auto">
            Trusted, strong and precision-cut timber supply for every industrial need.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id} 
              className="bg-gradient-to-b from-[#edfff5] to-[#d4f8e3] rounded-3xl p-8 flex flex-col items-center text-center shadow-[0_8px_24px_rgba(0,0,0,0.03)] border border-[#c1ebd1]/30 transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Icon Container */}
              <div className="w-16 h-16 rounded-2xl bg-[#baeacf] flex items-center justify-center mb-6 shadow-sm">
                {feature.icon}
              </div>
              
              {/* Text Content */}
              <h3 className="text-xl font-bold text-[#112635] mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed text-[15px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
