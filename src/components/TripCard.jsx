export default function TripCard({ trip, onSelect }) {
  const leftSpots = trip.capacity - trip.booked;
  
  return (
    <div className="bg-gray-900 rounded-xl overflow-hidden shadow-lg hover:transform hover:scale-105 transition-all duration-300">
      <img 
        src={trip.image} 
        alt={trip.title} 
        className="w-full h-48 object-cover"
      />
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white">{trip.title}</h3>
          <span className="text-yellow-500 font-semibold">KES {trip.price.toLocaleString()}</span>
        </div>
        
        <div className="flex items-center text-gray-400 text-sm mb-2">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"/>
          </svg>
          <span>{trip.location}</span>
          <span className="mx-2">•</span>
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M13 3h-2v10h2V3zm-4 0H7v10h2V3zM3 3h2v10H3V3zm12 0h-2v10h2V3z"/>
          </svg>
          <span>{trip.duration}</span>
        </div>
        
        <p className="text-gray-300 text-sm mb-4 line-clamp-2">
          {trip.description}
        </p>
        
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-400">
            {leftSpots} spots left
          </span>
          <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
            <div 
              className="h-full bg-yellow-500 rounded-full"
              style={{ width: `${(trip.booked / trip.capacity) * 100}%` }}
            ></div>
          </div>
        </div>
        
        <button
          onClick={() => onSelect(trip)}
          className="w-full bg-yellow-500 text-black py-2 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}