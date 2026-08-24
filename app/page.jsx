import { destinations } from "@/data/destinations";
import Hero from "@/components/Hero";
import DestinationSection from "@/components/DestinationSection";

export default function Home() {
  const indiaDestinations = destinations.filter((d) => d.category === "india");
  const intlDestinations = destinations.filter((d) => d.category === "international");

  return (
    <div className="flex flex-col w-full">
      <Hero 
        headline="India's Most Trusted Experiential Travel Experts"
        subheading="Discover journeys built around people, culture, and unforgettable experiences."
        imageSrc="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2000&auto=format&fit=crop"
      />

      <DestinationSection 
        title="Discover India"
        description="From the snow-capped peaks of the Himalayas to the tranquil backwaters of Kerala."
        destinations={indiaDestinations}
        bgClass="bg-slate-50"
      />

      <DestinationSection 
        title="International Getaways"
        description="Explore the wonders of the world with our carefully curated international packages."
        destinations={intlDestinations}
        bgClass="bg-white"
      />
    </div>
  );
}
