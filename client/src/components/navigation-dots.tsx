import { cn } from "@/lib/utils";
import { destinations } from "@/lib/constants";
import { useEffect, useState } from "react";

export function NavigationDots() {
  const [activeId, setActiveId] = useState(destinations[0].id);

  useEffect(() => {
    const handleScroll = () => {
      const sections = destinations.map(d => document.getElementById(d.id));
      
      const current = sections.find(section => {
        if (!section) return false;
        const rect = section.getBoundingClientRect();
        return rect.top >= -window.innerHeight / 2 && rect.top < window.innerHeight / 2;
      });

      if (current) {
        setActiveId(current.id);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col gap-4">
      {destinations.map((dest) => (
        <button
          key={dest.id}
          onClick={() => scrollTo(dest.id)}
          className="group relative flex items-center justify-end"
          aria-label={`Scroll to ${dest.country}`}
        >
          <span className={cn(
            "absolute right-8 px-2 py-1 bg-black/50 backdrop-blur-sm rounded text-xs text-white opacity-0 transition-opacity duration-300 pointer-events-none whitespace-nowrap",
            "group-hover:opacity-100"
          )}>
            {dest.country}
          </span>
          <div className={cn(
            "w-3 h-3 rounded-full border-2 transition-all duration-300",
            activeId === dest.id 
              ? "bg-primary border-primary scale-125" 
              : "bg-transparent border-white/50 hover:border-white hover:bg-white/20"
          )} />
        </button>
      ))}
    </div>
  );
}
