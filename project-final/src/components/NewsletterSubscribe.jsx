// src/components/NewsletterSubscribe.jsx
import Image from 'next/image';

const NewsletterSubscribe = () => {
  return (
    <section className="py-16 px-4 bg-[#005AB8]">
      <div className="max-w-[1440px] mx-auto flex flex-col items-center">

        {/* Container ke andhar text aur form grid */}
        <div className="w-full max-w-[1060px] grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

          {/* Left: Text Content */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <h2 className="text-[30px] lg:text-[36px] leading-[1.2] lg:leading-[47.37px] fsRegular text-white mb-4">
              Subscribe Our Newsletter
            </h2>
            <p className="frRegular text-[16px] leading-[24px] text-white">
              Get special offers and latest updates in your inbox. We promise not to spam you.
            </p>
          </div>

          {/* Right: Form */}
          <div className="order-1 lg:order-2">
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 h-[50px] px-4 rounded-[5px] border border-gray-300 bg-white
                           fsRegular text-[15px] placeholder:text-gray-400
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
              <button
                type="submit"
                className="h-[50px] px-8 bg-black text-white rounded-[5px]
                           hover:bg-gray-800 transition-colors
                           fsSemiBold text-[16px]"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Background Image (Mobile par hidden, Desktop par dikhayi) */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[320px] h-[320px] opacity-10">
          <Image
            src="/assets/logos/Group.png"
            alt="Silver River logo background"
            fill
            className="object-contain"
          />
        </div>

      </div>
    </section>
  );
};

export default NewsletterSubscribe;