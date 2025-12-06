import { Navbar } from "@/components/navbar";
import { DestinationSection } from "@/components/destination-section";
import { NavigationDots } from "@/components/navigation-dots";
import { destinations } from "@/lib/constants";

// Assets (Updated with HQ versions)
import usaVideo from "@assets/generated_videos/new_york_city_nightscape_hq.mp4";
import brazilVideo from "@assets/generated_videos/rio_de_janeiro_sunrise_hq.mp4";
import belgiumVideo from "@assets/generated_videos/brussels_evening_ambiance_hq.mp4";
import spainVideo from "@assets/generated_videos/madrid_artistic_soul_hq.mp4";
import germanyVideo from "@assets/generated_videos/oktoberfest_celebration_hq.mp4";

const videoMap: Record<string, string> = {
  "usa": usaVideo,
  "brazil": brazilVideo,
  "belgium": belgiumVideo,
  "spain": spainVideo,
  "germany": germanyVideo
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      <NavigationDots />
      
      <main className="snap-y snap-mandatory h-screen overflow-y-scroll scroll-smooth">
        {destinations.map((destination) => (
          <DestinationSection 
            key={destination.id}
            destination={destination}
            videoSrc={videoMap[destination.id]}
          />
        ))}
      </main>
    </div>
  );
}
