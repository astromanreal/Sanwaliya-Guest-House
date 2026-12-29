import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react';
import {
  AMENITIES,
  IMAGES,
  PROPERTY_INFO,
  ROOM_OPTIONS,
  buildWhatsAppUrl,
  formatTime12Hour,
} from '../data/siteData';
import { PageRoute, StayPolicyConfig } from '../types/site';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  policies: StayPolicyConfig;
  onNavigate: (route: PageRoute, roomId?: string) => void;
}

export function HomePage({ policies, onNavigate }: HomePageProps) {
  const featuredRooms = ROOM_OPTIONS.slice(0, 3);
  const coreAmenities = AMENITIES.slice(0, 6);

  return (
    <div className="animate-page-in">
      {/* Hero section — dominant full-bleed photographic frame with measured contrast scrim */}
      <section className="relative w-full min-h-[540px] md:min-h-[620px] flex items-end bg-[#161917] overflow-hidden">
        <SafeImage
          src={IMAGES.heroHills}
          alt="Sunrise over misty green Parasnath Hills at Shikharji pilgrimage town in Jharkhand"
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111412]/90 via-[#111412]/45 to-[#111412]/20"
        />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 md:px-8 pt-24 pb-14 md:pb-20">
          <div className="max-w-2xl space-y-5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs md:text-sm text-[#EAE7DF] tracking-wide">
              <span>Madhuban, Shikharji, Jharkhand</span>
              <span aria-hidden="true">·</span>
              <span>Opposite Tera Panthi Kothi</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#EAB308] text-[#EAB308]" aria-hidden="true" />
                {PROPERTY_INFO.ratingLabel}
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.75rem)] leading-[1.08] font-medium text-white tracking-tight">
              A calm, spotless stay for your Shikharji pilgrimage.
            </h1>

            <p className="text-base md:text-lg text-[#E6E3DB] leading-relaxed max-w-xl">
              Budget-friendly private rooms, family suites, and group stay halls right on Main Road — built for early-morning yatra departures and restful returns.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#1C1B19] text-sm font-semibold hover:bg-[#EFECE6] transition-colors whitespace-nowrap cursor-pointer"
              >
                Check Availability
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href={`tel:${PROPERTY_INFO.primaryPhoneRaw}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-white border-b border-white/50 pb-1 hover:border-white transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                {PROPERTY_INFO.primaryPhoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Full-width key facts strip below hero */}
      <section className="border-b border-[#E7E5E0] bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#E7E5E0]">
          <div className="py-5 pr-4 lg:px-6 lg:first:pl-0">
            <p className="text-xs text-[#57534E]">Address</p>
            <p className="text-sm font-semibold text-[#1C1B19] mt-1">House No. 21, Main Road</p>
          </div>
          <div className="py-5 pl-4 lg:px-6">
            <p className="text-xs text-[#57534E]">Directory Rating</p>
            <p className="text-sm font-semibold text-[#1C1B19] mt-1 tabular-nums">
              {PROPERTY_INFO.ratingLabel} · {PROPERTY_INFO.ratingSource}
            </p>
          </div>
          <div className="py-5 pr-4 lg:px-6">
            <p className="text-xs text-[#57534E]">Check-In / Check-Out</p>
            <p className="text-sm font-semibold text-[#1C1B19] mt-1 tabular-nums">
              {formatTime12Hour(policies.checkInTime)} / {formatTime12Hour(policies.checkOutTime)}
            </p>
          </div>
          <div className="py-5 pl-4 lg:px-6 lg:last:pr-0">
            <p className="text-xs text-[#57534E]">Direct Desk</p>
            <p className="text-sm font-semibold text-[#1C1B19] mt-1 tabular-nums">
              {PROPERTY_INFO.primaryPhoneDisplay}
            </p>
          </div>
        </div>
      </section>

      {/* Welcoming Shikharji Pilgrim Narrative — asymmetric split */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-medium tracking-wider text-[#9A5B13]">
              Welcome to Madhuban
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium leading-[1.15] text-[#1C1B19]">
              Thoughtful hospitality rooted in simplicity and respect.
            </h2>
            <p className="text-base text-[#57534E] leading-relaxed">
              Every yatri traveling to Shri Sammed Shikharji deserves a clean bed, reliable electricity, straightforward access to Main Road, and hosts who understand pilgrimage schedules — whether you arrive on a pre-dawn train at Parasnath Station or bring a full family sangh for parikrama.
            </p>
            <p className="text-base text-[#57534E] leading-relaxed">
              Located directly opposite Tera Panthi Kothi at House No. 21, Sanwaliya Guest House keeps rates honest and rooms uncluttered. Pure vegetarian bhojanalays, everyday market stores, and local transport stand just moments from our steps.
            </p>
            <div className="pt-2 flex flex-wrap gap-6">
              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F4D3A] border-b border-[#1F4D3A] pb-0.5 hover:text-[#16392A] transition-colors cursor-pointer"
              >
                Explore location & directions
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('policies')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#57534E] hover:text-[#1C1B19] transition-colors cursor-pointer"
              >
                Adjust timings & house rules
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[4/3] lg:aspect-auto lg:h-full w-full overflow-hidden border border-[#E7E5E0] bg-[#EFECE6]">
              <SafeImage
                src={IMAGES.courtyard}
                alt="Sanwaliya Guest House exterior facade in Madhuban with clean white walls and verandah"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Rooms & Stays */}
      <section className="border-y border-[#E7E5E0] bg-[#FFFFFF]">
        <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-medium tracking-wider text-[#9A5B13]">
                Rooms & Group Stays
              </p>
              <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1B19]">
                Spaces sized for solo yatris, families, and sanghs.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('rooms')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F4D3A] hover:text-[#16392A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
            >
              View all rooms
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredRooms.map((room) => (
              <article key={room.id} className="group flex flex-col">
                <div className="aspect-[4/3] overflow-hidden border border-[#E7E5E0] bg-[#EFECE6] mb-5">
                  <SafeImage
                    src={room.image}
                    alt={room.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center gap-2 text-xs text-[#57534E] mb-2">
                  <span>{room.categoryLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{room.occupancy}</span>
                </div>
                <h3 className="font-serif text-xl font-medium text-[#1C1B19] mb-2">
                  {room.name}
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed mb-4 flex-1">
                  {room.summary}
                </p>
                <div className="pt-4 border-t border-[#E7E5E0] flex items-center justify-between gap-4">
                  <div className="tabular-nums">
                    <p className="text-sm font-semibold text-[#1C1B19]">
                      ₹{room.indicativeRateMin.toLocaleString('en-IN')}–₹{room.indicativeRateMax.toLocaleString('en-IN')}
                      <span className="font-normal text-[#57534E]"> / {room.rateUnit === 'per night' ? 'night' : 'person'}</span>
                    </p>
                    <p className="text-[11px] text-[#57534E]">Confirm final rate by phone</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', room.id)}
                    className="text-xs font-semibold text-[#1F4D3A] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-xs text-[#57534E]">
            {PROPERTY_INFO.rateDisclaimer} Call{' '}
            <a
              href={`tel:${PROPERTY_INFO.primaryPhoneRaw}`}
              className="font-medium text-[#1C1B19] underline underline-offset-2 tabular-nums"
            >
              {PROPERTY_INFO.primaryPhoneDisplay}
            </a>{' '}
            for current season availability and group discounts.
          </p>
        </div>
      </section>

      {/* Essential Amenities Grid — numbered editorial layout */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs font-medium tracking-wider text-[#9A5B13]">
              Pilgrim Essentials
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-[#1C1B19]">
              Everything needed for an unhurried yatra.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('amenities')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F4D3A] hover:text-[#16392A] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start md:self-auto"
          >
            All amenities
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[#E7E5E0]">
          {coreAmenities.map((item) => (
            <div
              key={item.id}
              className="py-8 md:pr-8 border-b border-[#E7E5E0] space-y-2"
            >
              <p className="text-xs text-[#9A5B13] font-medium tabular-nums">
                {item.index}. {item.category}
              </p>
              <h3 className="font-serif text-xl font-medium text-[#1C1B19]">{item.title}</h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Live Policy Snapshot + Direct Callout */}
      <section className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="bg-[#FFFFFF] border border-[#E7E5E0] p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium tracking-wider text-[#9A5B13]">
              Plan Your Arrival
            </p>
            <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#1C1B19]">
              Confirm your stay directly with the family team.
            </h2>
            <p className="text-sm md:text-base text-[#57534E] leading-relaxed max-w-xl">
              Current check-in is set at{' '}
              <strong className="font-semibold text-[#1C1B19] tabular-nums">
                {formatTime12Hour(policies.checkInTime)}
              </strong>{' '}
              and check-out at{' '}
              <strong className="font-semibold text-[#1C1B19] tabular-nums">
                {formatTime12Hour(policies.checkOutTime)}
              </strong>
              . Valid government ID proof and advance phone confirmation are requested for every booking.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href={buildWhatsAppUrl(
                'Namaste, I would like to confirm availability at Sanwaliya Guest House, Madhuban.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1F4D3A] text-white text-sm font-semibold hover:bg-[#16392A] transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Message on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#1C1B19] text-[#1C1B19] text-sm font-semibold hover:bg-[#EFECE6] transition-colors whitespace-nowrap cursor-pointer"
            >
              Send Booking Inquiry
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
