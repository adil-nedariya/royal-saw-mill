import React, { useState } from 'react';

const Contact = () => {
  const [requirement, setRequirement] = useState('');

  return (
    <section className="py-20 bg-[#fafdfc]">
      <div className="global-container">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#112635] mb-4">
            Get a Quote
          </h2>
          <p className="text-gray-500 text-[17px] max-w-2xl mx-auto">
            Share your requirement and get a quick response
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Form Section (Left, 2/3 width) */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#c1ebd1]/50">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Full Name *" 
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]"
                    required
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone no *" 
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]"
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="relative">
                  <select 
                    value={requirement}
                    onChange={(e) => setRequirement(e.target.value)}
                    className={`w-full px-4 py-3.5 rounded-xl border focus:outline-none focus:ring-1 transition-colors text-gray-500 text-[15px] appearance-none bg-white ${
                      requirement === 'packing' ? 'border-[#0fa3b1] border-2 focus:ring-[#0fa3b1]' : 'border-gray-200 focus:border-[#0fa3b1] focus:ring-[#0fa3b1]'
                    }`}
                  >
                    <option value="">Select Requirement</option>
                    <option value="firewood">Fire Wood</option>
                    <option value="packing">Wooden Packing Size</option>
                    <option value="saw-cutting">Saw Cutting</option>
                    <option value="other">Other</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                    <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                
                <div className="w-full">
                  {requirement === 'packing' ? (
                    <div className="flex flex-col gap-3">
                      <div className="grid grid-cols-3 gap-2">
                        <input type="text" placeholder="Width" className="w-full px-3 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]" />
                        <input type="text" placeholder="Thick" className="w-full px-3 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]" />
                        <input type="text" placeholder="Length" className="w-full px-3 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]" />
                      </div>
                      <div className="flex gap-2">
                        <input type="text" placeholder="Enter quantity" className="flex-1 px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]" />
                        <div className="px-6 flex items-center justify-center bg-[#edfff5] text-[#0e6037] font-bold rounded-xl border border-[#c1ebd1]/50 text-[15px]">
                          pcs
                        </div>
                      </div>
                    </div>
                  ) : requirement === 'firewood' ? (
                    <div className="flex gap-2">
                      <input type="text" placeholder="e.g. 2.5" className="flex-1 px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]" />
                      <div className="px-6 flex items-center justify-center bg-[#edfff5] text-[#0e6037] font-bold rounded-xl border border-[#c1ebd1]/50 text-[15px]">
                        tons
                      </div>
                    </div>
                  ) : (
                    <input 
                      type="text" 
                      placeholder="Quantity" 
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px]"
                    />
                  )}
                </div>
              </div>

              <div>
                <textarea 
                  placeholder="Extra details (location, wood type, deadline...)" 
                  rows="5"
                  className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#0fa3b1] focus:ring-1 focus:ring-[#0fa3b1] transition-colors placeholder-gray-400 text-[15px] resize-none"
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full py-4 rounded-xl bg-[#9ca3af] hover:bg-[#8b929d] text-white font-bold text-[16px] transition-colors flex justify-center items-center gap-2"
              >
                Send on WhatsApp
              </button>
            </form>
          </div>

          {/* Contact Details & Map Section (Right, 1/3 width) */}
          <div className="lg:col-span-1 flex flex-col gap-6">
            
            {/* Contact Details Card */}
            <div className="bg-white rounded-3xl p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#0fa3b1]/30 relative overflow-hidden">
              <h3 className="text-xl font-bold text-[#112635] mb-5">MS Timber Mart</h3>
              
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 min-w-[20px]">
                    <svg className="w-5 h-5 text-[#0fa3b1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 text-[14px] leading-relaxed">
                    Bh. Shiv Shakti Hotel, Mahedipura Patiya,<br/>
                    Chhapi Highway, Ta. Vadgam,<br/>
                    Dist. B.K (N. Gujarat) - 385210
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <div className="mt-0.5 min-w-[20px]">
                    <svg className="w-5 h-5 text-[#0fa3b1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div className="text-[14px] space-y-2">
                    <p className="text-gray-600">
                      Salauddin G. Nedariya — <span className="text-[#0fa3b1] font-semibold">+91 98251 70514</span>
                    </p>
                    <p className="text-gray-600">
                      Samiruddin G. Nedariya — <span className="text-[#0fa3b1] font-semibold">+91 99096 50652</span>
                    </p>
                    <p className="text-gray-600">
                      Mohsin S. Nedariya — <span className="text-[#0fa3b1] font-semibold">+91 88909 76806</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 pt-1">
                  <div className="mt-0.5 min-w-[20px]">
                    <svg className="w-5 h-5 text-[#0fa3b1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-600 text-[14px]">
                    Mon - Wed, Fri - Sat: 9:00 AM - 6:30 PM (Closed on Thursday)
                  </p>
                </div>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-[#0fa3b1]/10 flex flex-col">
              <div className="p-4 flex items-center justify-between border-b border-gray-50">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4 text-[#0fa3b1]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h4 className="font-bold text-[#112635] text-[15px]">MS Timber Mart</h4>
                </div>
                <a href="#" className="text-[#0fa3b1] text-[13px] font-medium flex items-center gap-1 hover:underline">
                  View on Maps
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
              
              <div className="h-[200px] w-full bg-gray-100 relative">
                <img 
                  src="/images/map_placeholder_1786553392729.png" 
                  alt="MS Timber Mart Location on Google Maps" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>

              <div className="p-4 bg-white border-t border-gray-50">
                <h5 className="font-bold text-gray-800 text-[14px] mb-1">MS Timber Mart</h5>
                <p className="text-gray-500 text-[12px] leading-relaxed">
                  Bh. Shiv Shakti Hotel, Mahedipura Patiya<br/>
                  Chhapi Highway, Ta. Vadgam<br/>
                  Dist. B.K (N. Gujarat) - 385210
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
