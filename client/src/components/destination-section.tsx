import { useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Utensils } from "lucide-react";
import { Destination } from "@/lib/constants";

interface DestinationSectionProps {
  destination: Destination;
  videoSrc: string;
}

export function DestinationSection({ destination, videoSrc }: DestinationSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { amount: 0.5 });
  
  // Performance optimization: Pause video when not in view
  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView]);

  return (
    <section 
      id={destination.id} 
      ref={ref}
      className="relative h-screen w-full overflow-hidden snap-start flex items-center"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src={videoSrc}
          muted
          loop
          playsInline
          preload="auto"
        />
        {/* Subtle Overlay for text readability */}
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Text Content */}
          <motion.div 
            className="lg:col-span-8 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            <h2 className="text-7xl md:text-9xl font-serif font-bold text-white mb-2 tracking-tight">
              {destination.country}
            </h2>
            <p className="text-2xl md:text-3xl text-white/90 font-light font-serif italic max-w-2xl">
              {destination.title}
            </p>
            
            <div className="pt-8 max-w-xl">
              <p className="text-lg text-white/80 leading-relaxed">
                {destination.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-8 pt-8 text-white/90">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <span className="block text-xs uppercase tracking-widest text-white/50 mb-1">Favorite City</span>
                  <span className="text-lg font-medium">{destination.favoriteCity}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Utensils className="w-5 h-5 text-primary mt-1 shrink-0" />
                <div>
                  <span className="block text-xs uppercase tracking-widest text-white/50 mb-1">Must Try</span>
                  <a 
                    href={destination.favoriteMeal.link}
                    target="_blank"
                    rel="noreferrer"
                    className="text-lg font-medium hover:text-primary transition-colors border-b border-transparent hover:border-primary"
                  >
                    {destination.favoriteMeal.name}
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
