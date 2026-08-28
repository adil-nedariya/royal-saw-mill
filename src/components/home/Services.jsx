import React from 'react';

const services = [
  {
    id: 1,
    title: 'Fire Wood Supply',
    description: 'Seasoned fire wood for hotels, factories and brick kilns. Bulk orders available.',
    image: '/images/firewood_1786552827253.png',
    icon: (
      <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    )
  },
  {
    id: 2,
    title: 'Custom Packing Sizes',
    description: 'Timber cut-to-size for crates, pallets & packing. Accurate thickness & smooth finish.',
    image: '/images/custom_packing_1786552841657.png',
    icon: (
      <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
      </svg>
    )
  },
  {
    id: 3,
    title: 'Saw Cutting',
    description: 'On-demand cutting with fast turnaround and consistent precision.',
    image: '/images/saw_cutting_1786552856600.png',
    icon: (
      <svg className="w-5 h-5 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243zm8.486-8.486a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
      </svg>
    )
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-[#f4fbfa]">
      <div className="global-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 relative inline-block">
            Our Services
            {/* Simple underline using pseudo-element styling can be handled via CSS or absolute div */}
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-16 h-1 bg-secondary rounded-full"></div>
          </h2>
          <p className="text-gray-600 text-base md:text-lg mt-4">
            Complete end-to-end timber and wood processing solutions
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-white rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 group hover:-translate-y-1"
            >
              {/* Image Container */}
              <div className="relative h-[220px] overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Floating Icon */}
                <div className="absolute top-4 left-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-secondary">
                  {service.icon}
                </div>
              </div>
              
              {/* Content Container */}
              <div className="p-7">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
