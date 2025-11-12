// src/components/WhySilverRiver.jsx
import Image from 'next/image';

const WhySilverRiver = () => {
  return (
    // FIX 1: Height ko responsive banaya (mobile par auto, desktop par 600px)
    <section className="relative w-full h-auto md:h-[600px] flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/assets/images/banner/banner.png"
        alt="Luxury Car Background"
        fill
        className="object-cover object-center"
        quality={90}
        priority
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black opacity-80"></div>

      {/* Content Container */}
      {/* FIX 2: Mobile par padding di (pt-20 pb-16), desktop par original mt-[60px] rakha */}
      <div className="relative z-10 text-center max-w-[1200px] px-4 pt-20 pb-16 md:px-0 md:pt-0 md:pb-0 md:mt-[60px]">
        <h2 className="text-4xl md:text-[40px] fsRegular mb-12 md:mb-16"> {/* Mobile margin kam kiya */}
          Why Silver River Motor?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 mb-16 md:mb-20"> {/* Mobile margin kam kiya */}

          {/* Feature 1: Transparent Pricing */}
          <div className="flex flex-col items-center">
            <div className="w-[140px] h-[100px] mb-4 flex items-center justify-center">
              <Image
                src="/assets/icons/transparent-pricing.svg"
                alt="Transparent Pricing"
                 width={135}
                height={90}
                className="object-contain"
              />
            </div>
            <h3 className="text-xl fsSemiBold mb-2">Transparent Pricing</h3>
            <p className="text-base frRegular leading-[22px] max-w-[280px] opacity-90">
              No surprises here. See how much you'll pay on cars you like.
            </p>
          </div>

          {/* Feature 2: Minutes, Not Hours */}
          <div className="flex flex-col items-center">
            <div className="w-[140px] h-[100px] mb-4 flex items-center justify-center">
              <Image
                src="/assets/icons/minutes-not-hours.svg"
                alt="Minutes, Not Hours"
                width={135}
                height={90}
                className="object-contain"
              />
            </div>
            <h3 className="text-xl fsSemiBold mb-2">Minutes, Not Hours</h3>
            <p className="text-base frRegular leading-[22px] max-w-[280px] opacity-90">
              Time saving tools to help you find the right car in a snap.
            </p>
          </div>

          {/* Feature 3: Buy Your Way */}
          <div className="flex flex-col items-center">
            <div className="w-[140px] h-[100px] mb-4 flex items-center justify-center">
              <Image
                src="/assets/icons/shop-your-way.svg"
                alt="Buy Your Way"
                 width={135}
                height={90}
                className="object-contain"
              />
            </div>
            <h3 className="text-xl fsSemiBold mb-2">Buy Your Way</h3>
            <p className="text-base frRegular leading-[22px] max-w-[280px] opacity-90">
              Your own pace, your own space. Shop online where and when it's convenient for you.
            </p>
          </div>
        </div>

        <button className="bg-white text-black fsSemiBold py-4 mb-6 px-10 rounded-sm hover:bg-gray-200 transition-all duration-300">
          Book a Free Consultancy
        </button>
      </div>
    </section>
  );
};

export default WhySilverRiver;