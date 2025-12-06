import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { MapPin, Utensils, ArrowRight } from "lucide-react";
import { Destination } from "@/lib/constants";
import { Button } from "@/components/ui/button";

interface DestinationSectionProps {
  destination: Destination;
  videoSrc: string;
}

export function DestinationSection({ destination, videoSrc }: DestinationSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(ref, { amount: 0.1 }); // Trigger when 10% visible
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  // Performance optimization: Pause video when not in view
  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current.play().catch(() => {
            // Autoplay might be blocked, ignore error
        });
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView]);

  return (
    <section 
      id={destination.id} 
      ref={ref}
      className="relative h-screen w-full overflow-hidden"
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full bg-black">
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover opacity-80"
          src={videoSrc}
          muted
          loop
          playsInline
          preload="metadata"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content Container */}
      <div className="container relative z-10 h-full flex flex-col justify-center px-6 mx-auto">
        <motion.div 
          style={{ y, opacity }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          {/* Main Text Content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="h-px w-12 bg-primary"></span>
                <span className="text-primary uppercase tracking-widest text-sm font-bold">
                  Discover
                </span>
              </div>
              <h2 className="text-6xl md:text-8xl font-serif font-bold text-white mb-2 text-shadow-lg">
                {destination.country}
              </h2>
              <p className="text-xl md:text-2xl text-white/90 font-light italic font-serif">
                {destination.title}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="glass-panel p-8 rounded-xl max-w-2xl"
            >
              <p className="text-lg text-white/90 leading-relaxed mb-6">
                {destination.valueDescription}
              </p>
              <p className="text-base text-white/70 mb-8 border-l-2 border-primary pl-4 italic">
                "{destination.excitementHook}"
              </p>
              
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-lg font-semibold group transition-all duration-300 cursor-pointer">
                Explore Itinerary
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>

          {/* Sidebar / Details */}
          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="glass-panel p-6 rounded-xl w-full max-w-md"
            >
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/20 text-primary">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-wider text-white/60 mb-1">Favorite City</h4>
                    <p className="text-xl font-serif text-white">{destination.favoriteCity}</p>
                  </div>
                </div>

                <div className="h-px bg-white/10 w-full" />

                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-primary/20 text-primary">
                    <Utensils className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-sm uppercase tracking-wider text-white/60 mb-1">Must Try</h4>
                    <a 
                      href={destination.favoriteMeal.link}
                      target="_blank"
                      rel="noreferrer" 
                      className="text-xl font-serif text-white hover:text-primary transition-colors underline decoration-white/30 underline-offset-4"
                    >
                      {destination.favoriteMeal.name}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
         <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent opacity-50"></div>
      </div>
    </section>
  );
}
