"use client";

import { Button } from "@/components/ui/Button";

export default function ReservationsPage() {
  return (
    <div className="min-h-screen bg-stone-50 py-20">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white p-8 rounded-xl shadow-sm">
          <h1 className="text-3xl font-serif font-bold text-stone-900 mb-6 text-center">Book a Table</h1>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Date</label>
                <input type="date" className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-stone-700 mb-2">Time</label>
                <input type="time" className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none" />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Guests</label>
              <select className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none">
                {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Name</label>
              <input type="text" className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none" placeholder="John Doe" />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Email</label>
              <input type="email" className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none" placeholder="john@example.com" />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Phone</label>
              <input type="tel" className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none" placeholder="+1 (555) 000-0000" />
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-700 mb-2">Special Requests</label>
              <textarea className="w-full px-4 py-2 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-600 focus:border-transparent outline-none h-32" placeholder="Allergies, special occasions, etc."></textarea>
            </div>

            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">
              Confirm Reservation
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
