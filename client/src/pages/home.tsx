import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { DestinationSection } from "@/components/destination-section";
import { destinations } from "@/lib/constants";

// Assets
import usaVideo from "@assets/generated_videos/new_york_city_nightscape.mp4";
import brazilVideo from "@assets/generated_videos/rio_de_janeiro_sunrise.mp4";
import belgiumVideo from "@assets/generated_videos/brussels_evening_ambiance.mp4";
import spainVideo from "@assets/generated_videos/madrid_artistic_soul.mp4";
import germanyVideo from "@assets/generated_videos/oktoberfest_celebration.mp4";

const videoMap: Record<string, string> = {
  "usa": usaVideo,
  "brazil": brazilVideo,
  "belgium": belgiumVideo,
  "spain": spainVideo,
  "germany": germanyVideo
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-white selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      
      <main className="relative">
        {destinations.map((destination) => (
          <DestinationSection 
            key={destination.id}
            destination={destination}
            videoSrc={videoMap[destination.id]}
          />
        ))}
        
        <div className="snap-start">
          <Footer />
        </div>
      </main>
    </div>
  );
}
