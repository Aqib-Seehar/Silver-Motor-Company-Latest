"use client";

import { useState } from "react";
import Link from "next/link";
import FilterSidebar from "@/components/search/FilterSidebar";
import SearchCarCard from "@/components/search/SearchCarCard";
import SearchCarListCard from "@/components/search/SearchCarListCard";

// Icons update kiye hain
import { BsGridFill } from "react-icons/bs";
import { FaList } from "react-icons/fa";
import { TbArrowsSort } from "react-icons/tb";
import NewsletterSubscribe from "@/components/NewsletterSubscribe";
import { FaFilter } from 'react-icons/fa'; // Filter icon
import { IoClose } from 'react-icons/io5'; // Close icon

// Dummy Data

const cars = [
  {
    id: 1,
    name: "2022 BMW X3 X Drive 3.5L V6 SMPI Ti-VCT",
    price: "$38,998",
    mileage: "100Km",
    grade: "3.5 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/BMWX3.png",
  },

  {
    id: 2,
    name: "2020 Porsche 3.5L V6 SMPI Ti-VCT",
    price: "$53,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/Porsche.png",
  },

  {
    id: 3,
    name: "2023 Ram 3.5L V6 SMPI Ti-VCT",
    price: "$38,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/ram.png",
  },

  {
    id: 4,
    name: "2020 Porsche Macan 3.5L V6 SMPI Ti-VCT",
    price: "$38,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/PorscheMacan.png",
  },

  {
    id: 5,
    name: "2020 Porsche L 3.5L V6 SMPI Ti-VCT",
    price: "$38,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/PorscheL.png",
  },

  {
    id: 6,
    name: "2019 Nissan 3.5L V6 SMPI Ti-VCT",
    price: "$16,998",
    mileage: "100Km",
    grade: "4.5 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/Nissan.png",
  },

  {
    id: 7,
    name: "2014 Volkswagen 3.5L V6 SMPI Ti-VCT",
    price: "$11,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/Volkswagen.png",
  },

  {
    id: 8,
    name: "2019 Nissan 3.5L V6 SMPI Ti-VCT",
    price: "$16,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/2019Nissan.png",
  },

  {
    id: 9,
    name: "2018 Jeep 3.5L V6 SMPI Ti-VCT",
    price: "$18,998",
    mileage: "100Km",
    grade: "4.5 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/jeep.png",
  },

  {
    id: 10,
    name: "2019 Mazda 3.5L V6 SMPI Ti-VCT",
    price: "$14,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/Mazda.png",
  },

  {
    id: 11,
    name: "2024 Kia 3.5L V6 SMPI Ti-VCT",
    price: "$30,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/Kia.png",
  },

  {
    id: 12,
    name: "2017 Nissan 3.5L V6 SMPI Ti-VCT",
    price: "$13,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/2017Nissan.png",
  },

  {
    id: 13,
    name: "2023 Subaru 3.5L V6 SMPI Ti-VCT",
    price: "$22,998",
    mileage: "100Km",
    grade: "4.2 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/Subaru.png",
  },

  {
    id: 14,
    name: "2014 Nissan 3.5L V6 SMPI Ti-VCT",
    price: "$14,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/2014Nissan.png",
  },

  {
    id: 15,
    name: "2019 Toyota 3.5L V6 SMPI Ti-VCT",
    price: "$19,998",
    mileage: "100Km",
    grade: "4.0 Grade",
    location: "Fort Lauderdale",
    image: "/assets/searchcar/Toyota.png",
  },
];

