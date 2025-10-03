import { useState, useEffect } from "react";

function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  useEffect(() => {
    const lastCity = localStorage.getItem("lastCity");
    if (lastCity) {
      setCity(lastCity);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city.trim());
    localStorage.setItem("lastCity", city.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 mb-8 w-full max-w-lg mx-auto items-center"
    >
      {/* Input Box */}
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city..."
        className="px-4 py-2 rounded-lg w-full sm:flex-1 border-2 border-gray-700 
                   text-black placeholder-gray-500 focus:outline-none 
                   focus:border-gray-900 focus:shadow-md transition"
      />

      {/* Button */}
      <button
        type="submit"
        className="relative border-2 border-black flex items-center justify-center 
                   px-6 py-2 sm:py-3 w-full sm:w-auto font-medium transition-all 
                   bg-gray-600 rounded-md group overflow-hidden"
      >
        <span className="absolute top-0 right-0 inline-block w-4 h-4 
                         transition-all duration-500 ease-in-out bg-gray-700 rounded 
                         group-hover:-mr-4 group-hover:-mt-4">
          <span className="absolute top-0 right-0 w-5 h-5 rotate-45 
                           translate-x-1/2 -translate-y-1/2 bg-white"></span>
        </span>
        <span className="absolute bottom-0 rotate-180 left-0 inline-block w-4 h-4 
                         transition-all duration-500 ease-in-out bg-gray-700 rounded 
                         group-hover:-ml-4 group-hover:-mb-4">
          <span className="absolute top-0 right-0 w-5 h-5 rotate-45 
                           translate-x-1/2 -translate-y-1/2 bg-white"></span>
        </span>
        <span className="absolute bottom-0 left-0 w-full h-full transition-all 
                         duration-500 ease-in-out delay-200 -translate-x-full 
                         bg-gray-700 rounded-md group-hover:translate-x-0"></span>
        <span className="relative text-white text-base sm:text-lg font-semibold">
          Search
        </span>
      </button>
    </form>
  );
}

export default SearchBar;
