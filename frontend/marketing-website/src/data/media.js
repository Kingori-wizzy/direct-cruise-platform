/**
 * Cinematic media assets — optimized MP4 posters with image fallbacks.
 * Videos: muted autoplay loop; posters used when video fails or reduced-motion.
 */
export const cinematicMedia = {
  ocean: {
    video: 'https://videos.pexels.com/video-files/2169882/2169882-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=1080&fit=crop&q=80',
  },
  cruise: {
    video: 'https://videos.pexels.com/video-files/2491284/2491284-hd_1920_1080_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&h=1080&fit=crop&q=80',
  },
  coastline: {
    video: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&q=80',
  },
  aviation: {
    video: 'https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&q=80',
  },
  city: {
    video: 'https://videos.pexels.com/video-files/3045163/3045163-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=1920&h=1080&fit=crop&q=80',
  },
  luxury: {
    video: 'https://videos.pexels.com/video-files/5532760/5532760-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop&q=80',
  },
  safari: {
    video: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop&q=80',
  },
  savannah: {
    video: 'https://videos.pexels.com/video-files/2169882/2169882-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=1920&h=1080&fit=crop&q=80',
  },
  mountain: {
    video: 'https://videos.pexels.com/video-files/5532760/5532760-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&h=1080&fit=crop&q=80',
  },
  coast: {
    video: 'https://videos.pexels.com/video-files/2491284/2491284-hd_1920_1080_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&q=80',
  },
  wildlife: {
    video: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&h=1080&fit=crop&q=80',
  },
  balloon: {
    video: 'https://videos.pexels.com/video-files/2169882/2169882-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1920&h=1080&fit=crop&q=80',
  },
};

/**
 * Sliding hero sets — cruise on the ocean + aircraft taking off (and related journey frames).
 */
export const heroSlideSets = {
  /** Home / About — sea & sky journey */
  journey: [
    {
      image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=1080&fit=crop&q=80',
      alt: 'Luxury cruise ship sailing on open ocean',
    },
    {
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&q=80',
      alt: 'Commercial airliner taking off into blue sky',
    },
    {
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&h=1080&fit=crop&q=80',
      alt: 'Cruise ship at sea under golden light',
    },
    {
      image: 'https://images.unsplash.com/photo-1569154941061-e2311f0c4d0d?w=1920&h=1080&fit=crop&q=80',
      alt: 'Aircraft climbing after takeoff',
    },
    {
      image: 'https://images.unsplash.com/photo-1559599746-8823b38544c6?w=1920&h=1080&fit=crop&q=80',
      alt: 'Ocean liner cutting through deep blue water',
    },
    {
      image: 'https://images.unsplash.com/photo-1464037866556-6812c9d1c267?w=1920&h=1080&fit=crop&q=80',
      alt: 'Jet aircraft departing over runway',
    },
  ],
  /** Cruises page — ocean vessels with air connections */
  cruise: [
    {
      image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=1080&fit=crop&q=80',
      alt: 'Mediterranean cruise ship on the ocean',
    },
    {
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&q=80',
      alt: 'Flight taking off toward embarkation city',
    },
    {
      image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1920&h=1080&fit=crop&q=80',
      alt: 'Cruise ship silhouette at sea',
    },
    {
      image: 'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=1920&h=1080&fit=crop&q=80',
      alt: 'Airplane ascending after takeoff',
    },
    {
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&h=1080&fit=crop&q=80',
      alt: 'Luxury cruise on open water',
    },
    {
      image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?w=1920&h=1080&fit=crop&q=80',
      alt: 'Aircraft wheels leaving the runway',
    },
  ],
  /** Hotels — stays framed with cruise & flight journey imagery */
  hotels: [
    {
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop&q=80',
      alt: 'Luxury hotel pool overlooking the horizon',
    },
    {
      image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=1080&fit=crop&q=80',
      alt: 'Cruise ship sailing the ocean',
    },
    {
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&q=80',
      alt: 'Airplane taking off at dusk',
    },
    {
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&h=1080&fit=crop&q=80',
      alt: 'Boutique hotel suite with ocean light',
    },
    {
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&h=1080&fit=crop&q=80',
      alt: 'Cruise liner on calm seas',
    },
    {
      image: 'https://images.unsplash.com/photo-1569154941061-e2311f0c4d0d?w=1920&h=1080&fit=crop&q=80',
      alt: 'Airliner climbing after takeoff',
    },
  ],
};

export function getMedia(key) {
  return cinematicMedia[key] || cinematicMedia.ocean;
}

export function getHeroSlides(setKey = 'journey') {
  return heroSlideSets[setKey] || heroSlideSets.journey;
}
