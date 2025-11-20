import Header from "./Header";
import SearchBar from "./Search";

export default function HeroSection({ onSearch }: { onSearch: (value: string) => void }) {
  return (
    <section
      className="h-screen bg-cover bg-center text-white relative"
      style={{ backgroundImage: "url('/beach.jpg')" }}
    >
      <Header />

      <div className="flex flex-col items-center justify-center text-center h-full px-4 bg-black bg-opacity-40">
        <h2 className="text-3xl font-extrabold mb-4 drop-shadow-lg break-words max-w-3xl">
          Begin your dream journey with our expert guidance and support
        </h2>
        <p className="text-lg mb-8 drop-shadow-md break-words max-w-2xl">
          Discover breathtaking places across Cambodia
        </p>
        <SearchBar onSearch={onSearch} />
      </div>

      <div className="absolute bottom-6 right-6">
        <button className="px-6 py-3 rounded-full bg-gradient-to-r from-pink-500 to-pink-700 text-white font-semibold shadow hover:opacity-90 transition">
          Explore more
        </button>
      </div>
    </section>
  );
}
