"use client";

import { locations } from "@/lib/data";
import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function LocationsPage() {
  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      <div className="bg-stone-900 text-white py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">Our Locations</h1>
        <p className="text-stone-400 max-w-2xl mx-auto px-4">
          Visit us at one of our premium locations.
        </p>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* List of Locations */}
          <div className="space-y-8">
            {locations.map((location) => (
              <div key={location.id} className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <h2 className="text-2xl font-serif font-bold text-stone-900 mb-4">{location.name}</h2>
                
                <div className="space-y-4 text-stone-600 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-amber-600 mt-1" />
                    <p>{location.address}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-amber-600" />
                    <p>{location.phone}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-amber-600" />
                    <p>{location.openingHours}</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button variant="primary">Order Online</Button>
                  <Button variant="outline">Get Directions</Button>
                </div>
              </div>
            ))}
          </div>

          {/* Map Placeholder */}
          <div className="bg-stone-200 rounded-xl overflow-hidden h-[500px] relative">
            <div className="absolute inset-0 flex items-center justify-center text-stone-500">
              <div className="text-center">
                <MapPin className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Interactive Map Integration</p>
                <p className="text-sm">(Requires API Key)</p>
              </div>
            </div>
            {/* In a real app, this would be a Google Maps component */}
            <iframe
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0, opacity: 0.6 }}
              src={`https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=New+York,NY`}
              allowFullScreen
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
}
