import BookingForm from "@/components/BookingForm";

export const metadata = {
  title: "Plan Your Trip | Travel Unbounded",
  description: "Book your next adventure with Travel Unbounded. Submit an enquiry and our travel experts will contact you.",
};

export default function ContactPage() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Start Your Journey</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Fill out the form below and one of our travel experts will get back to you within 24 hours with a personalized itinerary.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <BookingForm />
        </div>
      </div>
    </div>
  );
}
