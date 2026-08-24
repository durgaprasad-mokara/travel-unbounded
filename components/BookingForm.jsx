"use client";

import { useState } from "react";

export default function BookingForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    countryCode: "+91",
    contactNumber: "",
    email: "",
    dateOfTravel: "",
    numberOfPeople: 1,
    hotelCategory: "Standard",
    numberOfChildren: 0,
  });

  const [status, setStatus] = useState("idle"); // idle, submitting, success, error
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic client validation (additional to HTML5)
    const travelDate = new Date(formData.dateOfTravel);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (travelDate <= today) {
      setErrorMessage("Travel date must be in the future.");
      setStatus("error");
      return;
    }

    if (formData.numberOfPeople < 1) {
      setErrorMessage("Number of people must be at least 1.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const contentType = res.headers.get("content-type");
      let data;
      
      if (contentType && contentType.includes("application/json")) {
        data = await res.json();
      }

      if (!res.ok) {
        throw new Error(data?.message || `Server error: ${res.status} ${res.statusText}`);
      }

      setStatus("success");
      setFormData({
        fullName: "",
        countryCode: "+91",
        contactNumber: "",
        email: "",
        dateOfTravel: "",
        numberOfPeople: 1,
        hotelCategory: "Standard",
        numberOfChildren: 0,
      });
    } catch (err) {
      console.log("Form submission failed:", err.message);
      setStatus("error");
      setErrorMessage(err.message || "Something went wrong while submitting your enquiry. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-teal-50 border border-teal-200 text-teal-800 rounded-xl p-8 text-center shadow-sm">
        <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h3 className="text-2xl font-bold mb-2">Enquiry Submitted Successfully!</h3>
        <p className="text-teal-700">
          Thank you! Our travel expert will contact you within 24 hours to plan your perfect trip.
        </p>
        <button 
          onClick={() => setStatus("idle")}
          className="mt-6 px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
        >
          Submit Another Enquiry
        </button>
      </div>
    );
  }

  // Get tomorrow's date for the min attribute of date input
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Plan Your Trip</h2>
      
      {status === "error" && (
        <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded-r-md">
          <p>{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            required
            value={formData.fullName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
            placeholder="John Doe"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-1">
              Contact Number <span className="text-red-500">*</span>
            </label>
            <div className="flex">
              <select
                name="countryCode"
                value={formData.countryCode}
                onChange={handleChange}
                className="px-3 py-2 border border-gray-300 rounded-l-lg border-r-0 bg-gray-50 focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none"
              >
                <option value="+91">+91 (IN)</option>
                <option value="+1">+1 (US)</option>
                <option value="+44">+44 (UK)</option>
                <option value="+61">+61 (AU)</option>
              </select>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                required
                pattern="[0-9]{7,15}"
                title="Please enter a valid phone number (7 to 15 digits)"
                value={formData.contactNumber}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
                placeholder="9876543210"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
              placeholder="john@example.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="dateOfTravel" className="block text-sm font-medium text-gray-700 mb-1">
              Date of Travel <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="dateOfTravel"
              name="dateOfTravel"
              required
              min={minDate}
              value={formData.dateOfTravel}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
            />
          </div>
          
          <div>
            <label htmlFor="hotelCategory" className="block text-sm font-medium text-gray-700 mb-1">
              Hotel Category
            </label>
            <select
              id="hotelCategory"
              name="hotelCategory"
              value={formData.hotelCategory}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all bg-white"
            >
              <option value="Standard">Standard</option>
              <option value="Deluxe">Deluxe</option>
              <option value="Luxury">Luxury</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div>
            <label htmlFor="numberOfPeople" className="block text-sm font-medium text-gray-700 mb-1">
              Adults <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              id="numberOfPeople"
              name="numberOfPeople"
              required
              min="1"
              value={formData.numberOfPeople}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
            />
          </div>

          <div>
            <label htmlFor="numberOfChildren" className="block text-sm font-medium text-gray-700 mb-1">
              Children
            </label>
            <input
              type="number"
              id="numberOfChildren"
              name="numberOfChildren"
              min="0"
              value={formData.numberOfChildren}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className={`w-full py-3 px-4 rounded-lg text-white font-bold text-lg shadow-md transition-all ${
            status === "submitting" 
              ? "bg-teal-400 cursor-not-allowed" 
              : "bg-teal-600 hover:bg-teal-700 hover:shadow-lg"
          }`}
        >
          {status === "submitting" ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Submitting...
            </span>
          ) : (
            "Submit Enquiry"
          )}
        </button>
      </form>
    </div>
  );
}
