import { useState } from 'react';
import { Check, Copy, ExternalLink, MapPin, Navigation } from 'lucide-react';
import {
  DIRECTIONS_PRESETS,
  NEARBY_HIGHLIGHTS,
  PROPERTY_INFO,
} from '../data/siteData';
import { GoogleMapEmbed } from '../components/GoogleMapEmbed';

export function LocationPage() {
  const [mapMode, setMapMode] = useState<'place' | 'directions'>('place');
  const [selectedOrigin, setSelectedOrigin] = useState<string>(DIRECTIONS_PRESETS[0].origin);
  const [customOrigin, setCustomOrigin] = useState('');
  const [copied, setCopied] = useState(false);

  const activeOrigin = customOrigin.trim().length > 0 ? customOrigin.trim() : selectedOrigin;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(PROPERTY_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="animate-page-in max-w-6xl mx-auto px-5 md:px-8 py-12 md:py-16">
      <header className="max-w-2xl space-y-4 pb-10 border-b border-[#E7E5E0]">
        <p className="text-xs font-medium tracking-wider text-[#9A5B13]">Location & Nearby</p>
        <h1 className="font-serif text-4xl md:text-5xl font-medium tracking-tight text-[#1C1B19]">
          House No. 21, Main Road, opposite Tera Panthi Kothi.
        </h1>
        <p className="text-base text-[#57534E] leading-relaxed">
          Easy to locate on arrival in Madhuban, Shikharji — directly on Main Road with smooth access to transport, bhojanalays, and daily market stores.
        </p>
      </header>

      {/* Address bar + map controls */}
      <section className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-start gap-3">
          <MapPin className="w-5 h-5 text-[#1F4D3A] mt-0.5 shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-[#1C1B19]">
              {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}
            </p>
            <p className="text-sm text-[#57534E]">{PROPERTY_INFO.cityStatePin}</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#E7E5E0] bg-[#FFFFFF] text-xs font-semibold text-[#1C1B19] hover:bg-[#EFECE6] transition-colors whitespace-nowrap cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1F4D3A]" aria-hidden="true" />
                Address Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Copy Address
              </>
            )}
          </button>
          <a
            href={PROPERTY_INFO.googleMapsExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1F4D3A] text-white text-xs font-semibold hover:bg-[#16392A] transition-colors whitespace-nowrap"
          >
            Open in Google Maps
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* Interactive Map mode switcher */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Map view mode"
            className="inline-flex items-center gap-1 p-1 bg-[#EFECE6] self-start"
          >
            <button
              role="tab"
              type="button"
              aria-selected={mapMode === 'place'}
              onClick={() => setMapMode('place')}
              className={`px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                mapMode === 'place' ? 'bg-[#FFFFFF] text-[#1C1B19]' : 'text-[#57534E] hover:text-[#1C1B19]'
              }`}
            >
              Guest House Pin
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={mapMode === 'directions'}
              onClick={() => setMapMode('directions')}
              className={`px-4 py-2 text-xs font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                mapMode === 'directions' ? 'bg-[#FFFFFF] text-[#1C1B19]' : 'text-[#57534E] hover:text-[#1C1B19]'
              }`}
            >
              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
              Route Directions
            </button>
          </div>

          {mapMode === 'directions' && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
              <label className="sr-only" htmlFor="origin-preset">
                Choose starting transit hub
              </label>
              <select
                id="origin-preset"
                value={selectedOrigin}
                onChange={(e) => {
                  setSelectedOrigin(e.target.value);
                  setCustomOrigin('');
                }}
                className="h-9 px-3 border border-[#D6D3CD] bg-[#FFFFFF] text-xs text-[#1C1B19]"
              >
                {DIRECTIONS_PRESETS.map((p) => (
                  <option key={p.id} value={p.origin}>
                    From {p.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={customOrigin}
                onChange={(e) => setCustomOrigin(e.target.value)}
                placeholder="Or enter your city / station"
                aria-label="Custom starting location"
                className="h-9 px-3 border border-[#D6D3CD] bg-[#FFFFFF] text-xs text-[#1C1B19] placeholder:text-[#78716C] min-w-[200px]"
              />
            </div>
          )}
        </div>

        <GoogleMapEmbed
          mode={mapMode}
          origin={activeOrigin}
          heightClass="h-[400px] md:h-[480px]"
          title={
            mapMode === 'directions'
              ? `Driving directions to Sanwaliya Guest House from ${activeOrigin}`
              : 'Sanwaliya Guest House on Google Maps'
          }
        />
      </section>

      {/* Nearby landmarks & pilgrim essentials */}
      <section className="mt-16">
        <div className="mb-10 max-w-xl space-y-2">
          <h2 className="font-serif text-3xl font-medium text-[#1C1B19]">
            What Is Nearby
          </h2>
          <p className="text-sm text-[#57534E]">
            Key Madhuban landmarks, transport points, and pilgrim conveniences around Main Road.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-[#E7E5E0]">
          {NEARBY_HIGHLIGHTS.map((item) => (
            <div
              key={item.title}
              className="py-7 md:pr-8 border-b border-[#E7E5E0] space-y-2"
            >
              <p className="text-xs font-medium text-[#9A5B13]">{item.relation}</p>
              <h3 className="font-serif text-xl font-medium text-[#1C1B19]">{item.title}</h3>
              <p className="text-sm text-[#57534E] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Transit hub overview */}
      <section className="mt-14 bg-[#FFFFFF] border border-[#E7E5E0] p-8 space-y-6">
        <h3 className="font-serif text-2xl font-medium text-[#1C1B19]">
          Major Transit Connections
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DIRECTIONS_PRESETS.map((hub) => (
            <div key={hub.id} className="space-y-2 flex flex-col justify-between">
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#1C1B19]">{hub.label}</p>
                <p className="text-xs text-[#57534E] leading-relaxed">{hub.note}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSelectedOrigin(hub.origin);
                  setCustomOrigin('');
                  setMapMode('directions');
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }}
                className="text-left text-xs font-semibold text-[#1F4D3A] hover:underline pt-2 cursor-pointer"
              >
                Show route on map
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
