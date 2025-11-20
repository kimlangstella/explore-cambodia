type Place = {
  name: string;
  description: string;
  image: string;
  location: string;
};

export default function PlaceCard({ place }: { place: Place }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition duration-300">
      {/* Image */}
      <div className="relative">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-56 object-cover"
        />
        {/* Optional tag or badge */}
        <div className="absolute top-2 left-2 bg-pink-600 text-white text-xs px-2 py-1 rounded">
          {place.location}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{place.name}</h2>
        <p className="text-gray-600 mb-4">{place.description}</p>

        {/* Optional footer */}
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>📍 {place.location}</span>
          <button className="px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-pink-700 text-white font-medium text-xs hover:opacity-90">
            Reserve
          </button>
        </div>
      </div>
    </div>
  );
}
