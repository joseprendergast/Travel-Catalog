import { useState, useEffect } from "react";
import { Menu, X, Globe } from "lucide-react";
import { destinations } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Determine active section
      const sections = destinations.map(d => d.id);
      for (const id of sections) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
        isScrolled 
          ? "bg-background/80 backdrop-blur-md border-white/10 py-3" 
          : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Globe className="w-6 h-6 text-primary group-hover:rotate-180 transition-transform duration-700" />
          <span className="font-serif text-xl font-bold tracking-wide text-white">
            WANDERLUST
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {destinations.map((dest) => (
            <button
              key={dest.id}
              onClick={() => scrollToSection(dest.id)}
              className={cn(
                "text-sm font-medium uppercase tracking-wider transition-colors hover:text-primary",
                activeSection === dest.id ? "text-primary" : "text-white/80"
              )}
            >
              {dest.country}
            </button>
          ))}
          <button className="px-6 py-2 bg-primary text-primary-foreground font-semibold rounded-full hover:bg-primary/90 transition-all transform hover:scale-105">
            Book Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {destinations.map((dest) => (
            <button
              key={dest.id}
              onClick={() => scrollToSection(dest.id)}
              className={cn(
                "text-lg font-medium text-left py-2 border-b border-white/5 last:border-0",
                activeSection === dest.id ? "text-primary" : "text-white/80"
              )}
            >
              {dest.country}
            </button>
          ))}
          <button className="w-full mt-4 py-3 bg-primary text-primary-foreground font-bold rounded-lg">
            Book Your Trip
          </button>
        </div>
      )}
    </nav>
  );
}
