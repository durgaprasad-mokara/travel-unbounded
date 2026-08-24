import Image from "next/image";
import Link from "next/link";

export default function Hero({ 
  headline = "India's Most Trusted Experiential Travel Experts", 
  subheading = "Discover journeys built around people, culture, and unforgettable experiences.", 
  imageSrc = "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2000&auto=format&fit=crop",
  showCta = true
}) {
  return (
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center">
      <div className="absolute inset-0 z-0">
        <Image
          src={imageSrc}
          alt="Travel Hero Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
          {headline}
        </h1>
        <p className="text-xl md:text-2xl text-gray-100 mb-10 drop-shadow-md">
          {subheading}
        </p>
        {showCta && (
          <Link
            href="/contact"
            className="inline-block bg-teal-600 text-white hover:bg-teal-700 px-8 py-4 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-xl"
          >
            Plan Your Trip
          </Link>
        )}
      </div>
    </section>
  );
}
