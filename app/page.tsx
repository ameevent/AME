'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Bebas_Neue, Inter } from 'next/font/google';
import MalaysiaMap from '@/components/MalaysiaMap';
import nationwideBg from '@/asset/DSC01279.jpg';
import contactBg from '@/asset/DSC01203.jpg';
import heroBg from '@/asset/DSC01558.jpg';
import pastClientsBg from '@/asset/DSC01226.jpg';

// Import client logos safely matching exact filenames
import aseanLogo from '@/asset/client logo/asean-seeklogo.png';
import averyLogo from '@/asset/client logo/Avery_Dennison_Logo.svg';
import idGqVzLogo from '@/asset/client logo/id_gqVzS7r_logos.png';
import idPclLogo from '@/asset/client logo/idPcI-5vi8_logos.png';
import lhdnmLogo from '@/asset/client logo/lhdnm-seeklogo.png';
import petraLogo from '@/asset/client logo/logo-petra2.png';
import mcebLogo from '@/asset/client logo/malaysia-convention-exhibition-bureau-seeklogo-2.svg';
import slbLogo from '@/asset/client logo/SLB_Logo_2022.svg';
import toyotaLogo from '@/asset/client logo/Toyota.svg';
import worldfishLogo from '@/asset/client logo/worldfish-seeklogo.svg';
import yahooLogo from '@/asset/client logo/Yahoo!_(2019).svg';

const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'] });
const inter = Inter({ subsets: ['latin'] });

