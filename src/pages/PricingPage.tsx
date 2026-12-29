import { useState } from 'react';
import { ArrowRight, Check, Info, Phone } from 'lucide-react';
import {
  PROPERTY_INFO,
  ROOM_OPTIONS,
  buildWhatsAppUrl,
  formatTime12Hour,
} from '../data/siteData';
import { PageRoute, StayPolicyConfig } from '../types/site';

interface PricingPageProps {
  policies: StayPolicyConfig;
  onNavigate: (route: PageRoute, roomId?: string) => void;
}

export function PricingPage({ policies, onNavigate }: PricingPageProps) {
  const [selectedRoomId, setSelectedRoomId] = useState(ROOM_OPTIONS[0].id);
  const [nights, setNights] = useState(2);
  const [units, setUnits] = useState(1);

  const selectedRoom = ROOM_OPTIONS.find((r) => r.id === selectedRoomId) ?? ROOM_OPTIONS[0];
  const isPerPerson = selectedRoom.rateUnit.includes('person');
  const effectiveUnits = isPerPerson ? Math.max(units, 10) : Math.max(units, 1);

  const minTotal = selectedRoom.indicativeRateMin * effectiveUnits * nights;
  const maxTotal = selectedRoom.indicativeRateMax * effectiveUnits * nights;

  const waEstimateMsg = `Namaste, I am estimating a stay for ${selectedRoom.name} (${effectiveUnits} ${
    isPerPerson ? 'pilgrims' : effectiveUnits === 1 ? 'room' : 'rooms'
  }, ${nights} ${nights === 1 ? 'night' : 'nights'}). Could you please confirm final availability and tariff?`;

  return (
    <div className="animate-page-in max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <header className="max-w-2xl space-y-4 pb-10 border-b border-[#E7E5E0]">
        <p className="text-xs font-medium tracking-wider text-[#9A5B13]">Pricing & Tariffs</p>
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1C1B19]">
          Straightforward budget-friendly pilgrim rates.
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          All tariffs listed below are indicative ranges intended to help families and yatra organizers plan. Final pricing depends on pilgrimage season, festival dates, room count, and extra bedding requests — please confirm directly by phone.
        </p>
      </header>

      {/* Clear disclaimer strip */}
      <div className="my-8 p-4 bg-[#FFFFFF] border border-[#E7E5E0] flex items-start gap-3">
        <Info className="w-4 h-4 text-[#9A5B13] mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-sm text-[#1C1B19] leading-relaxed">
          <strong className="font-semibold">Subject to confirmation by phone:</strong> No online payment is collected on this demo website. Please call{' '}
          <a
            href={`tel:${PROPERTY_INFO.primaryPhoneRaw}`}
            className="font-semibold text-[#1F4D3A] underline underline-offset-2 tabular-nums"
          >
            {PROPERTY_INFO.primaryPhoneDisplay}
          </a>{' '}
          to lock in exact dates and confirmed tariff before travel.
        </p>
      </div>

      {/* High-contrast tariff schedule table */}
      <section className="overflow-x-auto bg-[#FFFFFF] border border-[#E7E5E0]">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="border-b border-[#E7E5E0] bg-[#F5F3EE] text-xs font-semibold text-[#57534E]">
              <th className="py-4 px-5">Stay Category</th>
              <th className="py-4 px-5">Capacity & Bedding</th>
              <th className="py-4 px-5">Indicative Range</th>
              <th className="py-4 px-5">Billing Basis</th>
              <th className="py-4 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E7E5E0] text-sm">
            {ROOM_OPTIONS.map((room) => (
              <tr key={room.id} className="hover:bg-[#FAFAF8] transition-colors">
                <td className="py-5 px-5">
                  <p className="font-serif text-lg font-medium text-[#1C1B19]">{room.name}</p>
                  <p className="text-xs text-[#57534E] mt-0.5">{room.categoryLabel}</p>
                </td>
                <td className="py-5 px-5 text-[#1C1B19]">
                  <p>{room.occupancy}</p>
                  <p className="text-xs text-[#57534E] mt-0.5">{room.bedding}</p>
                </td>
                <td className="py-5 px-5 tabular-nums font-semibold text-[#1C1B19]">
                  ₹{room.indicativeRateMin.toLocaleString('en-IN')} – ₹{room.indicativeRateMax.toLocaleString('en-IN')}
                </td>
                <td className="py-5 px-5 text-[#57534E]">{room.rateUnit}</td>
                <td className="py-5 px-5 text-right">
                  <button
                    type="button"
                    onClick={() => onNavigate('contact', room.id)}
                    className="text-xs font-semibold text-[#1F4D3A] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Confirm rate
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Interactive indicative stay estimator */}
      <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E7E5E0] p-6 md:p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-medium text-[#1C1B19]">
              Indicative Stay Estimator
            </h2>
            <p className="text-sm text-[#57534E]">
              Plan a rough budget range for your family or group yatra.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <label className="block sm:col-span-3 space-y-1.5">
              <span className="text-xs font-semibold text-[#1C1B19]">Stay Type</span>
              <select
                value={selectedRoomId}
                onChange={(e) => {
                  const nextId = e.target.value;
                  setSelectedRoomId(nextId);
                  if (nextId === 'group-hall' && units < 10) setUnits(12);
                  if (nextId !== 'group-hall' && units > 8) setUnits(2);
                }}
                className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] focus:border-[#1F4D3A]"
              >
                {ROOM_OPTIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.occupancy})
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#1C1B19]">
                {isPerPerson ? 'Number of Pilgrims' : 'Number of Rooms'}
              </span>
              <input
                type="number"
                min={isPerPerson ? 10 : 1}
                max={isPerPerson ? 80 : 15}
                value={effectiveUnits}
                onChange={(e) => setUnits(Math.max(Number(e.target.value) || 1, isPerPerson ? 10 : 1))}
                className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-[#1C1B19]">Nights</span>
              <input
                type="number"
                min={1}
                max={14}
                value={nights}
                onChange={(e) => setNights(Math.min(14, Math.max(1, Number(e.target.value) || 1)))}
                className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
              />
            </label>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() => onNavigate('contact', selectedRoom.id)}
                className="w-full h-11 px-4 bg-[#1F4D3A] text-white text-xs font-semibold hover:bg-[#16392A] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                Inquire Now
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#161917] text-white p-6 md:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs text-[#C7C4BC]">Estimated Tariff Range</p>
            <p className="font-serif text-3xl md:text-4xl font-medium tabular-nums">
              ₹{minTotal.toLocaleString('en-IN')} – ₹{maxTotal.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-[#C7C4BC] leading-relaxed">
              For {effectiveUnits} {isPerPerson ? 'pilgrims' : effectiveUnits === 1 ? 'room' : 'rooms'} · {nights}{' '}
              {nights === 1 ? 'night' : 'nights'} · Check-in {formatTime12Hour(policies.checkInTime)}, check-out{' '}
              {formatTime12Hour(policies.checkOutTime)}.
            </p>
          </div>
          <div className="space-y-3 pt-4 border-t border-white/15">
            <a
              href={buildWhatsAppUrl(waEstimateMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-[#1C1B19] text-xs font-semibold hover:bg-[#EFECE6] transition-colors whitespace-nowrap"
            >
              Confirm This Estimate on WhatsApp
            </a>
            <p className="text-[11px] text-[#A6A29A] text-center">
              Indicative only — exact tariff confirmed by phone call.
            </p>
          </div>
        </div>
      </section>

      {/* Included vs optional */}
      <section className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 pt-10 border-t border-[#E7E5E0]">
        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-medium text-[#1C1B19]">Standard Inclusions</h3>
          <ul className="space-y-2.5 text-sm text-[#1C1B19]">
            {[
              'Freshly laundered bed sheets, pillows, and blankets',
              '24-hour electricity with backup lighting & fan support',
              'Basic luggage assistance on arrival and departure',
              'Guidance for local transport, market, and bhojanalays',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#1F4D3A] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4">
          <h3 className="font-serif text-2xl font-medium text-[#1C1B19]">
            Confirmed Separately by Phone
          </h3>
          <ul className="space-y-2.5 text-sm text-[#57534E]">
            {[
              'Extra floor mattresses or additional guest bedding',
              'Early morning check-in after overnight train arrivals',
              'Festival peak dates, weekends, and large sangh group packages',
              'Pickup/drop coordination from Parasnath Railway Station',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#9A5B13] mt-0.5 shrink-0" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
