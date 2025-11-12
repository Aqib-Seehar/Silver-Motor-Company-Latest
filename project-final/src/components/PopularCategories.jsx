// src/components/PopularCategories.jsx
"use client";
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const categories = [
  "Electric", "SUV", "Sedan", "Pickup Truck", "Luxury",
  "Crossover", "Hybrid", "Diesel", "Coupe", "Hatchback",
  "Wagon", "Convertible"
];

const cars = [
  {
    id: 1,
    name: "2020 McLaren 720S Spider",
    year: 2025,
    mileage: "21,330 km",
    tags: ["Petrol", "1.5 T-GDI", "Automat"],
    price: "$21,899",
    image: "/assets/images/car/Spider.png"
  },
  {
    id: 2,
    name: "2017 BMW X3 sDrive28i",
    year: 2024,
    mileage: "8,255 km",
    tags: ["Petrol", "1.2 PureTech", "Manual"],
    price: "$18,899",
    image: "/assets/images/car/BMWX3.png"
  },
  {
    id: 3,
    name: "2012 Volkswagen GTI",
    year: 2024,
    mileage: "15,054 km",
    tags: ["Petrol", "1.5 TSI", "Manual"],
    price: "$19,099",
    image: "/assets/images/car/Volkswagen .png"
  },
  {
    id: 4,
    name: "2019 McLaren 600LT",
    year: 2024,
    mileage: "39,222 km",
    tags: ["Diesel", "2.0 TDI, 110 kW", "Automat"],
    price: "$32,999",
    image: "/assets/images/car/McLaren.png"
  }
];

const PopularCategories = () => {
  const [activeCategory, setActiveCategory] = useState("Electric");

  return (
    <section className="px-4 md:px-8 py-16 bg-white">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-[30px] leading-[39px] fsRegular text-gray-900">
            Popular Categories
          </h2>
          <Link href="/all-cars" className="text-[16px] leading-[24px] frBold text-[#007bff] hover:underline">
            View All Cars
          </Link>
        </div>

        {/* Categories Tablist */}
        <div className="relative flex items-center mb-10">
            <div className="flex gap-3 overflow-x-auto scrollbar-hide py-1 flex-grow pr-12">
            {categories.map((category) => (
                <button
                key={category}
                onClick={() => setActiveCategory(category)}
                // UPDATED: Used frBold instead of font-bold
                className={`px-5 py-2.5 rounded-xl text-[15px] frBold whitespace-nowrap transition-all
                            ${activeCategory === category
                                ? 'bg-black text-white'
                                : 'bg-[#F5F7F9] text-gray-700 hover:bg-gray-200'}`}
                >
                {category}
                </button>
            ))}
            </div>

             <button className="absolute right-0 z-10 bg-black text-white p-3 rounded-md shadow-sm hover:bg-gray-900 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
             </button>
        </div>

        {/* Car Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cars.map((car) => (
            <div key={car.id} className="bg-white rounded-[15px] shadow-sm border border-gray-100 hover:shadow-md transition-shadow overflow-hidden">

              {/* Image */}
              <div className="relative h-[223px] w-full">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                {/* Title uses frRegular as per specs */}
                <h3 className="text-[18px] leading-[21px] frRegular text-gray-900 mb-2 truncate">
                  {car.name}
                </h3>

                <div className="flex items-center gap-3 mb-4 opacity-60">
                    <span className="text-[14px] frRegular text-gray-500">{car.year}</span>
                    <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                    <span className="text-[14px] frRegular text-gray-500">{car.mileage}</span>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {car.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-[#E5EEF6] text-[#5B6B79] text-[12px] frRegular rounded-[4px]">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex justify-between items-center pt-2">
                  <span className="text-[14px] frRegular text-gray-400">Price:</span>
                  <span className="text-[18px] frRegular text-gray-900">
                    {car.price}
                  </span>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default PopularCategories;