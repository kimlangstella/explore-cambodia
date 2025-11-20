export default function AboutUs() {
  return (
    <section className="bg-white py-12 px-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left: Image Collage */}
        <div className="relative w-full h-72">
          <img
            src="/Angkorwat.jpg"
            alt="Planning tools"
            className="absolute top-0 left-1 w-[580px] h-[380px] object-cover rounded-lg shadow-lg"
          />

          <img
            src="/beach.jpg"
            alt="Team collaboration"
            className="absolute bottom-2 right-4 w-[200px] h-56 object-cover rounded-lg shadow-lg border-4 border-white"
          />

          <div className="absolute top-4 left-4 w-5 h-5 bg-pink-500 rounded-full shadow-md"></div>
        </div>

        {/* Right: Mission Text */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-gray-800">Our Mission</h2>
          <p className="text-gray-700 mb-4 leading-relaxed">
            I created this platform to help travelers discover the beauty of
            Cambodia — from ancient temples to peaceful beaches. Every
            destination is chosen with care, and every guide is built to make
            your journey unforgettable.
          </p>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Celebrating Cambodian culture and heritage</li>
            <li>Helping travelers explore responsibly</li>
            <li>Sharing real stories and local insights</li>
            <li>Building a community of curious explorers</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
