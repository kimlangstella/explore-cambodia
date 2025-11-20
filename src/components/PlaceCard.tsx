type Place = {
  name: string;
  description: string;
  image: string;
  location: string;
};

export default function PlaceCard({ place }: { place: Place }) {
  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition duration-300 h-72 bg-cover bg-center flex flex-col justify-between"
      style={{ backgroundImage: `url(${place.image})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>

      {/* Top Controls */}
      <div className="relative z-10 flex justify-between items-center px-4 pt-4">
        <span className="bg-pink-600 text-white text-xs px-3 py-1 rounded-full shadow">
          📍 {place.location}
        </span>
        <button className="px-4 py-2 rounded-full bg-gradient-to-r from-pink-500 to-pink-700 text-white text-xs font-semibold hover:opacity-90 transition">
          Reserve
        </button>
      </div>

      {/* Bottom Content */}
      <div className="relative z-10 p-6 text-white">
        <h2 className="text-2xl font-bold mb-1">{place.name}</h2>
        <p className="text-sm text-white text-opacity-90 leading-relaxed mb-3">
          {place.description}
        </p>
        <button className="text-sm font-semibold text-white underline hover:text-pink-300 transition">
          View Details
        </button>
      </div>
    </div>
  );
}
