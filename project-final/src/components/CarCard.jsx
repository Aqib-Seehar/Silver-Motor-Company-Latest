// src/components/CarCard.jsx
import Image from 'next/image';

const CarCard = ({ year, make, model, imageUrl }) => {
  return (
    <div className="flex flex-col w-[270px] bg-white rounded-xl shadow-sm overflow-hidden group">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={imageUrl}
          alt={`${year} ${make} ${model}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="fsSemiBold text-[18px] text-[#212121] mb-2">{year} {make} {model}</h3>

        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            {/* Rating */}
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4 h-4 text-yellow-400"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z"
                    clipRule="evenodd"
                  />
                </svg>
              ))}
            </div>
            <span className="frRegular text-[14px] text-gray-600">4.5</span>
          </div>

          <a href="#" className="text-[14px] frRegular text-blue-600 hover:underline">
            View Details
          </a>
        </div>
      </div>
    </div>
  );
};

export default CarCard;