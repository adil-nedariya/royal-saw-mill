import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#f0f6fa] pt-16 pb-8 border-t border-[#e2edf5]">
      <div className="global-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          
          {/* Column 1: Brand & About */}
          <div className="flex flex-col">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100 shrink-0">
                {/* SVG Logo approximating the 'MS' monogram */}
                <svg className="w-8 h-8 text-primary" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 30V14L15 22L20 14V30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M26 12C21.5 12 21.5 20 26 20C30.5 20 30.5 28 26 28C21.5 28 21.5 24 21.5 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
                </svg>
              </div>
              <div>
                <h2 className="text-xl font-bold text-dark">MS Timber Mart</h2>
                <p className="text-sm text-gray-500">Premium Timber Solutions</p>
              </div>
            </div>
            <p className="text-gray-600 leading-relaxed max-w-sm">
              Fire Wooden, Wooden Packing Sizes, Wooden Pallet Sizes — Quality timber solutions across North Gujarat.
            </p>
          </div>

          {/* Column 2: Contact Info */}
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-dark mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-gray-600">
                <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>Salauddin G. Nedariya: 98251 70514</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>Samiruddin G. Nedariya: 99096 50652</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600">
                <svg className="w-5 h-5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <span>Mohsin S. Nedariya: 88909 76806</span>
              </div>
              <div className="flex items-start gap-3 text-gray-600 pt-2">
                <svg className="w-6 h-6 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span className="leading-relaxed">
                  Bh. Shiv Shakti Hotel,<br />
                  Mahedipura Patiya, Chhapi Highway,<br />
                  Ta. Vadgam, Dist. B.K (N.Gujarat) –<br />
                  385210
                </span>
              </div>
            </div>
          </div>

          {/* Column 3: Our Services */}
          <div className="flex flex-col">
            <h3 className="text-lg font-bold text-dark mb-6">Our Services</h3>
            <ul className="space-y-4 text-gray-600">
              <li>
                <a href="#" className="hover:text-primary transition-colors">Fire Wooden Supply</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">Wooden Packing Sizes</a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">Wooden Pallet Sizes</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-gray-200/80 flex flex-col md:flex-row items-center justify-center">
          <p className="text-gray-500 text-sm text-center">
            © 2026 MS Timber Mart • All rights reserved
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
