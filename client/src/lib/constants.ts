
export interface Destination {
  id: string;
  country: string;
  title: string;
  description: string;
  valueDescription: string;
  excitementHook: string;
  favoriteCity: string;
  favoriteMeal: {
    name: string;
    link: string;
  };
  videoSummary: string; // To match with generated assets if needed, or just ID
}

export const destinations: Destination[] = [
  {
    id: "usa",
    country: "USA",
    title: "Where Dreams Touch the Sky",
    description: "From coast to coast, experience the diversity of American innovation, natural wonders, and cultural melting pots that define a nation of endless possibilities.",
    valueDescription: "America delivers incredible diversity and iconic experiences. From world-class museums to natural wonders, you get unforgettable memories at every budget level. New York alone offers more free attractions and cultural experiences than most countries combined.",
    excitementHook: "Stand beneath skyscrapers that pierce the clouds, feel the energy of Times Square at midnight, and taste cuisines from every corner of the globe—all in one electric city that never sleeps.",
    favoriteCity: "New York",
    favoriteMeal: {
      name: "New York Empire Steak",
      link: "https://www.google.com/maps/search/New+York+Steakhouse" 
    },
    videoSummary: "New York City Nightscape"
  },
  {
    id: "brazil",
    country: "Brazil",
    title: "Where Rhythm Meets Paradise",
    description: "Dance through streets alive with samba, explore the Amazon's green cathedral, and feel the warmth of a nation that celebrates life with unmatched passion.",
    valueDescription: "Brazil is one of South America's best value destinations. Your dollar stretches far for beachfront accommodations, world-class dining, and unforgettable experiences. Rio offers luxury at a fraction of European prices with twice the energy.",
    excitementHook: "Dance until dawn at a street samba party, watch the sun rise over Christ the Redeemer, and sink your toes into Copacabana's warm sand—all while the rhythm of bossa nova fills the tropical air.",
    favoriteCity: "Rio de Janeiro",
    favoriteMeal: {
      name: "Traditional Feijoada",
      link: "https://www.google.com/maps/search/Feijoada+Rio+de+Janeiro"
    },
    videoSummary: "Rio de Janeiro Sunrise"
  },
  {
    id: "belgium",
    country: "Belgium",
    title: "Timeless Charm in Every Corner",
    description: "Discover medieval squares, world-renowned chocolates, and centuries-old brewing traditions in a country where art, history, and culinary excellence intertwine.",
    valueDescription: "Belgium offers exceptional value for Western Europe. Premium chocolates, world-renowned beers, and Michelin-quality dining come at surprisingly reasonable prices. Brussels delivers grand architecture and cultural richness without the tourist markups of neighboring capitals.",
    excitementHook: "Wander medieval squares lit by gaslight, savor centuries-old brewing traditions in cozy taverns, and discover why this tiny nation produces the world's finest chocolates and over 1,500 varieties of beer.",
    favoriteCity: "Brussels",
    favoriteMeal: {
      name: "Trappist Beer",
      link: "https://www.google.com/maps/search/Brussels+Brewery"
    },
    videoSummary: "Brussels Evening Ambiance"
  },
  {
    id: "spain",
    country: "Spain",
    title: "Passion Painted in Sunlight",
    description: "From Gaudí's architectural masterpieces to fiery flamenco rhythms, immerse yourself in a culture where every moment is lived with intensity and joy.",
    valueDescription: "Spain offers unbeatable value in Western Europe. World-class tapas, endless wine, and vibrant nightlife come at prices that'll make you smile. Madrid delivers museum-quality art, architectural wonders, and some of Europe's best dining without breaking the bank.",
    excitementHook: "Lose yourself in Gaudí's architectural fantasies, dance to fiery flamenco until dawn, and hop from tapas bar to tapas bar discovering why Spaniards believe every meal should be a celebration.",
    favoriteCity: "Madrid",
    favoriteMeal: {
      name: "BiBo by Dani García",
      link: "https://www.google.com/maps/search/BiBo+Dani+Garcia+Madrid"
    },
    videoSummary: "Madrid Artistic Soul"
  },
  {
    id: "germany",
    country: "Germany",
    title: "Tradition Meets Innovation",
    description: "Experience the precision of engineering, the depth of history, and the warmth of beer hall camaraderie in a nation that honors its past while shaping the future.",
    valueDescription: "Germany delivers premium quality at fair prices. Excellent public transportation, affordable accommodations, and hearty meals make this an incredible value destination. Munich combines Bavarian charm with world-class museums and beer gardens where locals and travelers alike enjoy life without pretension.",
    excitementHook: "Raise a massive stein in a thousand-year-old beer hall, explore fairy-tale castles nestled in Alpine forests, and experience the infectious joy of Oktoberfest where strangers become friends after just one toast.",
    favoriteCity: "Munich",
    favoriteMeal: {
      name: "Apfelstrudel",
      link: "https://www.google.com/maps/search/Munich+Cafe+Apfelstrudel"
    },
    videoSummary: "Oktoberfest Celebration"
  }
];
