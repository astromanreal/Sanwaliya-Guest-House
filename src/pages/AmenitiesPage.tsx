import { ArrowRight, MessageCircle } from 'lucide-react';
import { AMENITIES, IMAGES, PROPERTY_INFO, buildWhatsAppUrl } from '../data/siteData';
import { PageRoute } from '../types/site';
import { SafeImage } from '../components/SafeImage';

interface AmenitiesPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function AmenitiesPage({ onNavigate }: AmenitiesPageProps) {
  return (
    <div className="animate-page-in max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <header className="max-w-2xl space-y-4 pb-10 border-b border-[#E7E5E0]">
        <p className="text-xs font-medium tracking-wider text-[#9A5B13]">Amenities & Stay Support</p>
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1C1B19]">
          Practical pilgrim comforts, thoughtfully maintained.
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          From uninterrupted electricity for early-morning mountain climbs to walking access to bhojanalays and Main Market stores, every facility at Sanwaliya Guest House centers on a calm, dependable yatra.
        </p>
      </header>

      {/* Feature split highlighting nearby bhojanalay dining & main road convenience */}
      <section className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch border-b border-[#E7E5E0]">
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] lg:h-full overflow-hidden border border-[#E7E5E0] bg-[#EFECE6]">
            <SafeImage
              src={IMAGES.bhojanalay}
              alt="Simple pure vegetarian sattvic Indian thali representing nearby bhojanalay dining in Madhuban"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs font-medium tracking-wider text-[#9A5B13]">
            Dining & Market Proximity
          </p>
          <h2 className="font-serif text-3xl font-medium text-[#1C1B19]">
            Steps from pure vegetarian bhojanalays and Main Market.
          </h2>
          <p className="text-sm md:text-base text-[#57534E] leading-relaxed">
            Pilgrims appreciate being able to dine calmly without long commutes. Trusted vegetarian and Jain bhojanalays operate nearby along the Madhuban pilgrimage corridor, offering simple sattvic meals suited to morning and evening schedules.
          </p>
          <p className="text-sm md:text-base text-[#57534E] leading-relaxed">
            Walking directly outside House No. 21 puts you on Main Road — close to pharmacies, warm shawls and trekking sticks for Parasnath Hills, drinking water, and local auto-rickshaws.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => onNavigate('location')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F4D3A] border-b border-[#1F4D3A] pb-0.5 hover:text-[#16392A] transition-colors cursor-pointer"
            >
              View map & nearby landmarks
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Complete numbered amenities ledger */}
      <section className="py-14">
        <div className="mb-10 max-w-xl space-y-2">
          <h2 className="font-serif text-3xl font-medium text-[#1C1B19]">
            Complete Facilities Overview
          </h2>
          <p className="text-sm text-[#57534E]">
            Standard amenities available across guest stays, plus customizable arrangements on advance request.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-[#E7E5E0]">
          {AMENITIES.map((item) => (
            <div
              key={item.id}
              className="py-8 md:pr-10 md:even:pl-10 md:even:pr-0 md:even:border-l border-b border-[#E7E5E0] space-y-2.5"
            >
              <div className="flex items-center gap-2 text-xs text-[#9A5B13] font-medium">
                <span className="tabular-nums">{item.index}.</span>
                <span>{item.category}</span>
                {item.customizable && (
                  <>
                    <span aria-hidden="true" className="text-[#D6D3CD]">·</span>
                    <span className="text-[#1F4D3A]">Customizable on request</span>
                  </>
                )}
              </div>
              <h3 className="font-serif text-xl font-medium text-[#1C1B19]">{item.title}</h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Customizable stay CTA */}
      <section className="mt-4 bg-[#FFFFFF] border border-[#E7E5E0] p-8 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h3 className="font-serif text-2xl font-medium text-[#1C1B19]">
            Need a custom arrangement for elders or a group?
          </h3>
          <p className="text-sm text-[#57534E] leading-relaxed">
            Tell our team about ground-floor room preferences, extra bedding, early train arrival times, or group luggage needs. We confirm availability directly over phone or WhatsApp ({PROPERTY_INFO.primaryPhoneDisplay}).
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={buildWhatsAppUrl(
              'Namaste, I would like to request custom stay arrangements at Sanwaliya Guest House, Madhuban.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1F4D3A] text-white text-sm font-semibold hover:bg-[#16392A] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            Ask on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#1C1B19] text-[#1C1B19] text-sm font-semibold hover:bg-[#EFECE6] transition-colors whitespace-nowrap cursor-pointer"
          >
            Inquiry Form
          </button>
        </div>
      </section>
    </div>
  );
}
