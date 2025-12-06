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
      className="relative h-screen w-full overflow-hidden snap-start flex items-end pb-24 lg:items-center lg:pb-0"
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
        <div className="absolute inset-0 bg-black/10" />
      </div>

      {/* Content Container */}
      <div className="container relative z-10 px-6 mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Main Text Content */}
          <motion.div 
            className="lg:col-span-10 space-y-6"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false }}
          >
            {/* Country Title with Background Highlight */}
            <div>
              <h2 className="text-7xl md:text-9xl font-serif font-bold text-white tracking-tight leading-none inline bg-black/40 backdrop-blur-sm px-4 py-2 decoration-clone box-decoration-clone">
                {destination.country}
              </h2>
            </div>
            
            {/* Tagline with Background Highlight */}
            <div>
              <p className="text-2xl md:text-4xl text-white font-light font-serif italic inline bg-black/40 backdrop-blur-sm px-4 py-2 decoration-clone box-decoration-clone">
                {destination.title}
              </p>
            </div>
            
            {/* Description Card */}
            <div className="pt-8 max-w-2xl">
              <div className="bg-black/40 backdrop-blur-md p-6 md:p-8 border-l-4 border-primary">
                <p className="text-lg md:text-xl text-white leading-relaxed">
                  {destination.description}
                </p>

                <div className="flex flex-col sm:flex-row gap-8 pt-6 mt-6 border-t border-white/10 text-white">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <span className="text-xs uppercase tracking-widest text-white/60 block mb-0.5">Favorite City</span>
                      <span className="text-lg font-medium">{destination.favoriteCity}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Utensils className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <span className="text-xs uppercase tracking-widest text-white/60 block mb-0.5">Must Try</span>
                      <a 
                        href={destination.favoriteMeal.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-lg font-medium hover:text-primary transition-colors"
                      >
                        {destination.favoriteMeal.name}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
