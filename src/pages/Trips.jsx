import trips from "../data/trips";
import TripCard from "../components/TripCard";
import { useState } from "react";
import BookingModal from "../components/BookingModal";

export default function Trips() {
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [filter, setFilter] = useState("all");

  const filteredTrips = filter === "all" 
    ? trips 
    : trips.filter(trip => trip.location.toLowerCase().includes(filter.toLowerCase()));

  const locations = ["all", ...new Set(trips.map(trip => trip.location.split(",")[0].trim()))];

  return (
    <div className="py-16 px-4 bg-black">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-4">
          Our Tours & Safaris
        </h2>
        <p className="text-gray-300 text-center mb-8">
          Choose from our carefully curated selection of Kenyan adventures
        </p>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {locations.map((location) => (
            <button
              key={location}
              onClick={() => setFilter(location)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === location
                  ? "bg-yellow-500 text-black"
                  : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
            >
              {location === "all" ? "All Tours" : location}
            </button>
          ))}
        </div>

        {/* Trips Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTrips.map((trip) => (
            <TripCard key={trip.id} trip={trip} onSelect={setSelectedTrip} />
          ))}
        </div>

        {/* Booking Modal */}
        <BookingModal
          trip={selectedTrip}
          onClose={() => setSelectedTrip(null)}
        />
      </div>
    </div>
  );
}