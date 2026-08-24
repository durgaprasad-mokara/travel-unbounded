export default function OfficeCard({ city, type, lines, country }) {
  return (
    <div className="border border-gray-200 rounded-xl p-8 bg-white shadow-sm hover:shadow-md transition-shadow">
      <h3 className="text-2xl font-bold text-teal-800 mb-4">{city}</h3>
      <p className="text-sm text-teal-600 font-semibold mb-2 uppercase tracking-wide">{type}</p>
      <address className="not-italic text-gray-600 space-y-1">
        {lines.map((line, index) => (
          <p key={index}>{line}</p>
        ))}
        <p>{country}</p>
      </address>
    </div>
  );
}
