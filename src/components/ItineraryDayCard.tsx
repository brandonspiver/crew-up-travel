import { Hotel, Plane, Binoculars } from "lucide-react";
import type { ItineraryDay } from "../data/itinerary";

function TagIcon({ kind }: { kind: "hotel" | "plane" | "safari" }) {
  const cls = "w-4 h-4 text-gold";
  if (kind === "hotel") return <Hotel className={cls} />;
  if (kind === "plane") return <Plane className={cls} />;
  return <Binoculars className={cls} />;
}

export function ItineraryDayCard({ day, side }: { day: ItineraryDay; side: "left" | "right" }) {
  const isLeft = side === "left";
  return (
    <div className="relative flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
      <div className={`w-full lg:w-1/2 ${isLeft ? "" : "lg:order-last"}`}>
        <div className="relative group overflow-hidden rounded-sm shadow-lg">
          <img
            alt={day.title}
            className="w-full h-64 sm:h-72 object-cover transition-transform duration-700 group-hover:scale-105"
            src={day.image}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-sm">
            <span className="text-xs font-medium text-charcoal">{day.location}</span>
          </div>
        </div>
      </div>

      <div className={`w-full lg:w-1/2 ${isLeft ? "lg:pl-4" : "lg:pr-4"} pt-2`}>
        <div className="flex items-center gap-3 mb-4">
          <span className="px-4 py-1.5 bg-charcoal text-white text-xs font-medium tracking-wider uppercase rounded-sm">
            Day {day.day}
          </span>
          <span className="text-sm text-text-light">{day.date}</span>
        </div>

        <h3 className="text-2xl sm:text-3xl text-charcoal mb-3 font-serif">{day.title}</h3>

        <div className="flex items-center gap-2 mb-5">
          <div className="w-8 h-px bg-gold" />
          <span className="text-sm font-medium text-gold uppercase tracking-wider">
            {day.subtitle}
          </span>
        </div>

        <ul className="space-y-3 mb-5">
          {day.bullets.map((b) => (
            <li key={b} className="flex items-start gap-3 text-text-light">
              <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
              <span className="text-sm leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>

        {day.tag ? (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cream rounded-sm border border-border">
            <TagIcon kind={day.tag.icon} />
            <span className="text-sm text-charcoal">{day.tag.text}</span>
          </div>
        ) : null}
      </div>
    </div>
  );
}
