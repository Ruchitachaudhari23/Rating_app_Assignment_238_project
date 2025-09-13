import { Link } from "react-router-dom";

export default function LandingPage() {
  return (
    <div className="w-full min-h-screen bg-black text-white">
      {/* Navbar */}
      <nav className="fixed w-full top-0 left-0 bg-black/70 backdrop-blur-md z-50 shadow">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-purple-400">Rating Web App</h1>
          <ul className="flex space-x-6 text-sm font-medium">
            <li>
              <a
                href="#home"
                className="hover:text-purple-400 transition-colors duration-200"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-purple-400 transition-colors duration-200"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#process"
                className="hover:text-purple-400 transition-colors duration-200"
              >
                How it Works
              </a>
            </li>
            <li>
              <Link
                to="/login"
                className="hover:text-purple-400 transition-colors duration-200"
              >
                Sign In / Sign Up
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-br from-purple-900 via-black to-purple-800"
      >
        <h1 className="text-6xl md:text-7xl font-extrabold mb-6 text-white drop-shadow-lg">
          Rate. Review. Discover.
        </h1>
        <p className="text-lg md:text-xl max-w-xl mb-8 text-gray-300">
          A modern platform to rate and review stores with ease. Share your
          experience, help others choose better.
        </p>
        <Link
          to="/signup"
          className="px-6 py-3 rounded-full bg-purple-600 text-white font-semibold hover:bg-purple-700 hover:scale-105 transition"
        >
          Get Started
        </Link>
      </section>

      {/* About */}
      <section
        id="about"
        className="h-screen flex flex-col justify-center items-center text-center px-6 bg-black"
      >
        <h2 className="text-4xl font-bold mb-6 text-purple-400">About Us</h2>
        <p className="max-w-2xl text-lg text-gray-300">
          The Rating Web App connects customers with store owners. Users can
          rate and review their favorite stores, while store owners can track
          performance and improve services.
        </p>
      </section>

      {/* Process */}
      <section
        id="process"
        className="h-screen flex flex-col justify-center items-center text-center px-6 bg-gradient-to-r from-purple-800 to-black"
      >
        <h2 className="text-4xl font-bold mb-10 text-purple-300">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-10 max-w-5xl">
          {[
            ["1. Sign Up", "Create an account as user, store owner, or admin."],
            ["2. Rate & Review", "Browse stores, leave ratings, write reviews."],
            ["3. Discover", "Find top-rated stores from real feedback."],
          ].map(([title, text], i) => (
            <div
              key={i}
              className="bg-gray-900/80 rounded-lg p-6 shadow hover:scale-105 hover:shadow-purple-500/40 transition"
            >
              <h3 className="text-2xl font-semibold mb-4 text-purple-400">
                {title}
              </h3>
              <p className="text-gray-300">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-6 text-center text-sm text-gray-400 w-full">
        © {new Date().getFullYear()} Rating Web App. All rights reserved.
      </footer>
    </div>
  );
}

