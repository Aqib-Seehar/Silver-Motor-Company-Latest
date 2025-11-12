// src/components/FeaturedVehicles.jsx
"use client";

import { useState } from 'react';
import CarCard from './CarCard';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const allCarsData = [
  { id: 1, year: 2025, make: 'Volkswagen', model: 'Tiguan', imageUrl: '/assets/images/car/car.PNG', type: 'latest' },
  { id: 2, year: 2026, make: 'INFINITI', model: 'QX60',  imageUrl: '/assets/images/car/car2.png', type: 'featured' },
  { id: 3, year: 2025, make: 'Kia', model: 'Soul', imageUrl: '/assets/images/car/car.PNG', type: 'latest' },
  { id: 4, year: 2025, make: 'Toyota', model: 'RAV4',  imageUrl: '/assets/images/car/car2.png',type: 'featured' },
  { id: 5, year: 2024, make: 'Honda', model: 'CR-V',  imageUrl: '/assets/images/car/car.PNG', type: 'latest' },
  { id: 6, year: 2023, make: 'Ford', model: 'Escape', imageUrl: '/assets/images/car/car2.png', type: 'featured' },
  { id: 7, year: 2025, make: 'Volkswagen', model: 'Tiguan', imageUrl: '/assets/images/car/car2.png', type: 'latest' },
  { id: 8, year: 2026, make: 'INFINITI', model: 'QX60', imageUrl:'/assets/images/car/car2.png', type: 'featured' },
  { id: 9, year: 2025, make: 'Kia', model: 'Soul', imageUrl: '/assets/images/car/car2.png', type: 'latest' },
  { id: 10, year: 2025, make: 'Toyota', model: 'RAV4', imageUrl: '/assets/images/car/car2.png',type: 'featured' },
  { id: 11, year: 2024, make: 'Honda', model: 'CR-V', imageUrl:'/assets/images/car/car2.png', type: 'latest' },
  { id: 12, year: 2023, make: 'Ford', model: 'Escape', imageUrl: '/assets/images/car/car2.png',type: 'featured' },
];

const FeaturedVehicles = () => {
  const [activeTab, setActiveTab] = useState('latest');
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  const filteredCars = allCarsData.filter(car => car.type === activeTab);

  return (
    <section className="px-4 md:px-8 py-12 bg-gray-50">
      <div className="max-w-[1352px] mx-auto flex justify-between items-center mb-8">

        <div className="flex gap-3">
          <button
            // Mobile par text chota (16px), Desktop (lg) par 18px
            className={`relative capitalize fsSemiBold text-[16px] lg:text-[18px] leading-[48px] transition-colors duration-300 cursor-pointer
                        flex items-center justify-center px-2
                        after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:bg-blue-600
                        after:transition-all after:duration-300
                        ${activeTab === 'latest'
                          ? 'text-black after:w-full'
                          : 'text-gray-400 after:w-0 hover:text-gray-600'
                        }`}
            onClick={() => setActiveTab('latest')}
          >
            Latest
          </button>
          <button
            // Mobile par text chota (16px), Desktop (lg) par 18px
            className={`relative capitalize fsSemiBold text-[16px] lg:text-[18px] leading-[48px] transition-colors duration-300 cursor-pointer
                        flex items-center justify-center px-2
                        after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[3px] after:bg-blue-600
                        after:transition-all after:duration-300
                        ${activeTab === 'featured'
                          ? 'text-blue-600 after:w-full'
                          : 'text-gray-400 after:w-0 hover:text-gray-600'
                        }`}
            onClick={() => setActiveTab('featured')}
          >
            Featured
          </button>
        </div>

        {/* Mobile par text chota (base), Desktop (lg) par (lg) */}
        <a href="/view-all" className="text-base lg:text-lg fsSemiBold text-black hover:underline">
          View All
        </a>
      </div>

      <div className="relative max-w-[1352px] mx-auto">

        {/* LEFT ARROW - RESPONSIVE FIX: Mobile par hidden, lg (desktop) par flex */}
        <button
          ref={(node) => setPrevEl(node)}
          className={`absolute -left-6 xl:-left-16 top-1/2 -translate-y-1/2 z-20
                     hidden lg:flex items-center justify-center {/* <-- YEH HAI FIX */}
                     bg-white shadow-lg h-[80px] w-[40px] rounded-md
                     transition-all duration-300 cursor-pointer text-gray-700
                     hover:bg-gray-50 hover:text-black
                     disabled:bg-gray-100 disabled:text-gray-300 disabled:shadow-none disabled:cursor-not-allowed
                     [&.swiper-button-disabled]:bg-gray-100 [&.swiper-button-disabled]:text-gray-300 [&.swiper-button-disabled]:shadow-none [&.swiper-button-disabled]:cursor-not-allowed`}
          aria-label="Scroll left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* SWIPER (slidesPerView: 'auto' mobile ke liye perfect hai) */}
        <Swiper
          modules={[Navigation]}
          spaceBetween={24}
          slidesPerView={'auto'}
          navigation={{ prevEl, nextEl }}
          className="!overflow-hidden py-4"
        >
          {filteredCars.map(car => (
            <SwiperSlide key={car.id} className="!w-auto">
              <CarCard
                year={car.year}
                make={car.make}
                model={car.model}
                imageUrl={car.imageUrl}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* RIGHT ARROW - RESPONSIVE FIX: Mobile par hidden, lg (desktop) par flex */}
        <button
          ref={(node) => setNextEl(node)}
          className={`absolute -right-6 xl:-right-16 top-1/2 -translate-y-1/2 z-20
                     hidden lg:flex items-center justify-center {/* <-- YEH HAI FIX */}
                     bg-white shadow-lg h-[80px] w-[40px] rounded-md
                     transition-all duration-300 cursor-pointer text-gray-700
                     hover:bg-gray-50 hover:text-black
                     disabled:bg-gray-100 disabled:text-gray-300 disabled:shadow-none disabled:cursor-not-allowed
                     [&.swiper-button-disabled]:bg-gray-100 [&.swiper-button-disabled]:text-gray-300 [&.swiper-button-disabled]:shadow-none [&.swiper-button-disabled]:cursor-not-allowed`}
          aria-label="Scroll right"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default FeaturedVehicles;