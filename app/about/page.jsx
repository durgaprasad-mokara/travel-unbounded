import Image from "next/image";
import Link from "next/link";
import WhyChooseUs from "@/components/WhyChooseUs";
import OfficeCard from "@/components/OfficeCard";

export const metadata = {
  title: "About Travel Unbounded",
  description: "Learn about Travel Unbounded, India's most trusted experiential travel experts.",
};

export default function AboutPage() {
  const offices = [
    {
      city: "Bengaluru",
      type: "Headquarters",
      lines: ["541, 7th Main Rd, HAL 2nd Stage", "Indiranagar, Bengaluru – 560008"],
      country: "India"
    },
    {
      city: "Kochi",
      type: "Kerala Office",
      lines: ["LR Towers, S Janatha Road", "Palavivatton, Kochi – 682025"],
      country: "India"
    },
    {
      city: "Nairobi",
      type: "Kenya Office",
      lines: ["Westpark Towers, Muthithi Road", "Nairobi, P.O. Box 6950", "Postal Code 00100"],
      country: "Kenya"
    }
  ];

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Section */}
      <section className="relative py-32 bg-teal-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2000&auto=format&fit=crop"
            alt="Travel Journey"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Story</h1>
          <p className="text-xl text-teal-100">
            India's Most Trusted Experiential Travel Experts
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="prose prose-lg text-gray-700 mx-auto">
          <p className="text-2xl text-gray-900 font-medium leading-relaxed text-center mb-10">
            "Travel Unbounded was born from a simple belief — that the best journeys aren't sold from a catalogue. They're built around the people taking them."
          </p>
          
          <div className="space-y-6">
            <p>
              Headquartered in Bangalore with offices in Kerala and Nairobi, we design trips that blend comfort, culture, and raw nature. Every destination, resort, and activity we recommend has been personally experienced by our team.
            </p>
            <p>
              From spotting the Big Five at dawn in the Masai Mara to cruising Ha Long Bay at sunset — we go where real stories are written, and we bring you along.
            </p>
          </div>
        </div>
      </section>

      <WhyChooseUs />

      {/* Office Locations */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Offices</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {offices.map((office, index) => (
              <OfficeCard 
                key={index}
                city={office.city}
                type={office.type}
                lines={office.lines}
                country={office.country}
              />
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Link
              href="/contact"
              className="inline-block bg-teal-600 text-white hover:bg-teal-700 px-8 py-4 rounded-full text-lg font-bold transition-all shadow-md"
            >
              Start Planning
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
