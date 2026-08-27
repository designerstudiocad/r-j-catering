import React from 'react';
import { INSTAGRAM_MOCKS, HIBACHI_INSTAGRAM_MOCKS, BUSINESS_INFO, HIBACHI_BUSINESS_INFO } from '../data';
import { TextileDivider } from './DecorativeBorder';
import { Instagram, ExternalLink, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface InstagramGalleryProps {
  brand?: 'mexican' | 'hibachi';
}

export default function InstagramGallery({ brand = 'mexican' }: InstagramGalleryProps) {
  const [imageErrors, setImageErrors] = React.useState<Record<string, boolean>>({});

  const info = brand === 'mexican' ? BUSINESS_INFO : HIBACHI_BUSINESS_INFO;
  const posts = brand === 'mexican' ? INSTAGRAM_MOCKS : HIBACHI_INSTAGRAM_MOCKS;

  // Theme-specific colors
  const accentText = brand === 'mexican' ? 'text-terracotta' : 'text-red-500';
  const accentTextDark = brand === 'mexican' ? 'text-terracotta-dark' : 'text-red-700';
  const accentHoverBg = brand === 'mexican' ? 'hover:bg-terracotta' : 'hover:bg-red-600';
  const hoverBorderColor = brand === 'mexican' ? 'hover:border-terracotta/30' : 'hover:border-red-500/30';
  const labelText = brand === 'mexican' ? 'text-[#E15A3E]' : 'text-red-500';
  const feedLabel = brand === 'mexican' ? 'text-cactus-dark' : 'text-amber-700';

  return (
    <section id="instagram" className="relative py-20 bg-cream-light overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className={`font-mono text-xs uppercase tracking-widest ${accentTextDark} font-semibold`}>
            {brand === 'mexican' ? 'Daily Inspiration • Gallery & Sabor' : 'Interactive Sizzle • Instagram Highlights'}
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-charcoal mt-2 mb-2 leading-tight">
            {brand === 'mexican' ? 'Flavor on Social Media' : 'Sizzle on Social Media'}
          </h2>
          <p className="font-sans text-xs sm:text-sm text-charcoal/60 max-w-xl mx-auto italic">
            {brand === 'mexican' ? '(Sabor en las Redes Sociales)' : '(Espectáculo en las Redes Sociales)'}
          </p>
          <p className="font-sans text-sm sm:text-base text-charcoal-light max-w-xl mx-auto mt-4">
            {brand === 'mexican' 
              ? 'A stylized mock feed representing real-time catering snapshots from our Santa Maria celebrations.'
              : 'A stylized mock feed showcasing our sizzling hibachi grilled experiences, guest challenges, and chef action.'}
          </p>
          {brand === 'mexican' && <TextileDivider />}
        </div>

        {/* Top Follow Stats Banner */}
        <div className="flex flex-col sm:flex-row items-center justify-between bg-cream border border-sand-dark/50 rounded-2xl p-6 mb-12 gap-6 text-left">
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full bg-gradient-to-tr ${brand === 'mexican' ? 'from-yellow-400 via-pink-500 to-purple-600' : 'from-orange-500 via-red-600 to-amber-500'} flex items-center justify-center text-white shadow-md`}>
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-charcoal leading-none">
                Follow {info.name}
              </h3>
              <p className="font-sans text-[11px] text-charcoal/50 italic leading-none mt-0.5">
                (Sigue a {info.name})
              </p>
              <p className={`font-mono text-xs ${accentText} font-medium tracking-tight mt-2 leading-none`}>
                {info.instagramHandle} on Instagram
              </p>
              <p className="font-sans text-[10px] text-charcoal/40 italic leading-none">
                ({info.instagramHandle} en Instagram)
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="text-center sm:text-right leading-tight">
              <p className="font-display font-bold text-sm text-charcoal">📍 Active in Santa Maria</p>
              <p className="font-sans text-[11px] text-charcoal/60 italic leading-none">(📍 Activo en Santa Maria)</p>
              <p className="font-sans text-xs text-charcoal/65 mt-1">Daily stories of real banquets & events</p>
              <p className="font-sans text-[10px] text-charcoal/50 italic leading-none">(Historias diarias de banquetes reales)</p>
            </div>
            
            <motion.a
              href={info.instagram}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={`flex flex-col items-center justify-center bg-charcoal ${accentHoverBg} text-cream font-semibold px-5 py-2.5 rounded-xl cursor-pointer`}
              id="gallery-follow-btn"
            >
              <div className="flex items-center gap-1.5 leading-none">
                <span className="text-xs sm:text-sm">View Real Profile</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </div>
              <span className="text-[10px] opacity-75 font-normal leading-none mt-0.5">(Ver Perfil Real)</span>
            </motion.a>
          </div>
        </div>

        {/* Instagrid layout with aspect ratios - 2 in a row on mobile and tablet */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group bg-cream rounded-2xl sm:rounded-3xl border border-sand-dark/40 overflow-hidden shadow-sm hover:shadow-md ${hoverBorderColor} transition-all duration-300 text-left flex flex-col justify-between cursor-pointer`}
            >
              {/* Image Post area with real image or fallback placeholder */}
              <div className="relative aspect-square w-full bg-sand/60 border-b border-sand-dark/30 overflow-hidden select-none">
                {post.image && !imageErrors[post.id] ? (
                  <img
                    src={post.image}
                    alt={post.imageDescription}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImageErrors(prev => ({ ...prev, [post.id]: true }))}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-3 sm:p-6 text-center">
                    {/* Subtle lace background */}
                    <div className="absolute inset-0 bg-grid-lace opacity-40 pointer-events-none" />
                    
                    {/* Decorative frames */}
                    <div className="absolute inset-2 sm:inset-3 border border-dashed border-sand-dark/40 rounded-xl pointer-events-none" />

                    {/* Polaroid look container */}
                    <div className="relative z-10 max-w-xs p-2 sm:p-4 flex flex-col items-center">
                      <div className={`w-7 h-7 sm:w-10 sm:h-10 rounded-full bg-cream/90 flex items-center justify-center ${accentText} mb-1.5 sm:mb-3 shadow-inner`}>
                        <Instagram className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
                      </div>
                      
                      <p className="font-mono text-[7px] sm:text-[9px] tracking-widest text-[#B3937C] font-extrabold uppercase">
                        REAL PHOTO • COMING SOON
                      </p>
                      
                      <p className="text-[10px] sm:text-xs text-charcoal/75 leading-tight sm:leading-relaxed font-sans mt-1 sm:mt-2 line-clamp-2 sm:line-clamp-none">
                        {post.imageDescription}
                      </p>
                    </div>
                  </div>
                )}

                {/* Elegant view overlay without mock stats */}
                <div className="absolute inset-0 bg-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-cream">
                  <div className="bg-charcoal px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-xs font-bold font-mono tracking-wider flex items-center gap-1.5 shadow-lg border border-sand-dark/30">
                    <span>View Post</span>
                    <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </div>
                </div>

                <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 bg-cream/80 px-1.5 sm:px-2 py-0.5 rounded shadow-sm border border-sand-dark/30">
                  <span className={`font-mono text-[7px] sm:text-[8px] ${labelText} font-bold uppercase tracking-wider`}>
                    Official Post
                  </span>
                </div>
              </div>

              {/* Caption and Social Stats Footer */}
              <div className="p-3 sm:p-5 flex-grow flex flex-col justify-between bg-cream/60">
                <div>
                  <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 mb-1.5 sm:mb-2.5">
                    <span className="font-mono text-[10px] sm:text-[11px] font-black text-charcoal truncate max-w-[110px] sm:max-w-none">
                      {info.instagramHandle}
                    </span>
                    <span className="text-sand-dark hidden sm:inline">•</span>
                    <span className={`font-mono text-[8px] sm:text-[9px] uppercase tracking-wider ${accentText} font-extrabold`}>
                      Live Update
                    </span>
                  </div>
                  
                  <p className="font-sans text-[11px] sm:text-xs md:text-sm text-charcoal whitespace-pre-wrap leading-snug sm:leading-relaxed line-clamp-3 sm:line-clamp-5">
                    {post.aspectText}
                  </p>
                </div>

                <div className="mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-sand-dark/30 flex items-center justify-between text-charcoal/65 gap-1">
                  <span className={`font-mono text-[8px] sm:text-[10px] ${feedLabel} font-extrabold uppercase tracking-tight sm:tracking-widest truncate`}>
                    📷 Instagram
                  </span>
                  
                  <span className="font-mono text-[8px] sm:text-[10px] font-bold text-charcoal/70 flex items-center gap-1 shrink-0">
                    <Calendar className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${accentText}`} />
                    {post.date}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Footer info link */}
        <div className="mt-12 text-center">
          <p className="font-sans text-xs sm:text-sm text-charcoal/60 font-medium">
            📸 Want to watch real live videos of our food in real time? Visit our official Instagram <a href={info.instagram} target="_blank" rel="noopener noreferrer" className={`${accentText} hover:underline font-bold`}>{info.instagramHandle}</a>
          </p>
          <p className="font-sans text-[11px] text-charcoal/40 italic mt-1">
            (¿Quieres ver videos en tiempo real? Visita nuestro Instagram oficial {info.instagramHandle})
          </p>
        </div>

      </div>
    </section>
  );
}
