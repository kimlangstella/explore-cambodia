// components/SearchBar.tsx
import React from 'react';

export default function SearchBar({ onSearch }: { onSearch: (value: string) => void }) {
  return (
    <div className="mb-3 w-full max-w-md">
      <div className="relative flex w-full items-center">
        <input
          type="search"
          className="w-full rounded-full border border-gray-300 bg-white px-5 py-3 text-base text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Search for mountains, beaches, temples..."
          aria-label="Search"
        onChange={(e) => onSearch(e.target.value)}
        />
        <span className="absolute right-4 text-gray-500">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-5 w-5"
          >
            <path
              fillRule="evenodd"
              d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </div>
    </div>
  );
}
