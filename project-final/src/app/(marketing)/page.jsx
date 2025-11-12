import FeaturedVehicles from "@/components/FeaturedVehicles";
import WhySilverRiver from "@/components/WhySilverRiver";
import Image from "next/image";
import { Fragment } from "react";
import BestSellingCars from "@/components/BestSellingCars";
import PopularCategories from "@/components/PopularCategories";
import FavoriteBrands from "@/components/FavoriteBrands";
import TopRatedCars from "@/components/TopRatedCars";
import ShopOnTheGo from "@/components/ShopOnTheGo";
import GetInTouch from "@/components/GetInTouch";
import NewsletterSubscribe from "@/components/NewsletterSubscribe";

export default function Home() {
    return (
        <Fragment>

        <section className=''>
                <div className="relative overflow-hidden">
                    <div
                        className="absolute inset-0 bg-cover bg-center filter brightness-50 bg-[url('/assets/images/banner/homeBanner.jpg')]"
                    ></div>
                    <div className="container-x h-140 md:h-180 flex justify-center items-center flex-col">

                        <div className="relative z-10 text-center md:w-150 ">

                         <h1 className="text-3xl leading-13 md:text-5xl md:leading-18 text-white fsSemiBold ">
                                Where Every Journey Begins with the

                                <span className="relative inline-block px-6 ">
                                    Right Car

                                    {/* --- OVAL SIZE BADA KIYA HAI --- */}
                                    <Image
                                        src="/assets/logos/Vector.png"
                                        alt="oval highlight"
                                        width={300}  // 236 se 260 kar diya
                                        height={86} // 69 se 76 kar diya
                                        className="absolute left-1/2 -translate-x-1/2 -bottom-2 pointer-events-none" // Position adjust ki
                                    />
                                </span>
                            </h1>
                            <p className="frRegular px-12 py-4 md:py-8 text-white">Buy, sell, or upgrade your vehicle with ease trusted listings and a smooth, secure experience all in one place.</p>
                        </div>

                        <div className="relative z-10  px-4 mx-auto w-full max-w-sm">
                            <div className="max-w-md mx-auto">
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Search."
                                        className="w-full py-3 px-4 pr-12 rounded-full bg-white/40 backdrop-blur-sm text-white placeholder-gray-300 border-none focus:outline-none focus:ring-2 focus:ring-white/30"
                                    />
                                    <button className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-gray-800 rounded-full p-2">
                                        <svg
                                            className="w-5 h-5 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </section>
            {/* <section>
                <div className="container-x">
                    <ul className="flex gap-5">
                        <li className="underline underline-offset-4 decoration-[3px]">Latest</li>
                        <li>Featured</li>
                    </ul>

                </div>
            </section> */}
    <FeaturedVehicles />
    <WhySilverRiver />
    <BestSellingCars />
    <PopularCategories/>
    <FavoriteBrands />
    <TopRatedCars />
    <ShopOnTheGo />
    <GetInTouch />
    <NewsletterSubscribe />
        </Fragment>


    );
}