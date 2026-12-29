import { useState } from 'react';
import { ArrowRight, Check, MessageCircle, Phone } from 'lucide-react';
import { PROPERTY_INFO, ROOM_OPTIONS, buildWhatsAppUrl } from '../data/siteData';
import { PageRoute, RoomCategory } from '../types/site';
import { SafeImage } from '../components/SafeImage';

interface RoomsPageProps {
  onNavigate: (route: PageRoute, roomId?: string) => void;
}

type FilterOption = 'all' | RoomCategory;

const FILTERS: Array<{ id: FilterOption; label: string }> = [
  { id: 'all', label: 'All Stays' },
  { id: 'private', label: 'Private Rooms' },
  { id: 'family', label: 'Family Suites' },
  { id: 'group', label: 'Group Halls' },
];

export function RoomsPage({ onNavigate }: RoomsPageProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const visibleRooms =
    filter === 'all' ? ROOM_OPTIONS : ROOM_OPTIONS.filter((r) => r.category === filter);

  return (
    <div className="animate-page-in max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <header className="max-w-2xl space-y-4 pb-10 border-b border-[#E7E5E0]">
        <p className="text-xs font-medium tracking-wider text-[#9A5B13]">Rooms & Stays</p>
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1C1B19]">
          Clean, unhurried rooms for every kind of yatra.
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          Choose between simple private rooms, spacious family suites, and coordinated group halls opposite Tera Panthi Kothi. All rates shown below are indicative — please confirm exact tariff and availability by phone.
        </p>
      </header>

      {/* Functional filter segmented control */}
      <div className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter room types"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EFECE6]"
        >
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] text-[#1C1B19] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1B19]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#57534E] tabular-nums">
          Showing {visibleRooms.length} {visibleRooms.length === 1 ? 'stay option' : 'stay options'}
        </p>
      </div>

      {/* Room showcase list — alternating spacious editorial layout */}
      <div className="space-y-14">
        {visibleRooms.map((room, idx) => {
          const isReversed = idx % 2 === 1;
          const waMessage = `Namaste, I would like to check availability and confirm tariff for "${room.name}" (${room.occupancy}) at Sanwaliya Guest House, Madhuban.`;

          return (
            <article
              key={room.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch pb-14 border-b border-[#E7E5E0] last:border-b-0"
            >
              <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                <div className="aspect-[4/3] lg:h-full w-full overflow-hidden border border-[#E7E5E0] bg-[#EFECE6]">
                  <SafeImage
                    src={room.image}
                    alt={room.imageAlt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-6 flex flex-col justify-center space-y-5 ${isReversed ? 'lg:order-1' : ''}`}>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-medium text-[#9A5B13]">{room.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{room.occupancy}</span>
                  <span aria-hidden="true">·</span>
                  <span>{room.bedding}</span>
                </div>

                <h2 className="font-serif text-3xl font-medium text-[#1C1B19]">{room.name}</h2>

                <p className="text-sm md:text-base text-[#57534E] leading-relaxed">
                  {room.summary}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 pt-1">
                  {room.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[#1C1B19]">
                      <Check className="w-4 h-4 text-[#1F4D3A] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-5 border-t border-[#E7E5E0] flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div className="tabular-nums">
                    <p className="text-xs text-[#57534E]">Indicative Tariff</p>
                    <p className="text-2xl font-serif font-medium text-[#1C1B19] mt-0.5">
                      ₹{room.indicativeRateMin.toLocaleString('en-IN')} – ₹{room.indicativeRateMax.toLocaleString('en-IN')}
                    </p>
                    <p className="text-xs text-[#57534E]">
                      {room.rateUnit} · Subject to confirmation by phone
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onNavigate('contact', room.id)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#1F4D3A] text-white text-xs font-semibold hover:bg-[#16392A] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Request Booking
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <a
                      href={buildWhatsAppUrl(waMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#E7E5E0] text-[#1C1B19] text-xs font-semibold hover:bg-[#EFECE6] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#1F4D3A]" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Group yatra note */}
      <section className="mt-14 bg-[#FFFFFF] border border-[#E7E5E0] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h3 className="font-serif text-2xl font-medium text-[#1C1B19]">
            Planning a Sangh or Group Yatra?
          </h3>
          <p className="text-sm text-[#57534E] leading-relaxed">
            For groups of 10 or more pilgrims, we arrange combined rooms, extra mattresses, coordinated luggage handling, and customized tariff options.
          </p>
        </div>
        <a
          href={`tel:${PROPERTY_INFO.primaryPhoneRaw}`}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1C1B19] text-white text-sm font-semibold hover:bg-[#33312E] transition-colors whitespace-nowrap tabular-nums shrink-0"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          Call {PROPERTY_INFO.primaryPhoneDisplay}
        </a>
      </section>
    </div>
  );
}
