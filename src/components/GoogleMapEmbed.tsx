import { ExternalLink, MapPin } from 'lucide-react';
import { PROPERTY_INFO } from '../data/siteData';

interface GoogleMapEmbedProps {
  mode?: 'place' | 'directions';
  origin?: string;
  heightClass?: string;
  title?: string;
}

export function GoogleMapEmbed({
  mode = 'place',
  origin,
  heightClass = 'h-[380px] md:h-[440px]',
  title = 'Sanwaliya Guest House location on Google Maps',
}: GoogleMapEmbedProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  let embedSrc = '';
  if (apiKey) {
    if (mode === 'directions' && origin && origin.trim().length > 0) {
      const params = new URLSearchParams({
        key: apiKey,
        origin: origin.trim(),
        destination: PROPERTY_INFO.mapQuery,
        mode: 'driving',
        units: 'metric',
        region: 'IN',
        language: 'en',
        solution_id: 'gmp_mcp_codeassist_v1_aistudio',
      });
      embedSrc = `https://www.google.com/maps/embed/v1/directions?${params.toString()}`;
    } else {
      const params = new URLSearchParams({
        key: apiKey,
        q: PROPERTY_INFO.mapQuery,
        zoom: '15',
        region: 'IN',
        language: 'en',
        solution_id: 'gmp_mcp_codeassist_v1_aistudio',
      });
      embedSrc = `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
    }
  }

  if (!apiKey || !embedSrc) {
    return (
      <div
        className={`w-full ${heightClass} min-h-[260px] bg-[#EFECE6] border border-[#E7E5E0] flex flex-col items-center justify-center p-8 text-center`}
      >
        <MapPin className="w-7 h-7 text-[#1F4D3A] mb-3" aria-hidden="true" />
        <h3 className="font-serif text-xl text-[#1C1B19] mb-2">Sanwaliya Guest House</h3>
        <p className="text-sm text-[#57534E] max-w-md mb-5 leading-relaxed">
          {PROPERTY_INFO.addressLine1}, {PROPERTY_INFO.addressLine2}, {PROPERTY_INFO.cityStatePin}
        </p>
        <a
          href={PROPERTY_INFO.googleMapsExternalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1F4D3A] text-white text-sm font-medium hover:bg-[#16392A] transition-colors whitespace-nowrap"
        >
          Open in Google Maps
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className={`w-full ${heightClass} min-h-[260px] border border-[#E7E5E0] bg-[#EFECE6] overflow-hidden`}>
      <iframe
        title={title}
        src={embedSrc}
        className="w-full h-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </div>
  );
}
