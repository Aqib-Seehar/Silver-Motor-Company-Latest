// src/components/GetInTouch.jsx
import Image from 'next/image';

const GetInTouch = () => {
  return (
    // Section (Peechay halka gray background)
    <section className="py-20 px-4 bg-[#F8F9FA]">

      {/* 1. MAIN BOX - Responsive Height (h-auto) aur Layout (flex-col) */}
      <div
        className="relative max-w-[1345px] h-auto lg:h-[497px] mx-auto shadow-sm
                   rounded-[15.19px] border-2 border-[#00000033]
                   bg-[linear-gradient(108.14deg,_#FDFDFD_50.15%,_#999999_311.85%)]
                   flex flex-col lg:flex-row overflow-hidden" // Mobile: flex-col, Desktop: lg:flex-row
      >

        {/* 2. Background Tire Tread Image */}
        <div className="absolute top-[-680px] left-[-901px] w-[1938px] h-[3536px] opacity-5 -rotate-[13.29deg] pointer-events-none">
          <Image
            src="/assets/bg/getintoucbg.png"
            alt="Tire tread background"
            fill
            className="object-contain"
          />
        </div>

        {/* 3. Left Column (Form) - Responsive Width (w-full) aur Padding (p-6) */}
        <div className="w-full lg:w-[634px] p-6 lg:p-14 z-10 shrink-0">
          {/* HEADING - Responsive Text Size */}
          <h2 className="fsRegular text-[30px] lg:text-[36px] leading-[1.2] lg:leading-[47.37px] text-black mb-8">
            Get In Touch
          </h2>

          <form action="#">
            {/* Form Grid - Responsive Columns (grid-cols-1) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-0 lg:gap-x-32 gap-y-5">

              {/* Input: Name - Responsive Width (w-full) */}
              <input
                type="text"
                placeholder="Your Name"
                className="w-full lg:w-[309px] h-[42px] px-4 py-[10px]
                           rounded-md border border-[#C4C4C4] bg-white
                           fsRegular text-[15px] placeholder:text-gray-400
                           focus:outline-none"
              />

              {/* Input: Email - Responsive Width (w-full) */}
              <input
                type="email"
                placeholder="Your E-mail"
                className="w-full lg:w-[309px] h-[42px] px-4 py-[10px]
                           rounded-[6px] border border-[#C4C4C4] bg-white
                           fsRegular text-[15px] placeholder:text-gray-400
                           focus:outline-none"
              />

              {/* Input: Phone - Responsive Width (w-full) */}
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full lg:w-[309px] h-[42px] px-4 py-[10px]
                           rounded-[6px] border border-[#C4C4C4] bg-white
                           fsRegular text-[15px] placeholder:text-gray-400
                           focus:outline-none"
              />

              {/* Input: Subject - Responsive Width (w-full) */}
              <input
                type="text"
                placeholder="Subject"
                className="w-full lg:w-[309px] h-[42px] px-4 py-[10px]
                           rounded-[6px] border border-[#C4C4C4] bg-white
                           fsRegular text-[15px] placeholder:text-gray-400
                           focus:outline-none"
              />

              {/* Text Area - Responsive Col-span (col-span-1) aur Width (w-full) */}
              <textarea
                placeholder="Message"
                rows={4}
                className="col-span-1 lg:col-span-2 w-full max-w-full lg:max-w-[634px] h-[128px] px-[16px] py-[10px]
                           rounded-[6px] border border-[#C4C4C4] bg-white
                           fsRegular text-[15px] placeholder:text-gray-400
                           focus:outline-none"
              ></textarea>

              <button
                type="submit"
                className="w-[185px] h-[50px] bg-[#333333] rounded-[10px]
                           flex items-center justify-center
                           hover:bg-black transition-colors text-white"
              >
                <span className="frMedium text-[20px] leading-[127%]">
                  Send Message
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* 4. Right Column (Car Image) - Responsive positioning */}
        <div className="flex-1 relative w-full">
          {/* Image Container - Mobile (relative, h-64) vs Desktop (absolute, h-[513px]) */}
          <div className="relative w-full h-64 lg:absolute lg:w-[772px] lg:h-[513px] lg:left-35 lg:-bottom-18 pointer-events-none">
            <Image
              src="/assets/images/car/getintouch.png"
              alt="Mazda car"
              fill // 'fill' use karein taake container ke hisaab se fit ho
              className="object-contain" // object-contain taake image poori dikhe
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default GetInTouch;