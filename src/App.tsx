import { ChevronRight } from "lucide-react";
import { BrandMark } from "./components/BrandMark";
import { SectionTitle } from "./components/SectionTitle";
import { ItineraryDayCard } from "./components/ItineraryDayCard";
import { itinerary } from "./data/itinerary";

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center p-6 lg:p-8 hover:bg-gold/5 transition-all duration-300 group">
      <div className="flex-shrink-0 mr-4">
        <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform">
          <div className="w-2 h-2 rounded-full bg-gold" />
        </div>
      </div>
      <div>
        <div className="text-xs font-medium text-gold uppercase tracking-wider mb-1">{label}</div>
        <div className="text-sm font-medium text-charcoal">{value}</div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-cream">
      {/* HERO */}
      <section className="relative min-h-screen w-full overflow-hidden bg-charcoal">
        <div className="absolute inset-0">
          <img
            alt="African Safari"
            className="w-full h-full object-cover"
            src="/images/hero-safari.jpg"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/40 to-charcoal/80" />
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 sm:px-10 text-center">
          <div className="mb-8">
            <BrandMark />
          </div>

          <div className="pretitle mb-4 text-white/80">EXCLUSIVE PRIVATE SAFARI</div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-light text-white mb-4 leading-tight max-w-4xl font-serif">
            Southern Africa Festive Private Luxury Safari
          </h1>

          <p className="text-lg sm:text-xl text-white/80 mb-6 italic font-serif">
            A Fully Private, Curated Festive Journey
          </p>

          <div className="w-16 h-px bg-gold mb-8" />

          <div className="text-white/90 text-sm sm:text-base tracking-wider mb-10">
            23 December 2026 – 05 January 2027
          </div>

          <a
            href="#itinerary"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-white text-sm tracking-wider uppercase font-medium hover:bg-gold-dark transition-all duration-300 hover:-translate-y-0.5"
          >
            View Itinerary
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* SUMMARY CARDS */}
      <div className="relative z-20 -mt-16 mx-4 sm:mx-8 lg:mx-16">
        <div className="glass-effect shadow-xl overflow-hidden border border-border">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border">
            <InfoCard label="Dates" value="23 December 2026 – 05 January 2027" />
            <InfoCard label="Travelers" value="6 Guests (Private Group)" />
            <InfoCard label="Destinations" value="5 Locations" />
          </div>
        </div>
      </div>

      {/* YOUR JOURNEY */}
      <section className="section-padding bg-cream">
        <div className="container-custom">
          <SectionTitle
            pretitle="YOUR JOURNEY"
            title="A Family Safari Like No Other"
            subtitle="Throughout Southern Africa, all guiding, transfers, and safari vehicles are private for your group. This is a fully private luxury safari experience from start to finish."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              ["All Private Transfers", "Door-to-door service"],
              ["Private Safari Vehicles", "Dedicated to your group"],
              ["All Flights & Charters", "Scheduled & Mack Air"],
              ["All Meals & Beverages", "At all lodges"],
            ].map(([h, t]) => (
              <div key={h} className="text-center p-6 bg-white rounded-sm shadow-sm hover:shadow-md transition-shadow duration-300 border border-border">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-4">
                  <div className="w-2.5 h-2.5 rounded-full bg-gold" />
                </div>
                <div className="text-sm font-medium text-charcoal mb-1">{h}</div>
                <div className="text-xs text-text-light">{t}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ROUTE OVERVIEW */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <SectionTitle pretitle="YOUR ROUTE" title="Journey Overview" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              ["3 Nights", "Cape Town", "Aerial & Culinary"],
              ["2 Nights", "Okavango Delta", "Water Safari"],
              ["2 Nights", "Savute", "Predator Country"],
              ["1 Night", "Victoria Falls", "New Year's Eve"],
              ["4 Nights", "Sabi Sands", "Big Five Finale"],
            ].map(([n, place, note]) => (
              <div key={place} className="bg-cream p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 border border-border">
                <div className="text-xs text-gold uppercase tracking-wider mb-2">{n}</div>
                <div className="text-lg font-medium text-charcoal mb-1 font-serif">{place}</div>
                <div className="text-xs text-text-light">{note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ITINERARY */}
      <section id="itinerary" className="section-padding bg-cream">
        <div className="container-custom">
          <SectionTitle pretitle="DAY BY DAY" title="Detailed Itinerary" />
          <div className="space-y-16 lg:space-y-24">
            {itinerary.map((d, idx) => (
              <ItineraryDayCard
                key={d.day}
                day={d}
                side={idx % 2 === 0 ? "left" : "right"}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-charcoal text-white/80">
        <div className="container-custom flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-sm tracking-wider">CREW UP Travel</div>
          <div className="text-xs text-white/60">Template reconstructed from the provided static export.</div>
        </div>
      </footer>
    </div>
  );
}
