// src/components/ShopOnTheGo.jsx
import Image from 'next/image';

const ShopOnTheGo = () => {
  return (
    // Section Container: Full width, 744px height (as per your spec)
    <section className="relative w-full h-[400px] flex items-center justify-center text-white overflow-hidden">

      {/* Background Image (Path from your specs) */}
      <Image
        src="/assets/images/banner/buylot.jpg"
        alt="Parking garage with cars"
        fill
        className="object-cover object-center"
        quality={90}
      />

      {/* Dark Overlay (to make text readable) */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Content Container (Centered) */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">

        {/* HEADING: Segoe UI, 36px, Regular, White */}
        <h2 className="fsRegular text-[36px] leading-[47.37px] text-white max-w-[650px] mb-8">
          Shop used cars, whether you're on the
          lot or on the go
        </h2>

        {/* BUTTON: w-284px, h-60px, White bg */}
        <button
          className="w-[284px] h-[60px] bg-white rounded-[10px]
                     flex items-center justify-center
                     hover:bg-gray-200 transition-colors"
        >
          {/* BUTTON TEXT: Roboto, 20px, Medium, Black */}
          <span className="frMedium text-[20px] leading-[127%] text-black">
            Buy Lot
          </span>
        </button>

      </div>
    </section>
  );
};

export default ShopOnTheGo;