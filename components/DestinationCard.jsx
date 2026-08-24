import Image from "next/image";
import Link from "next/link";

export default function DestinationCard({ destination }) {
  const { name, image, description, price } = destination;
  
  // Format price
  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(price);

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full border border-gray-100">
      <div className="relative h-56 w-full overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
        <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white drop-shadow-md">
          {name}
        </h3>
      </div>
      <div className="p-5 flex flex-col flex-grow">
        <p className="text-gray-600 text-sm mb-4 flex-grow">{description}</p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Starting from</p>
            <p className="text-lg font-bold text-teal-700">{formattedPrice}</p>
          </div>
          <Link
            href="/contact"
            className="px-4 py-2 bg-teal-50 text-teal-700 hover:bg-teal-600 hover:text-white rounded-lg text-sm font-semibold transition-colors duration-300"
          >
            Enquire
          </Link>
        </div>
      </div>
    </div>
  );
}
