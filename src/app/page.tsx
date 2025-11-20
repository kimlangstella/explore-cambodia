"use client";
import { useState } from "react";
import HeroSection from "@/src/components/HeroSection";
import PlaceCard from "../components/PlaceCard";
import AboutUs from "../components/Aboutus";
import BlogCard from "../components/BlogCard";

// Categories for filtering
const categories = ["All", "mountain", "beach", "temple", "city"];

// Place data
const places = [
  {
    name: "Angkor Wat",
    description: "Explore the majestic ancient temple complex in Siem Reap.",
    image: "/angkorwat.jpg",
    location: "Siem Reap",
    category: "temple",
  },
  {
    name: "Kampot",
    description:
      "Relax by the riverside and enjoy pepper farms and mountain views.",
    image: "/kampot.png",
    location: "Kampot Province",
    category: "mountain",
  },
  {
    name: "Kep",
    description:
      "Enjoy fresh seafood and quiet beaches in this coastal town.",
    image: "/kep-west.jpg",
    location: "Kep Province",
    category: "beach",
  },
  {
    name: "Pub Street",
    description:
      "Discover waterfalls, mangroves, and eco-adventures in the southwest.",
    image: "/pub.jfif",
    location: "Siemreap Province",
    category: "city",
  },
];

// Blog data
const blogs = [
  {
    title: "Siem Reap – Gateway to Angkor",
    excerpt:
      "Home to Angkor Wat and vibrant night markets, Siem Reap blends ancient history with modern charm.",
    image: "/siemreap-logo.png",
    slug: "siem-reap",
  },
  {
    title: "Kampot – Riverside Serenity",
    excerpt:
      "Famous for pepper farms and mountain views, Kampot is Cambodia’s hidden gem for relaxation.",
    image: "/kampot-tag.jpg",
    slug: "kampot",
  },
  {
    title: "Kep – Seafood by the Sea",
    excerpt:
      "A quiet coastal town known for crab markets and peaceful beaches.",
    image: "/kep.jpg",
    slug: "kep",
  },
  {
    title: "Koh Kong – Nature’s Playground",
    excerpt:
      "Mangroves, waterfalls, and eco-adventures await in Cambodia’s southwest province.",
    image: "/kohkong-blog.jpg",
    slug: "koh-kong",
  },
];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Filter logic
  const filteredPlaces = places.filter((place) => {
    const matchesCategory =
      selectedCategory === "" || selectedCategory === "all"
        ? true
        : place.category === selectedCategory;

    const matchesSearch =
      place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.location.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <HeroSection onSearch={setSearchTerm} />

      {/* Category Filter */}
<section className="py-10 text-center">
  <h1 className="text-xl font-bold mb-6">Where do you want to go?</h1>
  <div className="flex flex-wrap justify-center gap-4">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => setSelectedCategory(cat)}
        className={`px-4 py-2 rounded-full text-sm font-medium shadow transition cursor-pointer
          ${
            selectedCategory === cat ||
            (cat === "all" && selectedCategory === "")
              ? "bg-blue-500 text-white"
              : "bg-blue-100 text-blue-800 hover:bg-blue-200 hover:scale-105"
          }`}
      >
        {cat.toUpperCase()}
      </button>
    ))}
  </div>
</section>


      {/* Places Section */}
      <section className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlaces.map((place, index) => (
            <PlaceCard key={index} place={place} />
          ))}
        </div>
      </section>

      {/* About Us Section */}
      <AboutUs />

      {/* Blog Section */}
      <section className="bg-blue-100 py-16 px-8 mt-28">
        <h2 className="text-4xl font-bold text-blue-900 mb-10 text-center">
          Provinces of Cambodia
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog, index) => (
            <BlogCard key={index} blog={blog} />
          ))}
        </div>
      </section>
    </main>
  );
}
