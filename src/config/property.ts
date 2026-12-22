import {
  Bath,
  BedDouble,
  Car,
  ChefHat,
  Droplets,
  Dumbbell,
  Home,
  Maximize,
  ShieldCheck,
  SunMedium,
  Waves,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import usumaHero from '../assets/images/hero_maitama_residence_1797934715781.jpg';
import usumaLiving from '../assets/images/gallery_living_salon_1797934717974.jpg';
import usumaKitchen from '../assets/images/gallery_kitchen_dining_1797934717541.jpg';
import usumaSuite from '../assets/images/gallery_primary_suite_1797934719307.jpg';
import usumaPool from '../assets/images/gallery_pool_courtyard_1797934717145.jpg';
import bourdillonHero from '../assets/images/prop_bourdillon_ikoyi_1797935172753.jpg';
import bourdillonInterior from '../assets/images/prop_bourdillon_interior_1797935172831.jpg';
import bananaHero from '../assets/images/prop_banana_island_1797935174276.jpg';
import bananaInterior from '../assets/images/prop_banana_interior_1797935174276.jpg';
import asokoroHero from '../assets/images/prop_asokoro_crest_1797935173974.jpg';
import asokoroInterior from '../assets/images/prop_asokoro_interior_1797935175105.jpg';
import directorPortrait from '../assets/images/agent_director_portrait_1797934720407.jpg';

export interface Stat {
  icon: LucideIcon;
  label: string;
  value: string;
}

export interface Amenity {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
  narration: string;
  span?: 'wide' | 'normal';
}

export interface PropertyAgent {
  name: string;
  title: string;
  phone: string;
  email: string;
  photo: string;
  license: string;
}

export type ListingStatus = 'Private Annual Lease' | 'For Sale' | 'Now Leasing';
export type PriceSuffix = '/ year' | '/ month' | 'total';

export interface PropertyConfig {
  id: string;
  brand: string;
  agency: string;
  status: ListingStatus;
  name: string;
  tagline: string;
  city: string;
  neighborhood: string;
  location: string;
  fullAddress: string;
  price: number;
  priceSuffix: PriceSuffix;
  bedrooms: number;
  bathrooms: number;
  areaSqm: number;
  parking: string;
  description: string[];
  hero: { image: string };
  stats: Stat[];
  highlights: string[];
  gallery: GalleryImage[];
  amenities: Amenity[];
  walkthroughVideoUrl?: string;
  agent: PropertyAgent;
  isCustom?: boolean;
  ownerId?: string;
}

export const defaultAgent: PropertyAgent = {
  name: 'Tunde Adeyemi',
  title: 'Senior Director, Private Leasing',
  phone: '+234 809 555 0142',
  email: 'enquiries@homebridge.ng',
  photo: directorPortrait,
  license: 'RC 1842906 · Abuja & Lagos Private Office',
};

export const defaultAmenities: Amenity[] = [
  {
    icon: Waves,
    title: 'Infinity Pool & Deck',
    description: 'Heated lap pool lined in dark stone with honed travertine lounge deck.',
  },
  {
    icon: SunMedium,
    title: '24/7 Hybrid Power',
    description: 'High-capacity solar array, lithium battery bank, and silent dual backup generators.',
  },
  {
    icon: ChefHat,
    title: 'Show & Wet Kitchens',
    description: 'Fluted teak and granite show kitchen paired with a fully fitted concealed service kitchen.',
  },
  {
    icon: Home,
    title: '2-Room Boys’ Quarters',
    description: 'Self-contained staff suite with private gated service entrance and utility court.',
  },
  {
    icon: Dumbbell,
    title: 'Wellness Studio',
    description: 'Private fitness room, steam suite, and shaded outdoor garden terrace.',
  },
  {
    icon: ShieldCheck,
    title: 'Embassy-Grade Security',
    description: 'Electric perimeter fence, 24/7 CCTV, biometric gate access, and manned guardhouse.',
  },
  {
    icon: Droplets,
    title: 'Borehole & Filtration',
    description: 'Dedicated industrial borehole with multi-stage UV treatment and reserve storage.',
  },
  {
    icon: Wifi,
    title: 'Smart Automation',
    description: 'Fibre internet, scene lighting, zoned cooling, and motorised timber louvres.',
  },
];

export function buildStats(
  bedrooms: number,
  bathrooms: number,
  areaSqm: number,
  parking: string
): Stat[] {
  return [
    { icon: BedDouble, label: 'Bedrooms', value: String(bedrooms) },
    { icon: Bath, label: 'Bathrooms', value: String(bathrooms) },
    { icon: Maximize, label: 'Interior', value: `${areaSqm.toLocaleString('en-NG')} sqm` },
    { icon: Car, label: 'Parking', value: parking },
  ];
}

export function formatNaira(amount: number): string {
  return `₦${Math.round(amount).toLocaleString('en-NG')}`;
}

export function formatNairaCompact(amount: number): string {
  if (amount >= 1_000_000_000) {
    const val = amount / 1_000_000_000;
    return `₦${val % 1 === 0 ? val.toFixed(0) : val.toFixed(2)}B`;
  }
  if (amount >= 1_000_000) {
    const val = amount / 1_000_000;
    return `₦${val % 1 === 0 ? val.toFixed(0) : val.toFixed(1)}M`;
  }
  return formatNaira(amount);
}

export const flagshipProperties: PropertyConfig[] = [
  {
    id: 'usuma-pavilion-maitama',
    brand: 'HOME BRIDGE',
    agency: 'HOME BRIDGE',
    status: 'Private Annual Lease',
    name: 'The Usuma Pavilion',
    tagline:
      'Where warm Abuja stone, hand-worked teak, and swaying palms gather quietly around still water.',
    city: 'Abuja',
    neighborhood: 'Maitama',
    location: 'Usuma Close · Maitama, Abuja',
    fullAddress: '24 Usuma Close, Maitama, Abuja, FCT, Nigeria',
    price: 85_000_000,
    priceSuffix: '/ year',
    bedrooms: 5,
    bathrooms: 6.5,
    areaSqm: 720,
    parking: '4 Cars',
    description: [
      'Tucked behind private gates off Usuma Close in Maitama, The Usuma Pavilion is a sanctuary shaped by light, natural breeze, and honest craft — cantilevered teak meeting dressed Abuja granite beside a mirror-calm lap pool.',
      'Represented exclusively by HOME BRIDGE for discerning families, returning diaspora executives, and diplomatic missions, every living space unfolds effortlessly into shaded palm courtyards — uniting stillness with 24/7 hybrid power and turnkey smart comfort.',
    ],
    hero: { image: usumaHero },
    stats: buildStats(5, 6.5, 720, '4 Cars'),
    highlights: [
      'Cantilevered teak & Abuja stone',
      '24/7 solar & dual generator power',
      '22m courtyard lap pool',
      'Separate show & wet kitchens',
      '2-room boys’ quarters',
      'Embassy-grade security',
    ],
    gallery: [
      {
        src: usumaLiving,
        alt: 'Double-height living salon opening onto a palm courtyard in Maitama, Abuja',
        caption: 'Living Salon & Courtyard',
        narration:
          'Step into a double-height salon where retracting bronze glass dissolves the wall between travertine floors and the shaded palm courtyard.',
        span: 'wide',
      },
      {
        src: usumaKitchen,
        alt: 'Chef’s kitchen with fluted teak cabinetry and dark honed granite island',
        caption: 'Show Kitchen & Dining',
        narration:
          'Fluted teak millwork and a monolithic dark granite island anchor daily dining, backed by a fully fitted service kitchen out of sight.',
        span: 'normal',
      },
      {
        src: usumaSuite,
        alt: 'Primary bedroom suite with sliding timber louvers overlooking the Abuja hills',
        caption: 'Primary Suite & Hill Terrace',
        narration:
          'Timber louvres slide open to catch the cool evening breeze above Maitama’s tree-lined ridges in complete quiet and privacy.',
        span: 'normal',
      },
      {
        src: usumaPool,
        alt: 'Twilight courtyard infinity pool with travertine deck, palms, and fire bowls',
        caption: 'Twilight Pool Courtyard',
        narration:
          'At dusk, fire bowls and underwater lighting reflect across the 22-metre stone pool — a calm private retreat in the heart of the capital.',
        span: 'wide',
      },
    ],
    amenities: defaultAmenities,
    agent: defaultAgent,
  },
  {
    id: 'bourdillon-court-ikoyi',
    brand: 'HOME BRIDGE',
    agency: 'HOME BRIDGE',
    status: 'Private Annual Lease',
    name: 'The Bourdillon Court',
    tagline:
      'Limestone stillness wrapped in handcrafted teak screens beneath Ikoyi’s mature mango canopy.',
    city: 'Lagos',
    neighborhood: 'Old Ikoyi',
    location: 'Bourdillon Road · Old Ikoyi, Lagos',
    fullAddress: '18 Bourdillon Court, Old Ikoyi, Lagos, Nigeria',
    price: 120_000_000,
    priceSuffix: '/ year',
    bedrooms: 6,
    bathrooms: 7,
    areaSqm: 840,
    parking: '5 Cars',
    description: [
      'Positioned along one of Old Ikoyi’s quietest leafy lanes, The Bourdillon Court reinterprets classic Lagos courtyard living through pale limestone, deep overhanging verandahs, and vertical African teak screens that filter the tropical sun.',
      'Six generous en-suite bedrooms wrap around a serene reflecting pool and manicured garden, giving families rare breathing room minutes from Victoria Island’s commercial core.',
    ],
    hero: { image: bourdillonHero },
    stats: buildStats(6, 7, 840, '5 Cars'),
    highlights: [
      'Leafy Old Ikoyi enclave',
      'Handcrafted teak privacy screens',
      'Private reflecting lap pool',
      'Double-volume garden dining',
      '2-room boys’ quarters',
      'Solar + dual generator hybrid',
    ],
    gallery: [
      {
        src: bourdillonHero,
        alt: 'Limestone and teak tropical modernist villa surrounded by mango trees in Old Ikoyi',
        caption: 'Garden Arrival & Verandah',
        narration:
          'Mature mango and palm trees frame a cool limestone arrival court designed for quiet privacy in the centre of Old Ikoyi.',
        span: 'wide',
      },
      {
        src: bourdillonInterior,
        alt: 'Living and dining pavilion opening directly onto a shaded Ikoyi palm courtyard',
        caption: 'Courtyard Living Pavilion',
        narration:
          'Full-height bronze doors fold back completely so trade winds move naturally through ivory linen lounges and the walnut dining gallery.',
        span: 'normal',
      },
      {
        src: usumaKitchen,
        alt: 'Fluted teak chef kitchen with dark granite island',
        caption: 'Culinary Suite',
        narration:
          'Entertain effortlessly across a generous stone island and adjacent concealed wet kitchen tailored for hosting.',
        span: 'normal',
      },
      {
        src: usumaSuite,
        alt: 'Serene primary bedroom opening onto a green private balcony',
        caption: 'Private Bedroom Wing',
        narration:
          'Tucked upstairs behind filtered timber screens, the primary suite offers calm garden vistas and spa-grade stone finishes.',
        span: 'wide',
      },
    ],
    amenities: defaultAmenities,
    agent: defaultAgent,
  },
  {
    id: 'banana-island-waterfront',
    brand: 'HOME BRIDGE',
    agency: 'HOME BRIDGE',
    status: 'Now Leasing',
    name: 'Banana Island Waterfront',
    tagline:
      'Cantilevered glass and travertine opening directly onto golden Lagos Lagoon sunsets and a private jetty.',
    city: 'Lagos',
    neighborhood: 'Banana Island',
    location: '1st Avenue Waterfront · Banana Island, Lagos',
    fullAddress: '7 Waterfront Crescent, Banana Island, Ikoyi, Lagos',
    price: 160_000_000,
    priceSuffix: '/ year',
    bedrooms: 5,
    bathrooms: 6.5,
    areaSqm: 910,
    parking: '6 Cars',
    description: [
      'Commanding uninterrupted western exposure across the Lagos Lagoon, this signature waterfront villa pairs cantilevered travertine roof planes with full-height bronze glazing that turns every sunset into living artwork.',
      'Step straight from the double-height waterfront salon onto an infinity-edge terrace and private timber boat jetty, supported by full home automation, staff quarters, and 24/7 estate security.',
    ],
    hero: { image: bananaHero },
    stats: buildStats(5, 6.5, 910, '6 Cars'),
    highlights: [
      'Direct lagoon frontage & jetty',
      'Sunset infinity pool terrace',
      'Double-height panoramic salon',
      'Full Crestron smart automation',
      '3-room staff quarters',
      '24/7 estate & marine security',
    ],
    gallery: [
      {
        src: bananaHero,
        alt: 'Waterfront glass and travertine mansion with private boat jetty on Banana Island',
        caption: 'Lagoon Frontage & Jetty',
        narration:
          'Arrive by water or private drive to a sculpted travertine facade anchored beside calm golden lagoon water and a private boat dock.',
        span: 'wide',
      },
      {
        src: bananaInterior,
        alt: 'Double-height Banana Island living room overlooking the Lagos Lagoon at sunset',
        caption: 'Double-Height Lagoon Salon',
        narration:
          'Corner-to-corner glass opens the main salon to panoramic sunset horizons, brushed brass warmth, and curated Nigerian contemporary art.',
        span: 'normal',
      },
      {
        src: usumaPool,
        alt: 'Twilight pool terrace with warm fire bowls and stone deck',
        caption: 'Evening Pool Deck',
        narration:
          'Host intimate twilight gatherings beside the still infinity edge as warm amber lights shimmer over the water.',
        span: 'normal',
      },
      {
        src: usumaKitchen,
        alt: 'Sculpted granite and fluted teak show kitchen',
        caption: 'Gourmet Show Kitchen',
        narration:
          'Crafted in dark honed granite and warm teak with seamless pantry access for private chefs and weekend entertaining.',
        span: 'wide',
      },
    ],
    amenities: defaultAmenities,
    agent: defaultAgent,
  },
  {
    id: 'asokoro-crest-abuja',
    brand: 'HOME BRIDGE',
    agency: 'HOME BRIDGE',
    status: 'Private Annual Lease',
    name: 'The Asokoro Crest',
    tagline:
      'Elevated Abuja granite and cedar perched above the green belt with sweeping twilight views.',
    city: 'Abuja',
    neighborhood: 'Asokoro',
    location: 'Hilltop Drive · Asokoro, Abuja',
    fullAddress: '11 Hilltop Ridge Drive, Asokoro, Abuja, FCT, Nigeria',
    price: 75_000_000,
    priceSuffix: '/ year',
    bedrooms: 5,
    bathrooms: 5.5,
    areaSqm: 660,
    parking: '4 Cars',
    description: [
      'Set along a tranquil ridge in Asokoro, The Asokoro Crest celebrates the natural topography of Abuja with hand-dressed granite masonry, cantilevered cedar eaves, and terraced stone gardens overlooking the valley below.',
      'Designed for diplomatic living and serene family life alike, its expansive elevated lounge frames city lights every dusk while keeping complete privacy within a fortified, solar-backed compound.',
    ],
    hero: { image: asokoroHero },
    stats: buildStats(5, 5.5, 660, '4 Cars'),
    highlights: [
      'Panoramic Asokoro ridge views',
      'Hand-dressed Abuja granite',
      'Terraced native stone gardens',
      'Elevated limestone fireplace lounge',
      '2-room boys’ quarters',
      'Ambassadorial-grade security',
    ],
    gallery: [
      {
        src: asokoroHero,
        alt: 'Hillside stone and cedar diplomatic villa in Asokoro, Abuja at twilight',
        caption: 'Hillside Arrival at Dusk',
        narration:
          'Framed by acacia trees and terraced stone paths, the villa glows warmly above Abuja’s green belt as evening lights come alive.',
        span: 'wide',
      },
      {
        src: asokoroInterior,
        alt: 'Elevated limestone fireplace family lounge overlooking Abuja hills at dusk',
        caption: 'Valley-View Fireplace Lounge',
        narration:
          'Wrap-around sliding doors extend the warm timber-lined lounge directly onto a stone terrace suspended above the hills.',
        span: 'normal',
      },
      {
        src: usumaSuite,
        alt: 'Primary suite overlooking Abuja hills with ivory linens and teak platform',
        caption: 'Elevated Primary Suite',
        narration:
          'Wake to soft hillside mist and filtered morning light across crisp ivory linens, herringbone oak, and warm brass sconces.',
        span: 'normal',
      },
      {
        src: usumaPool,
        alt: 'Infinity lap pool lined in dark stone with travertine terrace',
        caption: 'Terraced Lap Pool',
        narration:
          'A quiet edge pool mirrors the twilight sky, bordered by textured stone walls and mature tropical greenery.',
        span: 'wide',
      },
    ],
    amenities: defaultAmenities,
    agent: defaultAgent,
  },
];

// Kept for backward compatibility if any single reference reads default property
export const property = flagshipProperties[0];
