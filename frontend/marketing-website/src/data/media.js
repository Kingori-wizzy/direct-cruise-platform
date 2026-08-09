/**
 * Cinematic media assets — each key maps to a DISTINCT video + poster.
 * Videos: muted autoplay loop; posters used when video fails or reduced-motion.
 */
export const cinematicMedia = {
  /** Open ocean / sea voyage */
  ocean: {
    video: 'https://videos.pexels.com/video-files/2169882/2169882-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=1080&fit=crop&q=80',
  },
  /** Cruise vessels at sea */
  cruise: {
    video: 'https://videos.pexels.com/video-files/2491284/2491284-hd_1920_1080_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&h=1080&fit=crop&q=80',
  },
  /** Coastal / beach destinations */
  coastline: {
    video: 'https://videos.pexels.com/video-files/1409899/1409899-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&h=1080&fit=crop&q=80',
  },
  /** Aircraft takeoff / air travel */
  aviation: {
    video: 'https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&q=80',
  },
  /** Urban skylines / business cities */
  city: {
    video: 'https://videos.pexels.com/video-files/3045163/3045163-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&h=1080&fit=crop&q=80',
  },
  /** Luxury hospitality interiors / resorts */
  luxury: {
    video: 'https://videos.pexels.com/video-files/3773486/3773486-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop&q=80',
  },
  /** Safari / wildlife plains */
  safari: {
    video: 'https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop&q=80',
  },
  /** East African landscapes / Kenya gateway */
  savannah: {
    video: 'https://videos.pexels.com/video-files/855281/855281-hd_1920_1080_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=1920&h=1080&fit=crop&q=80',
  },
  /** Mountains / highland adventure */
  mountain: {
    video: 'https://videos.pexels.com/video-files/857195/857195-hd_1920_1080_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&h=1080&fit=crop&q=80',
  },
  /** Mediterranean / harbour coast (distinct from cruise ship reel) */
  coast: {
    video: 'https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4',
    poster: 'https://images.unsplash.com/photo-1555881403-16967dbac5f1?w=1920&h=1080&fit=crop&q=80',
  },
  /** Close wildlife / game viewing */
  wildlife: {
    video: 'https://videos.pexels.com/video-files/2882791/2882791-uhd_2560_1440_24fps.mp4',
    poster: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920&h=1080&fit=crop&q=80',
  },
  /** Hot-air balloon / elevated journey */
  balloon: {
    video: 'https://videos.pexels.com/video-files/5532760/5532760-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?w=1920&h=1080&fit=crop&q=80',
  },
  /** Airport terminal / boarding flow — workforce & arrivals */
  terminal: {
    video: 'https://videos.pexels.com/video-files/854665/854665-hd_1920_1080_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&q=80',
  },
  /** Corporate / professional travellers */
  corporate: {
    video: 'https://videos.pexels.com/video-files/3209829/3209829-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&q=80',
  },
  /** Road transfer / arrival vehicle */
  transfer: {
    video: 'https://videos.pexels.com/video-files/3064079/3064079-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1549317661-b5a3d1ef7ab1?w=1920&h=1080&fit=crop&q=80',
  },
  /** Family travel / accompanying dependents */
  family: {
    video: 'https://videos.pexels.com/video-files/4057350/4057350-uhd_2560_1440_25fps.mp4',
    poster: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=1920&h=1080&fit=crop&q=80',
  },
};

/**
 * Sliding hero sets — themed imagery, not one shared ocean/plane loop everywhere.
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
      image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&h=1080&fit=crop&q=80',
      alt: 'Safari landscape at golden hour',
    },
    {
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&h=1080&fit=crop&q=80',
      alt: 'Modern city skyline at dusk',
    },
  ],
  /** Cruises page — vessels and embarkation atmosphere */
  cruise: [
    {
      image: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?w=1920&h=1080&fit=crop&q=80',
      alt: 'Mediterranean cruise ship on the ocean',
    },
    {
      image: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=1920&h=1080&fit=crop&q=80',
      alt: 'Cruise ship silhouette at sea',
    },
    {
      image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1920&h=1080&fit=crop&q=80',
      alt: 'Luxury cruise on open water',
    },
    {
      image: 'https://images.unsplash.com/photo-1555881403-16967dbac5f1?w=1920&h=1080&fit=crop&q=80',
      alt: 'Harbour and coastal city at dusk',
    },
  ],
  /** Hotels — hospitality-first, light journey framing */
  hotels: [
    {
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&h=1080&fit=crop&q=80',
      alt: 'Luxury hotel pool overlooking the horizon',
    },
    {
      image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&h=1080&fit=crop&q=80',
      alt: 'Boutique hotel suite with ocean light',
    },
    {
      image: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920&h=1080&fit=crop&q=80',
      alt: 'Elegant hotel lobby interior',
    },
    {
      image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&h=1080&fit=crop&q=80',
      alt: 'Resort terrace with evening light',
    },
  ],
  /** Workforce mobility — airports, cities, professionals, arrival */
  workforce: [
    {
      image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1920&h=1080&fit=crop&q=80',
      alt: 'Aircraft taking off for an international assignment',
    },
    {
      image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1920&h=1080&fit=crop&q=80',
      alt: 'Professionals collaborating before travel',
    },
    {
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1920&h=1080&fit=crop&q=80',
      alt: 'Destination city skyline',
    },
    {
      image: 'https://images.unsplash.com/photo-1549317661-b5a3d1ef7ab1?w=1920&h=1080&fit=crop&q=80',
      alt: 'Airport arrival transfer',
    },
  ],
};

/** Map page / service themes → cinematic media key */
export const sectionMediaMap = {
  home: 'journey',
  flights: 'aviation',
  cruises: 'cruise',
  hotels: 'luxury',
  tourism: 'savannah',
  student: 'terminal',
  business: 'city',
  arrival: 'terminal',
  workforce: 'corporate',
  packages: 'coastline',
  destinations: 'city',
  blog: 'coastline',
  faq: 'ocean',
  about: 'journey',
};

export function getMedia(key) {
  return cinematicMedia[key] || cinematicMedia.ocean;
}

export function getHeroSlides(setKey = 'journey') {
  return heroSlideSets[setKey] || heroSlideSets.journey;
}
