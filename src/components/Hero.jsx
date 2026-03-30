export default function Hero() {
  const scrollToTrips = () => {
    const tripsSection = document.getElementById("trips");
    if (tripsSection) {
      tripsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="pride-tours-app\public\Group.jpeg"
          alt="Kenyan Safari"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative text-center text-white px-4">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Discover the Magic of Kenya
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
          Experience unforgettable safaris, pristine beaches, and authentic cultural adventures with Pride Tours
        </p>
        <button
          onClick={scrollToTrips}
          className="bg-yellow-500 text-black px-8 py-3 rounded-full font-semibold text-lg hover:bg-yellow-400 transition-all transform hover:scale-105"
        >
          Explore Our Tours
        </button>
      </div>
    </div>
  );
}