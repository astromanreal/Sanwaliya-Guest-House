import { FormEvent, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  PROPERTY_INFO,
  ROOM_OPTIONS,
  SOCIAL_LINKS,
  TEAM_CONTACTS,
  buildWhatsAppUrl,
} from '../data/siteData';
import { InquiryDraft } from '../types/site';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';

interface ContactPageProps {
  preselectedRoomId?: string;
}

export function ContactPage({ preselectedRoomId }: ContactPageProps) {
  const [form, setForm] = useState<InquiryDraft>({
    fullName: '',
    phone: '',
    email: '',
    roomId: preselectedRoomId || ROOM_OPTIONS[0].id,
    checkIn: '',
    checkOut: '',
    guests: 2,
    roomsNeeded: 1,
    needsTransport: false,
    needsEarlyCheckIn: false,
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<InquiryDraft | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedRoomId) {
      setForm((prev) => ({ ...prev, roomId: preselectedRoomId }));
    }
  }, [preselectedRoomId]);

  const selectedRoom = ROOM_OPTIONS.find((r) => r.id === form.roomId) ?? ROOM_OPTIONS[0];

  const buildInquirySummaryText = (draft: InquiryDraft) => {
    const roomName = ROOM_OPTIONS.find((r) => r.id === draft.roomId)?.name ?? 'Stay Room';
    const extras: string[] = [];
    if (draft.needsTransport) extras.push('Station / local transport coordination');
    if (draft.needsEarlyCheckIn) extras.push('Early morning check-in request');

    return [
      `Namaste Sanwaliya Guest House Team,`,
      ``,
      `Booking Inquiry:`,
      `• Name: ${draft.fullName}`,
      `• Phone: ${draft.phone}`,
      draft.email ? `• Email: ${draft.email}` : null,
      `• Stay Type: ${roomName}`,
      `• Check-In: ${draft.checkIn || 'To be confirmed'}`,
      `• Check-Out: ${draft.checkOut || 'To be confirmed'}`,
      `• Guests: ${draft.guests} | Rooms/Units: ${draft.roomsNeeded}`,
      extras.length > 0 ? `• Requests: ${extras.join(', ')}` : null,
      draft.notes ? `• Notes: ${draft.notes}` : null,
      ``,
      `Please confirm availability and final tariff.`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address or leave it blank.');
      return;
    }
    if (form.checkIn && form.checkOut && form.checkOut < form.checkIn) {
      setError('Check-out date cannot be earlier than check-in date.');
      return;
    }

    setSubmitted({ ...form });
  };

  return (
    <div className="animate-page-in max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <header className="max-w-2xl space-y-4 pb-10 border-b border-[#E7E5E0]">
        <p className="text-xs font-medium tracking-wider text-[#9A5B13]">Contact & Inquiry</p>
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1C1B19]">
          Speak directly with our team or send an inquiry.
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          All bookings and final tariffs are confirmed directly by phone or WhatsApp. Reach Prankul Jain, Abhay Jain, or Kunal Jain for dates, group stays, and arrival guidance.
        </p>
      </header>

      {/* Main split: Booking inquiry form + Direct contact directory */}
      <section className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Booking inquiry form */}
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="bg-[#FFFFFF] border border-[#E7E5E0] p-8 space-y-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#1F4D3A] mt-0.5 shrink-0" aria-hidden="true" />
                <div className="space-y-1">
                  <h2 className="font-serif text-2xl font-medium text-[#1C1B19]">
                    Inquiry Ready to Confirm
                  </h2>
                  <p className="text-sm text-[#57534E] leading-relaxed">
                    Thank you, {submitted.fullName}. Send this pre-filled summary straight to our desk via WhatsApp or email for quick availability and tariff confirmation.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-[#FAFAF8] border border-[#E7E5E0] text-sm text-[#1C1B19] space-y-1 tabular-nums">
                <p>
                  <span className="text-[#57534E]">Stay:</span>{' '}
                  {ROOM_OPTIONS.find((r) => r.id === submitted.roomId)?.name}
                </p>
                <p>
                  <span className="text-[#57534E]">Dates:</span>{' '}
                  {submitted.checkIn || 'Flexible'} to {submitted.checkOut || 'Flexible'}
                </p>
                <p>
                  <span className="text-[#57534E]">Guests / Rooms:</span> {submitted.guests} guests ·{' '}
                  {submitted.roomsNeeded} {submitted.roomsNeeded === 1 ? 'room' : 'rooms'}
                </p>
                <p>
                  <span className="text-[#57534E]">Callback:</span> {submitted.phone}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={buildWhatsAppUrl(buildInquirySummaryText(submitted))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#1F4D3A] text-white text-sm font-semibold hover:bg-[#16392A] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  Send via WhatsApp
                </a>
                <a
                  href={`mailto:${PROPERTY_INFO.primaryEmail}?subject=${encodeURIComponent(
                    `Stay Inquiry — ${submitted.fullName} (Sanwaliya Guest House)`
                  )}&body=${encodeURIComponent(buildInquirySummaryText(submitted))}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-[#1C1B19] text-[#1C1B19] text-sm font-semibold hover:bg-[#EFECE6] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Send via Email
                </a>
              </div>

              <button
                type="button"
                onClick={() => setSubmitted(null)}
                className="text-xs font-semibold text-[#57534E] hover:text-[#1C1B19] underline underline-offset-4 cursor-pointer"
              >
                Edit inquiry details
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-[#FFFFFF] border border-[#E7E5E0] p-6 md:p-8 space-y-6"
            >
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-medium text-[#1C1B19]">
                  Booking Inquiry Form
                </h2>
                <p className="text-sm text-[#57534E]">
                  Share your travel dates and stay preference. No payment required online.
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3 bg-red-50 border border-red-200 text-red-900 text-xs font-medium"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1B19]">Full Name *</span>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] focus:border-[#1F4D3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1B19]">Mobile Number *</span>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1B19]">Email (Optional)</span>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] focus:border-[#1F4D3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1B19]">Preferred Stay</span>
                  <select
                    value={form.roomId}
                    onChange={(e) => setForm({ ...form, roomId: e.target.value })}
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
                  <span className="text-xs font-semibold text-[#1C1B19]">Check-In Date</span>
                  <input
                    type="date"
                    value={form.checkIn}
                    onChange={(e) => setForm({ ...form, checkIn: e.target.value })}
                    className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1B19]">Check-Out Date</span>
                  <input
                    type="date"
                    value={form.checkOut}
                    onChange={(e) => setForm({ ...form, checkOut: e.target.value })}
                    className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1B19]">Total Guests</span>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: Math.max(1, Number(e.target.value) || 1) })}
                    className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-semibold text-[#1C1B19]">Rooms Needed</span>
                  <input
                    type="number"
                    min={1}
                    max={25}
                    value={form.roomsNeeded}
                    onChange={(e) =>
                      setForm({ ...form, roomsNeeded: Math.max(1, Number(e.target.value) || 1) })
                    }
                    className="w-full h-11 px-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] tabular-nums focus:border-[#1F4D3A]"
                  />
                </label>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-1 text-sm text-[#1C1B19]">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.needsTransport}
                    onChange={(e) => setForm({ ...form, needsTransport: e.target.checked })}
                    className="w-4 h-4 accent-[#1F4D3A]"
                  />
                  <span>Need station transport info</span>
                </label>
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.needsEarlyCheckIn}
                    onChange={(e) => setForm({ ...form, needsEarlyCheckIn: e.target.checked })}
                    className="w-4 h-4 accent-[#1F4D3A]"
                  />
                  <span>Early morning arrival</span>
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-semibold text-[#1C1B19]">
                  Additional Notes (Optional)
                </span>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Senior citizen room preference, group luggage details, extra mattresses, etc."
                  className="w-full p-3 border border-[#D6D3CD] bg-[#FAFAF8] text-sm text-[#1C1B19] leading-relaxed focus:border-[#1F4D3A]"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  className="px-7 py-3 bg-[#1F4D3A] text-white text-sm font-semibold hover:bg-[#16392A] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Prepare Booking Inquiry
                </button>
                <p className="text-xs text-[#57534E] tabular-nums">
                  Indicative: ₹{selectedRoom.indicativeRateMin.toLocaleString('en-IN')}–₹
                  {selectedRoom.indicativeRateMax.toLocaleString('en-IN')} {selectedRoom.rateUnit}
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Team contact directory & social placeholders */}
        <aside className="lg:col-span-5 space-y-10">
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-medium text-[#1C1B19]">
              Team Contact Directory
            </h2>
            <div className="divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0]">
              {TEAM_CONTACTS.map((person) => (
                <div key={person.phoneRaw} className="py-5 space-y-2.5">
                  <div>
                    <p className="font-serif text-lg font-medium text-[#1C1B19]">{person.name}</p>
                    <p className="text-xs text-[#57534E]">{person.role}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm tabular-nums">
                    <a
                      href={`tel:${person.phoneRaw}`}
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1C1B19] hover:text-[#1F4D3A] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#1F4D3A]" aria-hidden="true" />
                      {person.phoneDisplay}
                    </a>
                    {person.whatsappEnabled && (
                      <a
                        href={buildWhatsAppUrl(
                          `Namaste ${person.name.split(' ')[0]} ji, I would like to inquire about a stay at Sanwaliya Guest House, Madhuban.`,
                          person.phoneRaw.replace('+', '')
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F4D3A] hover:underline"
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        WhatsApp
                      </a>
                    )}
                  </div>
                  {person.email && (
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-flex items-center gap-1.5 text-xs text-[#57534E] hover:text-[#1C1B19] break-all"
                    >
                      <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      {person.email}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Direct Email & Address Summary */}
          <div className="space-y-2 text-sm text-[#57534E]">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#1C1B19]">
              Guest House Address
            </h3>
            <p className="leading-relaxed">
              {PROPERTY_INFO.name}
              <br />
              {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}
              <br />
              {PROPERTY_INFO.cityStatePin}
            </p>
          </div>

          {/* Clearly labeled Social Media placeholders */}
          <div className="space-y-3 pt-6 border-t border-[#E7E5E0]">
            <h3 className="font-sans text-xs font-semibold tracking-wider text-[#1C1B19]">
              Social Media Profiles (Pending Confirmation)
            </h3>
            <div className="divide-y divide-[#E7E5E0]">
              {SOCIAL_LINKS.map((s) => (
                <button
                  key={s.platform}
                  type="button"
                  onClick={() =>
                    setSocialNotice(
                      `${s.platform} profile URL is a placeholder until the Sanwaliya Guest House team shares the official link.`
                    )
                  }
                  className="w-full py-3 flex items-center justify-between text-left hover:text-[#1F4D3A] transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium text-[#1C1B19]">{s.platform}</span>
                  <span className="text-xs text-[#57534E]">Link pending</span>
                </button>
              ))}
            </div>
            {socialNotice && (
              <p className="text-xs text-[#9A5B13] leading-relaxed pt-1">{socialNotice}</p>
            )}
          </div>
        </aside>
      </section>

      {/* Embedded Google Map */}
      <section className="pt-8 border-t border-[#E7E5E0] space-y-5">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl md:text-3xl font-medium text-[#1C1B19]">
            Find Sanwaliya Guest House on the Map
          </h2>
          <p className="text-sm text-[#57534E]">
            {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}, {PROPERTY_INFO.cityStatePin}
          </p>
        </div>
        <GoogleMapEmbed
          mode="place"
          heightClass="h-[360px] md:h-[420px]"
          title="Sanwaliya Guest House Madhuban Shikharji Google Map"
        />
      </section>
    </div>
  );
}
