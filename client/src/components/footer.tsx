import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-background text-white/60 pt-20 pb-10 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <h3 className="font-serif text-2xl text-white font-bold">WANDERLUST</h3>
            <p className="text-sm leading-relaxed">
              Curating exceptional travel experiences for the discerning explorer. 
              Discover the world's most breathtaking destinations with us.
            </p>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-wider text-sm">Contact</h4>
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-primary" />
              <span>123 Traveler's Way, New York, NY</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-4 h-4 text-primary" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-primary" />
              <span>concierge@wanderlust.com</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-wider text-sm">Destinations</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#usa" className="hover:text-primary transition-colors">USA</a></li>
              <li><a href="#brazil" className="hover:text-primary transition-colors">Brazil</a></li>
              <li><a href="#belgium" className="hover:text-primary transition-colors">Belgium</a></li>
              <li><a href="#spain" className="hover:text-primary transition-colors">Spain</a></li>
              <li><a href="#germany" className="hover:text-primary transition-colors">Germany</a></li>
            </ul>
          </div>
          
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-wider text-sm">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Wanderlust Travel Catalog. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
