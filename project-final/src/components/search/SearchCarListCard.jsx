import Image from "next/image";
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const SearchCarListCard = ({ car }) => {
  // Function to render star rating
  const renderRating = (grade) => {
    const rating = parseFloat(grade.split(' ')[0]); // Extract numeric rating
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - Math.ceil(rating);

    return (
      <div className="flex items-center">
        {[...Array(fullStars)].map((_, i) => (
          <FaStar key={`full-${i}`} className="text-yellow-400 text-xs" />
        ))}
        {hasHalfStar && <FaStarHalfAlt className="text-yellow-400 text-xs" />}
        {[...Array(emptyStars)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className="text-yellow-400 text-xs" />
        ))}
        <span className="ml-1 text-xs text-gray-600">{grade}</span>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 hover:shadow-md transition-shadow flex flex-col md:flex-row">
      {/* Image */}
      <div className="relative md:w-48 h-48 md:h-auto">
        <Image
          src={car.image}
          alt={car.name}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex-1">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-2 mb-2">
          <h3 className="frBold text-[16px] text-[#212121] line-clamp-1">{car.name}</h3>
          <span className="frBold text-[18px] text-[#212121]">{car.price}</span>
        </div>

        <div className="flex flex-col md:flex-row md:justify-between gap-2 mb-3">
          <span className="frRegular text-[14px] text-gray-600">{car.mileage}</span>
          {renderRating(car.grade)}
        </div>

        <div className="flex items-center text-gray-600 mb-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-4 h-4 mr-1"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
            />
          </svg>
          <span className="frRegular text-[14px]">{car.location}</span>
        </div>

        <button className="mt-2 w-full md:w-auto py-2 px-6 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors frBold text-[14px]">
          View Details
        </button>
      </div>
    </div>
  );
};

export default SearchCarListCard;