import React from 'react';

const Navbar = () => {
  return (
    <div className="absolute top-6 left-0 w-full z-50 px-4 md:px-8">
      <nav className="max-w-[1250px] mx-auto bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.06)] rounded-full py-3.5 px-6 md:px-8 font-sans">
        <div className="flex justify-between items-center">
          {/* Left Section: Logo & GST Info */}
          <div className="flex items-center gap-4 md:gap-5">
            <div className="flex items-center justify-center">
              <div className="w-[42px] h-[42px] rounded-full bg-white border-[2px] border-primary flex items-center justify-center text-primary font-extrabold text-[20px] tracking-tight">
                <span className="logo-text">M</span>
              </div>
            </div>
            <div className="hidden md:flex items-center text-gray-700 text-[14px] font-medium tracking-wide">
              <span>GST - 24ADTPN8645GIZ0</span>
            </div>
          </div>
          
          {/* Center Section: Navigation Links */}
          <ul className="hidden lg:flex items-center gap-10 list-none m-0 p-0 ml-10">
            <li className="relative">
              <a href="#home" className="no-underline text-primary text-[15.5px] font-bold pb-1.5">
                Home
              </a>
              {/* Active underline */}
              <div className="absolute -bottom-1 left-0 w-full h-[3px] bg-primary rounded-t-md"></div>
            </li>
            <li><a href="#services" className="no-underline text-[#132822] text-[15.5px] font-medium hover:text-primary transition-colors">Services</a></li>
            <li><a href="#about" className="no-underline text-[#132822] text-[15.5px] font-medium hover:text-primary transition-colors">About</a></li>
            <li><a href="#contact" className="no-underline text-[#132822] text-[15.5px] font-medium hover:text-primary transition-colors">Contact</a></li>
          </ul>

          {/* Right Section: Call Button */}
          <div>
            <button className="flex items-center gap-2 bg-primary text-white border-none py-[11px] px-7 rounded-full text-[15.5px] font-bold cursor-pointer transition-all duration-300 hover:bg-primary-hover shadow-md shadow-primary/20 hover:-translate-y-[1px]">
              <svg className="w-[18px] h-[18px]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call Now
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
