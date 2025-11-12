// src/components/FavoriteBrands.jsx
import Image from 'next/image';
import Link from 'next/link';

// Brand data array
const brands = [
  { name: 'Toyota', logo: '/assets/logos/Toyota.png' },
  { name: 'BMW', logo: '/assets/logos/BMW.png' },
  { name: 'Chevrolet', logo: '/assets/logos/Chevrolet.png' },
  { name: 'Honda', logo: '/assets/logos/Honda.png' },
  { name: 'Ford', logo: '/assets/logos/Ford.png' },
  { name: 'Audi', logo: '/assets/logos/Audi.png' },
  { name: 'Acura', logo: '/assets/logos/Acura.png' },
  { name: 'Hyundai', logo: '/assets/logos/Hyundai.png' },
  { name: 'Dodge', logo: '/assets/logos/Dodge.png' },
  { name: 'Mercedes-Benz', logo: '/assets/logos/Mercedes-Benz.png' },
  { name: 'Kia', logo: '/assets/logos/Kia.png' },
  { name: 'Lexus', logo: '/assets/logos/Lexus.png' },
];

const FavoriteBrands = () => {
  return (
    // SECTION: Mobile par padding kam kar di
    <section
      className="w-full py-12 md:py-20 rounded-[10px] border border-black"
      style={{
        background: 'linear-gradient(180deg, #1E1E1E 14.26%, #383838 106.21%)'
      }}
    >
      {/* Mobile padding (px-4) add ki */}
      <div className="max-w-[1400px] mx-auto flex flex-col items-center px-4">

        {/* HEADING: Mobile par text chota (28px) aur centered */}
        <h2 className="text-[28px] md:text-[36px] leading-[1.2] md:leading-[47.37px] fsRegular text-white mb-12 text-center">
          Shop Your Favorite Brand
        </h2>

        {/* BRANDS GRID: (grid-cols-1 sm:grid-cols-2 md:grid-cols-4) pehle se responsive hai */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12 w-full">
          {brands.map((brand) => (
            // BRAND BOX: Mobile par w-full, desktop par sm:w-[315px]
            <Link
              href={`/brands/${brand.name.toLowerCase()}`}
              key={brand.name}
              className="flex items-center
                         w-full h-[100px] sm:w-[315px] sm:h-[120px] rounded-[4.63px] border border-white
                         shadow-[2.31px_2.31px_8.09px_0px_#000000CC]
                         hover:shadow-xl transition-shadow"
              style={{
                background: 'linear-gradient(118.29deg, #FFFFFF 55.05%, #E0E0E0 100%)'
              }}
            >
              {/* Logo & Text Container: Mobile par justify-center, desktop par sm:justify-start sm:pl-[74px] */}
              <div className="flex w-full items-center justify-center gap-[18px] sm:justify-start sm:pl-[74px]">
                {/* LOGO */}
                <div className="relative w-[46.25px] h-[46.25px] flex-shrink-0">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    fill
                    className="object-contain"
                  />
                </div>
                {/* TEXT */}
                <span className="text-[18.5px] leading-[25.44px] fsRegular text-[#343434]">
                  {brand.name}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* SEE MORE BUTTON */}
        <button
          className="w-full max-w-[227px] sm:w-[227px] h-auto py-3 bg-white rounded-[10px]
                     flex items-center justify-center gap-2.5
                     hover:bg-gray-200 transition-colors"
        >
          <span className="frMedium text-[20px] leading-[127%] text-black">
            See More Brands
          </span>
          <svg width="28" height="28"  viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="bg-black rounded-2xl">
            <path d="M9 18L15 12L9 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

      </div>
    </section>
  );
};

export default FavoriteBrands;