// src/components/footer/Footer.jsx
import Image from 'next/image';
import Link from 'next/link';
// Icons import karein
import { FaPhoneAlt, FaYoutube, FaInstagram, FaTiktok, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
  return (
    // RESPONSIVE FIX 1: Padding ko responsive kiya (px-8 lg:px-16)
    <footer className="bg-[#212121] text-gray-300 py-16 px-8 lg:px-16">
      <div className="max-w-[1440px] mx-auto">

        {/* Top 4-Column Section */}
        {/* RESPONSIVE FIX 2: Gap ko mobile par kam kiya (gap-12) aur lg par wapas (lg:gap-32) kiya */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-32 mb-10">

          {/* Column 1: Logo & Description */}
          <div>
            <Link href="/">
              <div className="relative w-[205px] h-[57px]">
                <Image
                  src="/assets/logos/logo2.png"
                  alt="Silver River Motor Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="frRegular text-[16px] leading-[27px] text-gray-400 mt-6 max-w-[343px]">
              Silver River Motor Company offers quality vehicles and trusted services, making car buying and ownership simple, secure, and hassle-free for every customer.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="fsBold text-[18px] text-white mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><Link href="/about" className="frBold text-[16px] text-gray-300 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/Cardetailsearch" className="frBold text-[16px] text-gray-300 hover:text-white transition-colors">Search Vehicle</Link></li>
              <li><Link href="/how-it-works" className="frBold text-[16px] text-gray-300 hover:text-white transition-colors">How it works</Link></li>
              <li><Link href="/contact" className="frBold text-[16px] text-gray-300 hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 3: Help Center */}
          <div>
            <h3 className="fsBold text-[18px] text-white mb-6">Help Center</h3>
            <ul className="space-y-4">
              <li><Link href="/faqs" className="frBold text-[16px] text-gray-300 hover:text-white transition-colors">FAQs</Link></li>
              <li><Link href="/blog" className="frBold text-[16px] text-gray-300 hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div>
            <h3 className="fsBold text-[18px] text-white mb-6">Connect</h3>
            <div className="flex items-center gap-3 mb-8">
              <FaPhoneAlt className="text-white text-base" />
              <span className="frBold text-[16px] text-white">888-418-1212</span>
            </div>

            <h3 className="fsBold text-[18px] text-white mb-6">Follow Us</h3>
            <div className="flex gap-5">
              <Link href="#" aria-label="YouTube" className="text-gray-300 hover:text-white transition-colors"><FaYoutube className="text-2xl" /></Link>
              <Link href="#" aria-label="Instagram" className="text-gray-300 hover:text-white transition-colors"><FaInstagram className="text-2xl" /></Link>
              <Link href="#" aria-label="TikTok" className="text-gray-300 hover:text-white transition-colors"><FaTiktok className="text-2xl" /></Link>
              <Link href="#" aria-label="Facebook" className="text-gray-300 hover:text-white transition-colors"><FaFacebookF className="text-xl" /></Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Policy */}
        <hr className="border-t border-gray-700 mb-8" />
        {/* RESPONSIVE FIX 3: md:flex-row ko lg:flex-row kiya taake tablet par stacked rahe */}
        <div className="flex flex-col lg:flex-row justify-between items-center text-gray-400">
          <p className="frMedium text-[13px] mb-4 lg:mb-0">
            Copyright ©2025 Silver River Motor. All Rights Reserved
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/privacy" className="frMedium text-[13px] hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="frMedium text-[13px] hover:text-white transition-colors">Terms of Use</Link>
            <Link href="/cookies" className="frMedium text-[13px] hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;