import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-teal-800 tracking-tight">
              Travel Unbounded
            </Link>
          </div>
          <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
            <Link
              href="/"
              className="text-gray-700 hover:text-teal-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-gray-700 hover:text-teal-600 px-3 py-2 text-sm font-medium transition-colors"
            >
              About Us
            </Link>
            <Link
              href="/contact"
              className="bg-teal-600 text-white hover:bg-teal-700 px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-md hover:shadow-lg"
            >
              Plan Your Trip
            </Link>
          </div>
          {/* Mobile menu button could be added here */}
        </div>
      </div>
    </nav>
  );
}
