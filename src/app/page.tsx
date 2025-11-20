"use client";
import { useState } from "react";
import HeroSection from "@/src/components/HeroSection";
import Link from "next/link";
import PlaceCard from "../components/PlaceCard";
import AboutUs from "../components/Aboutus";

const categories = ["All", "mountain", "beach", "temple", "city"];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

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
      image: "/kep.jpg",
      location: "Kep Province",
      category: "beach",
    },
    {
      name: "Koh Kong",
      description:
        "Discover waterfalls, mangroves, and eco-adventures in the southwest.",
      image: "/kohkong.jpg",
      location: "Koh Kong Province",
      category: "city",
    },
  ];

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
      <HeroSection onSearch={setSearchTerm} />

      <div className="flex flex-col items-center justify-center py-10">
        <h1 className="text-3xl font-bold mb-6 text-center">
          Where do you want to go?
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-4 rounded-full text-center font-semibold shadow transition cursor-pointer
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 p-8 lg:grid-cols-3 gap-6 mt-6">
        {filteredPlaces.map((place, index) => (
          <PlaceCard key={index} place={place} />
        ))}
      </div>

      <AboutUs />
    </main>
  );
}