export default function Home() {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    eventDate: '',
    eventCategory: 'Corporate Convention',
    budgetRange: 'RM 15,000 - RM 30,000',
    details: '',
  });

  const clientLogos = [
    { src: aseanLogo, alt: 'ASEAN Logo' },
    { src: averyLogo, alt: 'Avery Dennison Logo' },
    { src: idGqVzLogo, alt: 'Client Partner Logo' },
    { src: idPclLogo, alt: 'Client Partner Logo' },
    { src: lhdnmLogo, alt: 'LHDNM Logo' },
    { src: petraLogo, alt: 'Petra Logo' },
    { src: mcebLogo, alt: 'Malaysia Convention & Exhibition Bureau Logo' },
    { src: slbLogo, alt: 'SLB Logo' },
    { src: toyotaLogo, alt: 'Toyota Logo' },
    { src: worldfishLogo, alt: 'WorldFish Logo' },
    { src: yahooLogo, alt: 'Yahoo Logo' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Safe structured WhatsApp message dispatch system
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const phoneNumber = '601116407047'; 
    
    // Fully URL encoded text to prevent ampersand cutting and character encoding distortion
    const structuredMessage = 
  `*NEW QUOTATION %26 CONSULTATION REQUEST*%0A` +
  `------------------------------------------%0A%0A` +
  `*CLIENT DETAILS*%0A` +
  `• *Name:* ${encodeURIComponent(formData.fullName)}%0A` +
  `• *Phone:* ${encodeURIComponent(formData.phone)}%0A` +
  `• *Email:* ${encodeURIComponent(formData.email)}%0A%0A` +
  `*EVENT SPECIFICATIONS*%0A` +
  `• *Category:* ${encodeURIComponent(formData.eventCategory)}%0A` +
  `• *Target Date:* ${encodeURIComponent(formData.eventDate || 'Not specified')}%0A` +
  `• *Estimated Budget:* ${encodeURIComponent(formData.budgetRange)}%0A%0A` +
  `*ADDITIONAL REQUIREMENTS %26 DETAILS*%0A` +
  `"${encodeURIComponent(formData.details || 'No additional details provided.')}"%0A%0A` +
  `------------------------------------------%0A` +
  `_Sent from AME Events Portal Website Submission_`;

  window.open(`https://wa.me/${phoneNumber}?text=${structuredMessage}`, '_blank');
  };

  const handleScrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className={`w-full flex flex-col bg-black ${inter.className}`}>

      {/* 1. Hero / About Section */}
      <section
        className="min-h-[700px] w-full relative flex flex-col items-center justify-center text-center px-6 sm:px-12 py-20 bg-cover bg-center"
        style={{ backgroundImage: `url('${heroBg.src}')` }}
      >
        <div className="absolute inset-0 bg-[#092236]/[0.82] z-0"></div>

        <div className="z-10 max-w-4xl mx-auto flex flex-col items-center justify-center">
          <div className="mb-8 drop-shadow-2xl">
            <Image
              src="/AME-logo.png"
              alt="AME Events Logo"
              width={200}
              height={200}
              className="object-contain w-[190px] h-[190px]"
              priority
            />
          </div>

          <h1 className={`${bebas.className} text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white uppercase tracking-wide leading-[1.15] sm:leading-none mb-6`}>
            <span className="text-[#FF9100]">We Are</span> Malaysia's Premier{' '}
            <br className="hidden sm:block" />
            Event Management Company
          </h1>
          
          <p className="text-gray-200 max-w-3xl text-sm sm:text-base md:text-lg leading-relaxed mb-8">
            From Penang to every corner of the country, AME Events delivers end-to-end, high-impact experiences for conferences, private events, and weddings. Whether it's an intimate VIP boardroom or a large-format hall scaling to 2,000+ attendees, we back our nationwide coverage with uncompromising quality and absolute technical precision.
          </p>
          <a href="/services" className="text-[#FF9100] text-lg sm:text-xl font-semibold hover:opacity-80 transition-opacity">
            Our Service &gt;
          </a>
        </div>
      </section>

      {/* 2. Past Clients Section */}
      <section
        className="min-h-[700px] w-full relative flex items-center px-6 sm:px-12 lg:px-24 py-16 lg:py-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${pastClientsBg.src}')` }}
      >
        <div className="absolute inset-0 bg-[#092236]/[0.82] z-0"></div>

        <div className="z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="flex flex-col items-start text-left">
            <h2 className={`${bebas.className} text-5xl sm:text-6xl lg:text-7xl text-white uppercase leading-none mb-6 tracking-wide`}>
              Discover Our <span className="text-[#FF9100]">Satisfied<br />Past Clients</span>
            </h2>
            <p className="text-gray-200 mb-8 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg">
              From high-stakes leadership summits and corporate award dinners to high-energy product launches, we bring technical precision to the organizations that shape the nation. Discover why companies nationwide rely on our single point of accountability for their large-scale productions.
            </p>
            <button 
              onClick={handleScrollToContact}
              className="bg-[#FF9100] text-black px-8 py-3 sm:py-4 font-bold rounded-sm hover:opacity-90 transition-opacity uppercase text-sm tracking-wider"
            >
              Partner With Us
            </button>
          </div>

          <div className="bg-[#092236]/30 border border-white/5 backdrop-blur-sm w-full min-h-[300px] sm:min-h-[400px] grid grid-cols-3 sm:grid-cols-4 gap-4 p-6 items-center justify-items-center rounded-md shadow-2xl z-10 relative">
            {clientLogos.map((logo, index) => (
              <div key={index} className="w-full max-w-[100px] aspect-video relative flex items-center justify-center transition-transform duration-300 hover:scale-110">
                <img 
                  src={logo.src.src} 
                  alt={logo.alt} 
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Scale & Locations Section */}
      <section
        className="min-h-[700px] w-full relative flex items-center px-6 sm:px-12 lg:px-24 py-16 bg-cover bg-center"
        style={{ backgroundImage: `url('${nationwideBg.src}')` }}
      >
        <div className="absolute inset-0 bg-[#092236]/[0.82] z-0"></div>
        <div className="z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative w-full h-[350px] sm:h-[450px] lg:h-[600px] order-2 lg:order-1 z-10">
            <MalaysiaMap />
          </div>
          <div className="flex flex-col items-start lg:items-end text-left lg:text-right order-1 lg:order-2">
            <h2 className={`${bebas.className} text-4xl sm:text-5xl lg:text-6xl uppercase leading-none mb-4 tracking-wide`}>
              <span className="text-[#FF9100]">Nationwide Scale.</span><br />
              <span className="text-white">Not Only In Penang.</span>
            </h2>
            <p className="text-gray-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-lg">
              Powered by our main headquarters in Penang and our branch in Kuala Lumpur, AME Events delivers end-to-end production precision across the entire country. From corporate summits to grand halls, our integrated technical teams deploy seamlessly nationwide.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Contact Us / Lead Consultation Form Section */}
      <section
        id="contact"
        className="min-h-[600px] w-full relative flex items-center px-6 sm:px-12 lg:px-24 py-20 bg-cover bg-center"
        style={{ backgroundImage: `url('${contactBg.src}')` }}
      >
        <div className="absolute inset-0 bg-[#092236]/[0.85] z-0"></div>
        <div className="z-10 w-full max-w-5xl mx-auto flex flex-col items-center">
          
          <div className="text-center mb-10">
            <h2 className={`${bebas.className} text-5xl sm:text-6xl text-white uppercase mb-2 tracking-wide`}>
              Request Quotation & <span className="text-[#FF9100]">Consultation</span>
            </h2>
            <p className="text-gray-300 max-w-xl text-xs sm:text-sm uppercase tracking-wider">
              Fill in your event specs for an expedited estimate
            </p>
          </div>

          <div className="w-full relative bg-[#092236]/60 p-6 sm:p-10 rounded-md border border-gray-600/40 backdrop-blur-md shadow-2xl">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 text-left">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-xs font-bold tracking-wider uppercase">Your Full Name *</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="e.g. Datin Sarah / Mr. Adrian" 
                    required
                    className="w-full bg-black/40 border border-gray-500/50 rounded-sm px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#FF9100] transition-colors" 
                  />
                </div>
                
                {/* Phone / WhatsApp */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-xs font-bold tracking-wider uppercase">Phone / WhatsApp Number *</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 012-345 6789" 
                    required
                    className="w-full bg-black/40 border border-gray-500/50 rounded-sm px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#FF9100] transition-colors" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email Address */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-xs font-bold tracking-wider uppercase">Email Address *</label>
                  <input 
                    type="email" 
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="client@company.com" 
                    required
                    className="w-full bg-black/40 border border-gray-500/50 rounded-sm px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#FF9100] transition-colors" 
                  />
                </div>
                
                {/* Target Event Date */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-xs font-bold tracking-wider uppercase">Target Event Date</label>
                  <input 
                    type="date" 
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleInputChange}
                    className="w-full bg-black/40 border border-gray-500/50 rounded-sm px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF9100] transition-colors scheme-dark" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Event Category Dropdown */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-xs font-bold tracking-wider uppercase">Event Category</label>
                  <select 
                    name="eventCategory"
                    value={formData.eventCategory}
                    onChange={handleInputChange}
                    className="w-full bg-[#092236] border border-gray-500/50 rounded-sm px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF9100] transition-colors appearance-none cursor-pointer"
                  >
                    <option value="Corporate Convention">Corporate Convention</option>
                    <option value="Conferences & Seminars">Conferences & Seminars</option>
                    <option value="Product Launch">Product Launch</option>
                    <option value="Private Gala & Dinner">Private Gala & Dinner</option>
                    <option value="Wedding Production">Wedding Production</option>
                  </select>
                </div>
                
                {/* Estimated Budget Range Dropdown */}
                <div className="flex flex-col gap-2">
                  <label className="text-white text-xs font-bold tracking-wider uppercase">Estimated Budget Range</label>
                  <select 
                    name="budgetRange"
                    value={formData.budgetRange}
                    onChange={handleInputChange}
                    className="w-full bg-[#092236] border border-gray-500/50 rounded-sm px-3 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF9100] transition-colors appearance-none cursor-pointer"
                  >
                    <option value="RM 15,000 - RM 30,000">RM 15,000 - RM 30,000</option>
                    <option value="RM 30,000 - RM 60,000">RM 30,000 - RM 60,000</option>
                    <option value="RM 60,000 - RM 100,000">RM 60,000 - RM 100,000</option>
                    <option value="RM 100,000+">RM 100,000+</option>
                  </select>
                </div>
              </div>

              {/* Event Details & Special Requests */}
              <div className="flex flex-col gap-2">
                <label className="text-white text-xs font-bold tracking-wider uppercase">Event Details & Special Requests</label>
                <textarea 
                  name="details"
                  value={formData.details}
                  onChange={handleInputChange}
                  placeholder="Tell us about expected guest headcount, preferred Penang hotels (e.g. Setia SPICE, G Hotel, E&O), stage lighting requirements..." 
                  rows={4} 
                  className="w-full bg-black/40 border border-gray-500/50 rounded-sm px-3 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-[#FF9100] transition-colors resize-none"
                ></textarea>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-2">
                <p className="text-gray-400 text-xs flex items-center gap-1.5">
                  <span className="text-[#FF9100]">🕒</span> Free no-obligation quotation in Georgetown
                </p>
                <button 
                  type="submit" 
                  className={`${bebas.className} bg-[#FF9100] text-black text-xl tracking-wider py-3 px-8 rounded-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2`}
                >
                  Submit Consultation Request <span>➔</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

    </main>
  );
}