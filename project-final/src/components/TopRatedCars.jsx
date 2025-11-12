// src/components/TopRatedCars.jsx
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const carTypes = [
  { name: 'Sedans', image: '/assets/Top-Cars/Sedans.png' },
  { name: 'SUVs', image: '/assets/Top-Cars/SUVs.png' },
  { name: 'Trucks', image: '/assets/Top-Cars/Trucks.png' },
  { name: 'Vans', image: '/assets/Top-Cars/Vans.png' },
  { name: 'Electric Vehicles', image: '/assets/Top-Cars/Electric Vehicles.png' },
  { name: 'Hybrids', image: '/assets/Top-Cars/Hybrids.png' },
  { name: '(PHEV)', image: '/assets/Top-Cars/(PHEV).png' },
  { name: 'Hatchbacks', image: '/assets/Top-Cars/Hatchbacks.png' },
];

const TopRatedCars = () => {
  // Buttons ke liye useState (Typo fixed)
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null); // Typo fixed: extra '=' hataya
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    if (swiperInstance) {
      swiperInstance.navigation.update();
    }
  }, [swiperInstance, prevEl, nextEl]);

  return (
    <section className="w-full py-16 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center px-4">

        {/* Heading (Mobile par chota) */}
        <h2 className="text-[30px] md:text-[36px] leading-[1.2] md:leading-[47.37px] fsRegular text-[#343434] mb-12 text-center">
          Top-Rated Cars by Type
        </h2>

        {/* Container (Desktop par 1168px, mobile par full) */}
        <div className="relative w-full max-w-full lg:max-w-[1168px] mx-auto">

          {/* LEFT ARROW (Padding ke andar) */}
          <button
            ref={(node) => setPrevEl(node)}
            className={`absolute left-0 top-1/2 -translate-y-1/2 z-20
                       w-[36.44px] h-[85px] rounded-[3.64px]
                       transition-all duration-300 cursor-pointer
                       bg-white shadow-[2.43px_2.43px_8.5px_0px_#01010126] text-gray-700
                       hover:bg-gray-50
                       disabled:bg-[#E5E5E5] disabled:shadow-none disabled:cursor-not-allowed
                       [&.swiper-button-disabled]:bg-[#E5E5E5] [&.swiper-button-disabled]:shadow-none [&.swiper-button-disabled]:cursor-not-allowed`}
            aria-label="Scroll left"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 mx-auto">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {/* SWIPER (Responsive Fixes) */}
          <Swiper
            modules={[Navigation]}
            spaceBetween={16} // FIX: Spacing 2px se 16px kar di
            slidesPerView={'auto'} // FIX: Mobile ke liye 'auto' kiya
            breakpoints={{
              // lg (1024px) par desktop design wapas show hoga
              1024: {
                slidesPerView: 6,
              },
            }}
            navigation={{ prevEl, nextEl }}
            watchOverflow={true}
            onSwiper={setSwiperInstance}
            // FIX: Mobile par padding kam (px-12), desktop par (lg:px-16)
            className="!overflow-hidden py-4 !px-12 lg:!px-16"
          >
            {carTypes.map((type) => (
              // FIX: Slide ko !w-auto diya taake mobile par 160px width le
              <SwiperSlide key={type.name} className="!w-auto">
                <Link href={`/cars/${type.name.toLowerCase()}`} className="block group">
                  <div className="flex flex-col w-[160px]">
                    <div className="relative h-[378px] w-full rounded-[4.86px] overflow-hidden mb-4">
                      <Image
                        src={type.image}
                        alt={type.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <span className="text-[14.57px] leading-[19.38px] fsSemiBold text-[#343434] text-center">
                      {type.name}
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* RIGHT ARROW (Padding ke andar) */}
          <button
            ref={(node) => setNextEl(node)}
            className={`absolute right-0 top-1/2 -translate-y-1/2 z-20
                       w-[36.44px] h-[85px] rounded-[3.64px]
                       transition-all duration-300 cursor-pointer
                       bg-white shadow-[2.43px_2.43px_8.5px_0px_#01010126] text-gray-700
                       hover:bg-gray-50
                       disabled:bg-[#E5E5E5] disabled:shadow-none disabled:cursor-not-allowed
                       [&.swiper-button-disabled]:bg-[#E5E5E5] [&.swiper-button-disabled]:shadow-none [&.swiper-button-disabled]:cursor-not-allowed`}
            aria-label="Scroll right"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 mx-auto">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>

        {/* SEE ALL BUTTON */}
        <button
          className="w-[150.36px] h-[46.15px] mt-12
                     border-2 border-[#343434] rounded-[10px]
                     flex items-center justify-center
                     hover:bg-gray-100 transition-colors"
        >
          <span className="frMedium text-[20px] leading-[127%] text-black">
            See All
          </span>
        </button>

      </div>
    </section>
  );
};

export default TopRatedCars;