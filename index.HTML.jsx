import React from "react";

export default function LandscapingWebsite() {
  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section className="bg-green-700 text-white py-20 px-6 text-center">
        <div className="flex flex-col items-center mb-4">
          <img src="/logo.png" alt="S&S Landscaping Logo" className="w-32 md:w-40 mb-4" />
          <h1 className="text-4xl md:text-6xl font-bold">S&S Landscaping + Design</h1>
        </div>
        <p className="text-lg md:text-xl mb-6">Professional Landscaping & Outdoor Design Services in Suffolk County, Long Island</p>
        <button className="bg-white text-green-700 px-6 py-3 rounded-2xl font-semibold shadow-lg">
          Get a Free Estimate
        </button>
      </section>

      {/* Services Section */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {[
            "Landscape Design",
            "Lawn Care & Maintenance",
            "Mulching & Cleanups",
            "Garden Installations",
            "Sod & Planting",
            "Hardscaping",
          ].map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-md text-center">
              <h3 className="text-xl font-semibold">{service}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Why Choose Us?</h2>
        <p className="max-w-3xl mx-auto text-lg">
          At S&S Landscaping, we take pride in delivering high-quality outdoor
          spaces that enhance your home's beauty and value. Reliable, affordable, and detail-oriented service you can trust across Suffolk County, Long Island.
        </p>
      </section>

      {/* Contact Section */}
      <section className="bg-green-700 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
        <p className="mb-2">Call or text for a free estimate</p>
        <p className="text-2xl font-semibold mb-4">631-829-5981</p>
        <p>sslandscapesny@gmail.com</p>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-4">
        <p>© {new Date().getFullYear()} S&S Landscaping + Design. All rights reserved.</p>
      </footer>
    </div>
  );
}
