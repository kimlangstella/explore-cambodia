// components/Header.tsx
export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full flex justify-between items-center px-8 py-6 bg-opacity-60 z-50">
      <h1 className="text-2xl font-bold text-white">ExploreCambodia</h1>
      <nav className="space-x-6 text-white font-medium">
        <a href="#" className="hover:underline">Home</a>
        <a href="#" className="hover:underline">Packages</a>
        <a href="#" className="hover:underline">Events</a>
        <a href="#" className="hover:underline">About Us</a>
        <a href="#" className="hover:underline">Articles</a>
      </nav>
    </header>
  );
}
