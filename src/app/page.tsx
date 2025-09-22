export default function Home() {
  return (
    <main className="min-h-screen bg-yellow-50 flex flex-col items-center justify-center p-6">
      {/* Title */}
      <h1 className="text-4xl font-bold text-red-600 mb-4">
        🍕 Pizza Club
      </h1>

      {/* Tagline */}
      <p className="text-lg text-gray-700 mb-6">
        Fresh, Hot & Delicious Pizzas – Made with Love!
      </p>

      {/* Image */}
      <img
        src="https://images.unsplash.com/photo-1601924577421-6fba9fca29e4"
        alt="Pizza"
        className="w-80 rounded-2xl shadow-lg mb-6"
      />

      {/* Button */}
      <button className="bg-red-600 text-white px-6 py-3 rounded-xl shadow-md hover:bg-red-700 transition">
        Order Now
      </button>
    </main>
  );
}
