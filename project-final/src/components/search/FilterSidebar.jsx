// src/components/search/FilterSidebar.jsx
"use client";
import React, { useState } from 'react';
import { FaChevronRight } from 'react-icons/fa';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

// Reusable Filter Item (Responsive Padding)
const FilterItem = ({ title }) => (
  <button className="w-full h-[49px] px-6 lg:px-16 py-4 flex justify-between items-center
                   border-b border-[#DEDFE0]
                   hover:bg-gray-100/50 transition-colors">
    <span className="fsSemiBold text-[14px] text-[#4E4E4E]">{title}</span>
    <FaChevronRight className="text-gray-400 text-xs" />
  </button>
);

const FilterSidebar = () => {
  const [price, setPrice] = useState([1000, 60000]);

  return (

    <aside className="w-full h-full lg:w-[420px] flex-shrink-0 bg-[#EDEDEF] pb-4 pl-16">

      {/* Header (Responsive Padding) */}
      <div className="flex justify-between items-center mb-4 px-6 lg:px-16 pt-4">
        <h2 className="frBold text-[14px] text-black">Filter & Sort (1)</h2>
        <button className="text-sm text-gray-700 hover:underline frRegular">Clear Filter</button>
      </div>

      {/* Items */}
      <div className="w-full">

        <FilterItem title="Make" />
        <FilterItem title="Brand" />
        <FilterItem title="Year" />
        <FilterItem title="Engine Capacity" />
        <FilterItem title="Color" />
        <FilterItem title="Mileage" />
        <FilterItem title="Fuel Type" />
        <FilterItem title="Sort by Price" />
        <FilterItem title="Transmission" />
        <FilterItem title="Exterior Color" />
        <FilterItem title="Cylinders" />
        <FilterItem title="Wheel & Tyres" />
        <FilterItem title="Near by Location" />

        {/* Slider (Responsive Padding) */}
        <div className="px-6 lg:px-16 py-4 border-b border-[#DEDFE0]">
          <div className="flex justify-between items-center mb-4">
            <span className="fsSemiBold text-[14px] text-[#4E4E4E]">Sort by Price</span>
            <span className="frRegular text-sm text-gray-600">
              ${price[0]} - ${price[1]}
            </span>
          </div>

          <Slider
            range
            value={price}
            onChange={setPrice}
            min={1000}
            max={60000}
            allowCross={false}
            className="mt-2"
          />
        </div>
      </div>
    </aside>
  );
};

export default FilterSidebar;