import { Globe } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 py-6">
      <div className="container mx-auto px-6">
        <div className="flex items-center gap-2 cursor-pointer group w-fit" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Globe className="w-6 h-6 text-primary group-hover:rotate-180 transition-transform duration-700" />
          <span className="font-serif text-xl font-bold tracking-wide text-white">
            WANDERLUST
          </span>
        </div>
      </div>
    </nav>
  );
}
