import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Trips from "./Trips";

export default function Home() {
  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <Trips />
      
      {/* Contact Section */}
      <div id="contact" className="bg-gray-900 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready for Adventure?</h2>
          <p className="text-gray-300 mb-8">
            Contact us today and let's plan your perfect Kenyan experience
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <a
              href="tel:+254700000000"
              className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition-colors"
            >
              Call Us Now
            </a>
            <a
              href="https://wa.me/254700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-500 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}