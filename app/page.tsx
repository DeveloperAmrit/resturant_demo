import Hero from "@/components/features/Hero";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      
      {/* Placeholder for other sections */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4 text-stone-900">Our Philosophy</h2>
          <p className="text-stone-600 max-w-2xl mx-auto">
            We believe in the power of food to bring people together. Our chefs use only the freshest, locally sourced ingredients to create dishes that are both innovative and comforting.
          </p>
        </div>
      </section>
    </div>
  );
}
