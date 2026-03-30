import trips from "../data/trips";
import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import BookingModal from "../components/BookingModal";

export default function TripDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const trip = trips.find((t) => t.id === parseInt(id));
  const [showBooking, setShowBooking] = useState(false);

  if (!trip) {
    return (
      <div className="bg-black min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white text-xl mb-4">Trip not found</p>
          <button
            onClick={() => navigate("/")}
            className="bg-yellow-500 text-black px-6 py-2 rounded-lg"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const leftSpots = trip.capacity - trip.booked;

  return (
    <div className="bg-black min-h-screen pt-20">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <button
          onClick={() => navigate("/")}
          className="text-yellow-500 hover:text-yellow-400 mb-6 inline-flex items-center"
        >
          ← Back to Trips
        </button>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Image */}
          <div>
            <img
              src={trip.image}
              alt={trip.title}
              className="w-full h-96 object-cover rounded-xl"
            />
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">{trip.title}</h1>
            <div className="flex items-center text-gray-400 mb-4">
              <span>{trip.location}</span>
              <span className="mx-2">•</span>
              <span>{trip.duration}</span>
            </div>
            
            <p className="text-gray-300 mb-6">{trip.description}</p>
            
            <div className="bg-gray-900 rounded-xl p-6 mb-6">
              <h3 className="text-white font-semibold mb-3">What's Included:</h3>
              <ul className="space-y-2">
                {trip.included.map((item, index) => (
                  <li key={index} className="text-gray-300 flex items-center">
                    <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/>
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex justify-between items-center mb-6">
              <div>
                <p className="text-gray-400 text-sm">Price per person</p>
                <p className="text-yellow-500 text-3xl font-bold">
                  KES {trip.price.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-gray-400 text-sm">Available spots</p>
                <p className={`text-xl font-semibold ${leftSpots < 5 ? 'text-red-500' : 'text-green-500'}`}>
                  {leftSpots} / {trip.capacity}
                </p>
              </div>
            </div>

            <button
              onClick={() => setShowBooking(true)}
              disabled={leftSpots === 0}
              className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                leftSpots > 0
                  ? "bg-yellow-500 text-black hover:bg-yellow-400"
                  : "bg-gray-600 text-gray-400 cursor-not-allowed"
              }`}
            >
              {leftSpots > 0 ? "Book This Trip" : "Fully Booked"}
            </button>
          </div>
        </div>

        {/* Departure Dates */}
        <div className="mt-12 bg-gray-900 rounded-xl p-6">
          <h3 className="text-white font-semibold mb-4">Available Departure Dates</h3>
          <div className="flex flex-wrap gap-3">
            {trip.departureDates.map((date) => (
              <div key={date} className="bg-gray-800 px-4 py-2 rounded-lg">
                <p className="text-white">{new Date(date).toLocaleDateString()}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Modal */}
        <BookingModal
          trip={showBooking ? trip : null}
          onClose={() => setShowBooking(false)}
        />
      </div>
    </div>
  );
}