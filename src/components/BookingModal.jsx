import { useState } from "react";

export default function BookingModal({ trip, onClose }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    travelers: 1,
    date: ""
  });

  if (!trip) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const message = `Hello Pride Tours! I'd like to book the ${trip.title} trip.\n\nDetails:\nName: ${formData.name}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nTravelers: ${formData.travelers}\nPreferred Date: ${formData.date}\n\nTotal: KES ${(trip.price * formData.travelers).toLocaleString()}`;
    
    const whatsappUrl = `https://wa.me/254700000000?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const totalPrice = trip.price * formData.travelers;
  const leftSpots = trip.capacity - trip.booked;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-white">Book Your Adventure</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-2xl"
            >
              ×
            </button>
          </div>
          
          <div className="mb-6">
            <h3 className="text-yellow-500 font-semibold">{trip.title}</h3>
            <p className="text-gray-300 text-sm">{trip.location} • {trip.duration}</p>
            <p className="text-gray-400 text-sm mt-2">
              <span className="text-yellow-500">{leftSpots}</span> spots remaining
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-white text-sm mb-2">Full Name *</label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Email *</label>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Phone Number *</label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Number of Travelers *</label>
              <input
                type="number"
                name="travelers"
                min="1"
                max={leftSpots}
                required
                value={formData.travelers}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              />
            </div>

            <div>
              <label className="block text-white text-sm mb-2">Preferred Date *</label>
              <select
                name="date"
                required
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              >
                <option value="">Select a date</option>
                {trip.departureDates.map((date) => (
                  <option key={date} value={date}>
                    {new Date(date).toLocaleDateString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="flex justify-between text-white mb-2">
                <span>Price per person:</span>
                <span>KES {trip.price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-white font-bold">
                <span>Total:</span>
                <span className="text-yellow-500">KES {totalPrice.toLocaleString()}</span>
              </div>
            </div>

            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <p className="text-yellow-500 text-sm font-semibold mb-2">Payment Instructions:</p>
              <p className="text-gray-300 text-sm">
                Paybill: <span className="text-white font-semibold">123456</span><br />
                Account: <span className="text-white font-semibold">Pride Tours</span><br />
                Amount: <span className="text-white font-semibold">KES {totalPrice.toLocaleString()}</span>
              </p>
              <p className="text-gray-400 text-xs mt-2">
                After payment, click submit to confirm your booking via WhatsApp
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-yellow-500 text-black py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Confirm Booking via WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}