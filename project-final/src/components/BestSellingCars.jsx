// src/components/BestSellingCars.jsx
import Image from 'next/image';
import Link from 'next/link';

const BestSellingCars = () => {
  return (
    <section className="px-4 md:px-8 py-16 bg-gray-50">
      {/* Desktop par max-width wahi hai, mobile par full width lega */}
      <div className="max-w-[1352px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-16">

        {/* --- COLUMN 1: Finds Best Audi --- */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[30px] md:text-[36px] leading-[47.37px] fsRegular text-gray-900">
              Finds Best Audi
            </h2>
            <Link href="/audi" className="text-base fsSemiBold text-gray-900 hover:underline">
              View All
            </Link>
          </div>

          {/* RESPONSIVE FIX:
              Mobile par 'flex-col' aur height 'h-auto'
              Desktop (lg) par 'lg:flex-row' aur height 'lg:h-[398px]'
          */}
          <div className="flex flex-col lg:flex-row bg-white rounded-[12px] overflow-hidden shadow-sm h-auto lg:h-[398px]">

            {/* Image Side - RESPONSIVE FIX:
                Mobile par 'w-full' aur height 'h-[250px]'
                Desktop (lg) par 'lg:w-[334px]' aur 'lg:h-full'
            */}
            <div className="relative w-full h-[250px] lg:w-[334px] lg:h-full flex-shrink-0">
              <Image
                src="/assets/images/car/audi.png"
                alt="Audi Q2"
                fill
                className="object-cover"
              />
            </div>

            {/* Content Side */}
            <div className="flex-1 p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-[20px] leading-[100%] fsSemiBold text-gray-900 mb-4">
                  Audi Q2
                </h3>
                <p className="text-[16px] frRegular text-gray-600 leading-[24px] opacity-80">
                  The Audi Q2 is a compact premium SUV that has carved a distinct identity in Pakistan's imported car market due to its youthful design, agile performance, and signature Audi features packed into a compact footprint.
                </p>
              </div>
              {/* Navigation Arrows (Mobile par bhi dikhenge) */}
              <div className="flex gap-4 mt-4">
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* --- COLUMN 2: Most Loved BMW (SAME RESPONSIVE FIXES) --- */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[30px] md:text-[36px] leading-[47.37px] fsRegular text-gray-900">
              Most Loved BMW
            </h2>
            <Link href="/bmw" className="text-base fsSemiBold text-gray-900 hover:underline">
              View All
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row bg-white rounded-[12px] overflow-hidden shadow-sm h-auto lg:h-[398px]">

            <div className="relative w-full h-[250px] lg:w-[334px] lg:h-full flex-shrink-0">
              <Image
                src="/assets/images/car/bmw.jpg"
                alt="BMW i4 2025"
                fill
                className="object-cover"
              />
            </div>

            <div className="flex-1 p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-[20px] leading-[100%] fsSemiBold text-gray-900 mb-4">
                  BMW i4 2025
                </h3>
                <p className="text-[16px] frRegular text-gray-600 leading-[24px] opacity-80">
                  The BMW i4, introduced globally in 2021, marks the German automaker's entry into all-electric sedans with a sleek Gran Coupe design. Part of the i-series, it targets premium EV buyers, delivering a dynamic driving experience.
                </p>
              </div>
              <div className="flex gap-4 mt-4">
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-700">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default BestSellingCars;