export default function SearchPage() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = 3;
const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Mobile sidebar ke liye
  const [viewMode, setViewMode] = useState('grid'); // Grid/List view ke liye
  return (
    <main className="bg-gray-50">
      {/* --- YEH RAHA AAPKA FIX ---

          Breadcrumbs ko full-width background diya hai aur layout se baahar nikaal diya hai.

      */}

      <div className="w-full bg-[#F7F7F7]">
        <nav className="max-w-[1440px] mx-auto text-[12px] frRegular text-gray-600 px-4 md:px-8 py-2">
          <Link href="/" className="hover:underline">
            Home
          </Link>

          <span className="mx-2">/</span>

          <span className="text-black">Used Car Search</span>
        </nav>
      </div>

      {/* --- FIX KHATAM --- */}

      <div className="flex flex-col lg:flex-row bg-white">
        {/* Left Column: Filters (Breadcrumbs yahan se hata diye gaye hain) */}

       <div className="w-full lg:w-[450px] flex-shrink-0 hidden lg:block">
          <FilterSidebar />
        </div>

        {/* Right Column: Results */}

        <div className="container mr-32">
          <div className="flex-1 p-4 md:p-2 bg-white">
            <button
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden flex items-center justify-center gap-2 frBold text-[14px] text-white
                       mb-4 p-3 bg-blue-600 rounded-lg shadow-lg w-full
                       hover:bg-blue-700 transition-all duration-200 active:scale-95"
          >
            <FaFilter /> Filter & Sort (1)
          </button>
            <div className="flex flex-col md:flex-row justify-between md:items-center mb-6">
              <div>
                <h1 className="fsRegular text-[30px] md:text-[36px] leading-[1.2] md:leading-[47.37px] text-[#343434]">
                  Used cars near me for sale
                </h1>

                <p className="frBold text-[14px] text-black mt-2">
                  1,028 Matches
                </p>
              </div>

              <div className="flex items-center gap-2 mt-4 md:mt-0">
               <button
                onClick={() => setViewMode('grid')}
                className={`py-2 px-4 flex items-center gap-2 rounded-lg transition-colors
                            ${viewMode === 'grid'
                              ? 'bg-white border border-gray-300 shadow-sm'
                              : 'bg-transparent hover:bg-gray-100'}`}
              >
                <BsGridFill className={`text-lg ${viewMode === 'grid' ? 'text-black' : 'text-gray-700'}`} />
                <span className={`frBold text-sm ${viewMode === 'grid' ? 'text-black' : 'text-gray-700'}`}>Grid View</span>
              </button>

              {/* List View Button (Updated) */}
              <button
                onClick={() => setViewMode('list')}
                className={`py-2 px-4 flex items-center gap-2 rounded-lg transition-colors
                            ${viewMode === 'list'
                              ? 'bg-white border border-gray-300 shadow-sm'
                              : 'bg-transparent hover:bg-gray-100'}`}
              >
                <FaList className={`text-lg ${viewMode === 'list' ? 'text-black' : 'text-gray-700'}`} />
                <span className={`frBold text-sm ${viewMode === 'list' ? 'text-black' : 'text-gray-700'}`}>List View</span>
              </button>

                <button className="py-2 px-4 flex items-center gap-2 bg-transparent rounded-lg hover:bg-gray-100">
                  <TbArrowsSort className="text-lg text-gray-700" />

                  <span className="frBold text-sm text-gray-700">Sort</span>

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4 text-gray-700"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                    />
                  </svg>
                </button>
              </div>
            </div>

         {viewMode === 'grid' ? (
            // GRID VIEW (Aapka original code)
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {cars.map((car) => (
                <SearchCarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            // LIST VIEW (Naya code)
            <div className="flex flex-col gap-6">
              {cars.map((car) => (
                <SearchCarListCard key={car.id} car={car} />
              ))}
            </div>
          )}

            {/* --- YEH RAHA NAYA PAGINATION CODE --- */}

            <div className="flex justify-center items-center mt-12 gap-4">
              {/* Left Arrow */}

              <button
                onClick={() =>
                  setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev))
                }
                disabled={currentPage === 1}
                className="p-2 text-gray-400 hover:text-black disabled:opacity-30 transition-colors"
                aria-label="Previous Page"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5L8.25 12l7.5-7.5"
                  />
                </svg>
              </button>

              {/* Page Numbers */}

              <div className="flex items-center gap-4">
                {[1, 2, 3].map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 rounded-full frBold text-lg transition-colors

                    ${
                      currentPage === page
                        ? "bg-black text-white" // Active Page
                        : "text-gray-400 hover:bg-gray-100 hover:text-black" // Inactive
                    }

                  `}
                  >
                    {page}
                  </button>
                ))}
              </div>

              {/* Right Arrow */}

              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    prev < totalPages ? prev + 1 : prev
                  )
                }
                disabled={currentPage === totalPages}
                className="p-2 text-gray-400 my-8 hover:text-black disabled:opacity-30 transition-colors"
                aria-label="Next Page"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-5 h-5"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8.25 4.5l7.5 7.5-7.5 7.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
<div
        className={`fixed top-0 left-0 z-40 h-full w-full bg-black/50 transition-opacity duration-300 lg:hidden
        ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setIsSidebarOpen(false)}
      >
        {/* Drawer Content */}
        <div
          className={`absolute top-0 left-0 h-full w-[300px] bg-[#EDEDEF] shadow-xl transition-transform duration-300
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="absolute top-4 right-4 text-gray-600 p-2 z-50"
            aria-label="Close filters"
          >
            <IoClose className="w-6 h-6" />
          </button>

          {/* Sidebar (Scrollable) */}
          <div className="h-full overflow-y-auto pt-12">
            <FilterSidebar />
          </div>
        </div>
      </div>
      <NewsletterSubscribe />
    </main>
  );
}