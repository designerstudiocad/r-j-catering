import React, { useEffect, useState } from 'react';
import { Star, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';
import { APIProvider, useMapsLibrary } from '@vis.gl/react-google-maps';
import { TextileDivider } from './DecorativeBorder';

interface TestimonialsProps {
  brand?: 'mexican' | 'hibachi';
}

const GOOGLE_REVIEW_URL = 'https://g.page/r/CcyVj588zS7cEAI/review';
const GOOGLE_PLACE_ID = 'ChIJFadnpYF6JQMRzJWPnzzNLtw';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY';

interface RatingState {
  rating: number;
  userRatingCount?: number;
  isLive: boolean;
  isLoading: boolean;
}

function LiveRatingFetcher({
  placeId,
  onRatingLoaded,
}: {
  placeId: string;
  onRatingLoaded: (rating: number, userRatingCount?: number) => void;
}) {
  const placesLib = useMapsLibrary('places');

  useEffect(() => {
    if (!placesLib) return;

    let isMounted = true;

    try {
      // Use exact Place ID from the official Google Business review link
      const place = new placesLib.Place({ id: placeId });
      place
        .fetchFields({
          fields: ['id', 'displayName', 'rating', 'userRatingCount'],
        })
        .then(() => {
          if (!isMounted) return;
          if (typeof place.rating === 'number') {
            onRatingLoaded(place.rating, place.userRatingCount);
          }
        })
        .catch((err) => {
          console.warn('Google Places API fetch error for exact place ID:', err);
        });
    } catch (e) {
      console.warn('Error initializing Google Place instance:', e);
    }

    return () => {
      isMounted = false;
    };
  }, [placesLib, placeId, onRatingLoaded]);

  return null;
}

export default function Testimonials({ brand = 'mexican' }: TestimonialsProps) {
  const isMexican = brand === 'mexican';
  const businessName = isMexican ? 'R&J Catering' : 'R&J Hibachi Grill';
  const buttonBg = isMexican
    ? 'bg-chili hover:bg-red-500 shadow-lg shadow-chili/25 hover:shadow-[0_0_25px_rgba(239,68,68,0.7)]'
    : 'bg-red-600 hover:bg-red-500 shadow-lg shadow-red-600/30 hover:shadow-[0_0_25px_rgba(239,68,68,0.85)]';

  const [ratingData, setRatingData] = useState<RatingState>({
    rating: 5.0,
    userRatingCount: 1,
    isLive: false,
    isLoading: hasValidKey,
  });

  const handleRatingLoaded = (rating: number, userRatingCount?: number) => {
    setRatingData({
      rating,
      userRatingCount: userRatingCount ?? 1,
      isLive: true,
      isLoading: false,
    });
  };

  const starPercentage = Math.min(Math.max((ratingData.rating / 5) * 100, 0), 100);

  return (
    <section id="reviews" className="relative py-14 sm:py-16 bg-cream-light overflow-hidden">
      {/* Background subtle ambiance glow */}
      <div className="absolute inset-0 bg-grid-lace opacity-10 pointer-events-none" />
      <div
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl pointer-events-none ${
          isMexican ? 'bg-terracotta/5' : 'bg-red-600/5'
        }`}
      />

      {/* Google Maps API Provider when key is configured */}
      {hasValidKey && (
        <APIProvider apiKey={API_KEY} version="weekly">
          <LiveRatingFetcher placeId={GOOGLE_PLACE_ID} onRatingLoaded={handleRatingLoaded} />
        </APIProvider>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        {/* Section Header */}
        <div className="mb-6">
          <span
            className={`font-mono text-xs uppercase tracking-widest font-extrabold px-3.5 py-1.5 rounded-full inline-flex items-center gap-1.5 ${
              isMexican ? 'text-[#E15A3E] bg-[#E15A3E]/10' : 'text-red-400 bg-red-500/10'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            Google Reviews • Calificaciones en Google
          </span>
          <h2 className="font-display font-black text-2xl sm:text-3xl text-[#F5EFEB] mt-4 mb-1 tracking-tight">
            {businessName}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal-light/70 italic">
            {isMexican
              ? 'Auténtico Sabor Oaxaqueño en Santa Maria, CA'
              : 'Sizzling Teppanyaki Experience in Central Coast, CA'}
          </p>
          <div className="max-w-xs mx-auto mt-2">
            <TextileDivider />
          </div>
        </div>

        {/* Total Stars & Google Rating Card */}
        <div className="bg-cream border border-sand-dark/50 rounded-3xl p-6 sm:p-8 shadow-xl max-w-xl mx-auto flex flex-col items-center justify-center space-y-5 backdrop-blur-sm">
          {/* Big Star Display & Score */}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-3">
              <span className="font-display font-black text-4xl sm:text-5xl text-gold tracking-tight">
                {ratingData.rating.toFixed(1)}
              </span>

              {/* Dynamic Fractional / Full Star Rating Bar */}
              <div className="relative inline-flex items-center" title={`${ratingData.rating.toFixed(1)} out of 5 stars`}>
                {/* Background (empty) stars */}
                <div className="flex items-center gap-1 text-sand-dark/50">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={`empty-${s}`} className="w-6 h-6 sm:w-7 sm:h-7 text-sand-dark/40 fill-transparent" />
                  ))}
                </div>

                {/* Foreground (filled) gold stars with exact fractional clipping */}
                <div
                  className="absolute top-0 left-0 flex items-center gap-1 overflow-hidden pointer-events-none"
                  style={{ width: `${starPercentage}%` }}
                >
                  <div className="flex items-center gap-1 text-gold">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={`fill-${s}`}
                        className="w-6 h-6 sm:w-7 sm:h-7 fill-current text-gold drop-shadow-[0_0_8px_rgba(217,119,6,0.5)] shrink-0"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Live Sync Status Pill */}
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-cactus-light bg-cactus/10 px-3.5 py-1 rounded-full border border-cactus/30 mt-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-cactus-light" />
              <span>
                {ratingData.rating.toFixed(1)} Star Rated on Google
                {ratingData.userRatingCount !== undefined
                  ? ` (${ratingData.userRatingCount} ${ratingData.userRatingCount === 1 ? 'review' : 'reviews'})`
                  : ''}
              </span>
              {ratingData.isLive && (
                <span className="ml-1 text-[10px] uppercase font-mono px-1.5 py-0.5 bg-cactus/20 text-cactus-light rounded border border-cactus/30">
                  Live Synced
                </span>
              )}
            </div>
          </div>

          {/* Leave a Review Button */}
          <div className="pt-2 w-full sm:w-auto">
            <a
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2.5 text-white font-black py-4 px-8 rounded-2xl border border-white/20 transform transition-all duration-300 hover:-translate-y-0.5 active:scale-95 cursor-pointer w-full sm:w-auto ${buttonBg}`}
            >
              <Star className="w-5 h-5 fill-current text-white animate-pulse" />
              <div className="flex flex-col items-start text-left leading-tight">
                <span className="text-sm sm:text-base tracking-wide uppercase font-extrabold">
                  Leave a Review
                </span>
                <span className="text-[10px] opacity-85 font-normal italic">
                  (Dejar una Opinión en Google)
                </span>
              </div>
              <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
            </a>
          </div>

          {/* Verification subtext */}
          <p className="text-[11px] text-charcoal-light/60 font-sans max-w-sm text-center">
            Clicking will take you directly to our official Google Business review page to share your star rating.
          </p>
        </div>
      </div>
    </section>
  );
}
