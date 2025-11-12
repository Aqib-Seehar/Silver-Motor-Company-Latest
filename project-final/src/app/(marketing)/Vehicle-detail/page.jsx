/* import Image from "next/image";

export default function Home() {
  return (
    <>
      <div style={{ width: "100%", height: "600px", position: "relative" }}>

      </div>
    </>
  );
}
 */
// src/app/page.jsx (or similar page file)

import React from "react";
// Assuming you are using import aliases like @/components
import ImageGallery from "@/components/CardDetail/ImageGallery";
import VehicleDetails from "@/components/CardDetail/VehicleDetails";
import RelatedModels from "@/components/CardDetail/RelateModels";
import FeatureList from "@/components/CardDetail/FeatureList";
import VehicleLocation from "@/components/CardDetail/VehicleLocation";
import RecommendedCars from "@/components/CardDetail/RecommendedCars";

const VehicleDetailPage = () => {
  return (
    <div className="max-w-7xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* 1. Image Gallery is the first element on the LEFT */}
          <ImageGallery />
          <FeatureList />

        </div>

        {/* RIGHT COLUMN (1/3 width) */}
        <div className="lg:col-span-1 space-y-8">
          {/* 1. Vehicle Details is the first element on the RIGHT */}
          <VehicleDetails />
          <RelatedModels />
        </div>
      </div>
      <div className="mt-8">
        <VehicleLocation />
      </div>
      <RecommendedCars />
    </div>
  );
};

export default VehicleDetailPage;