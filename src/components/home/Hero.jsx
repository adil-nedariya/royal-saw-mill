import React from 'react';

const Hero = () => {
  return (
    <section 
      className="relative w-full flex flex-col items-center justify-start pt-40 pb-32 lg:pb-48 bg-cover bg-center"
      style={{ backgroundImage: `url('/images/herobg.png')` }}
    >
      {/* Strong radial gradient overlay for text readability against complex background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/95 via-white/50 to-black/20"></div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-[1000px] mx-auto w-full">
        
        {/* Top Badge */}
        <div className="inline-flex items-center justify-center px-7 py-2.5 mb-8 rounded-full bg-primary text-white text-[15px] font-bold tracking-wide shadow-md shadow-primary/20">
          Premium Timber Solutions
        </div>
        
        {/* Headline */}
        <h1 className="text-[3.5rem] sm:text-[4.5rem] lg:text-[5.5rem] font-extrabold text-dark leading-[1.05] mb-6 tracking-tight">
          High-Quality Timber,<br />
          <span className="text-primary">Cutting & Packing</span><br />
          Services You Can Trust
        </h1>
        
        {/* Tree Divider */}
        <div className="flex justify-center mb-6 text-primary">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L17.5 11H15L20.5 20H3.5L9 11H6.5L12 2Z" />
            <rect x="10.5" y="20" width="3" height="4" />
          </svg>
        </div>
        
        {/* Subtitle */}
        <p className="text-gray-700 font-medium text-[17px] sm:text-[19px] mb-10 leading-relaxed max-w-3xl mx-auto">
          We supply premium <span className="font-bold text-primary">Fire Wood</span>, custom Wooden Packing Boxes,
          Wooden Pallets, and precision Timber Cutting.<br className="hidden md:block" />
          Guaranteed quality, affordable rates, and timely delivery across North Gujarat.
        </p>
        
        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href="#services" className="px-9 py-4 rounded-full bg-primary text-white font-bold text-[16px] flex items-center gap-2 hover:bg-primary-hover transition-all duration-300 shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5">
            Explore Services
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a href="#contact" className="px-9 py-4 rounded-full bg-white border border-primary text-primary font-bold text-[16px] flex items-center gap-2 hover:bg-primary/5 transition-all duration-300 shadow-md">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            Call Us Now
          </a>
        </div>
      </div>

      {/* Floating Features Bar - Pushed to the bottom */}
      <div className="absolute bottom-0 translate-y-1/2 left-0 w-full px-4 flex justify-center z-20">
        <div className="w-full max-w-[1250px] bg-white rounded-[2.5rem] shadow-[0_15px_50px_rgba(0,0,0,0.06)] py-8 px-6 md:px-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
          
          {/* Feature 1 */}
          <div className="flex items-center gap-5 lg:justify-center pt-4 sm:pt-0 pl-4 sm:pl-0">
            <div className="w-[60px] h-[60px] rounded-full bg-[#f0f9f6] flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-dark text-[15.5px] mb-1">Premium Quality</h4>
              <p className="text-gray-500 text-[13.5px] leading-snug">Best quality timber<br/>guaranteed</p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex items-center gap-5 lg:justify-center pt-4 sm:pt-0 sm:pl-8">
            <div className="w-[60px] h-[60px] rounded-full bg-[#f0f9f6] flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3m-1 4a2 2 0 11-4 0 2 2 0 014 0zm-8 0a2 2 0 11-4 0 2 2 0 014 0zm5-4h2" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-dark text-[15.5px] mb-1">Timely Delivery</h4>
              <p className="text-gray-500 text-[13.5px] leading-snug">On-time delivery<br/>across Gujarat</p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex items-center gap-5 lg:justify-center pt-4 sm:pt-0 sm:pl-8">
            <div className="w-[60px] h-[60px] rounded-full bg-[#f0f9f6] flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-dark text-[15.5px] mb-1">Affordable Rates</h4>
              <p className="text-gray-500 text-[13.5px] leading-snug">Competitive pricing<br/>always</p>
            </div>
          </div>

          {/* Feature 4 */}
          <div className="flex items-center gap-5 lg:justify-center pt-4 sm:pt-0 sm:pl-8">
            <div className="w-[60px] h-[60px] rounded-full bg-[#f0f9f6] flex items-center justify-center shrink-0">
              <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </div>
            <div>
              <h4 className="font-bold text-dark text-[15.5px] mb-1">Customer Support</h4>
              <p className="text-gray-500 text-[13.5px] leading-snug">We're here to<br/>help you</p>
            </div>
          </div>

        </div>

        {/* Scroll Down Arrow positioned under the features bar */}
        <div className="absolute -bottom-[20px] left-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default Hero;
