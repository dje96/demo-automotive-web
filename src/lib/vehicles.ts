/**
 * NOMAD vehicle catalogue — data model consumed by vehicle detail, build & price,
 * test drive, and homepage components. Image paths resolve to /public/images/*
 * (AI-generated in the build's image step).
 */

export interface SpecItem {
  label: string;
  value: string;
}

export interface ConfigOption {
  id: string;
  name: string;
  /** Price delta in USD relative to the base trim. */
  price: number;
  /** Optional hex for colour swatches. */
  hex?: string;
  description?: string;
}

export interface ConfigGroup {
  id: string;
  label: string;
  type: 'trim' | 'color' | 'wheels' | 'interior' | 'package';
  options: ConfigOption[];
}

export interface Vehicle {
  id: string;
  name: string;
  type: string;
  tagline: string;
  startingPrice: number;
  heroImage: string;
  sideImage: string;
  interiorImage: string;
  /** Headline specs shown as a mono-labelled row. */
  keySpecs: SpecItem[];
  /** Full spec table grouped for the detail page. */
  specs: { group: string; items: SpecItem[] }[];
  description: string[];
  config: ConfigGroup[];
}

export const vehicles: Vehicle[] = [
  {
    id: 'ridge',
    name: 'The Ridge',
    type: 'Electric Adventure Truck',
    tagline: 'Haul anything. Reach anywhere.',
    startingPrice: 73000,
    heroImage: '/images/heroes/ridge-hero.png',
    sideImage: '/images/vehicles/ridge-side.png',
    interiorImage: '/images/vehicles/ridge-interior.png',
    keySpecs: [
      { label: 'Range', value: '410 mi' },
      { label: '0–60 mph', value: '3.0s' },
      { label: 'Towing', value: '11,000 lb' },
      { label: 'Power', value: '835 hp' },
    ],
    specs: [
      {
        group: 'Performance',
        items: [
          { label: 'EPA Range', value: '410 miles' },
          { label: '0–60 mph', value: '3.0 seconds' },
          { label: 'Top Speed', value: '125 mph' },
          { label: 'Peak Power', value: '835 hp' },
          { label: 'Drivetrain', value: 'Quad-motor AWD' },
        ],
      },
      {
        group: 'Capability',
        items: [
          { label: 'Max Towing', value: '11,000 lb' },
          { label: 'Payload', value: '1,760 lb' },
          { label: 'Ground Clearance', value: '14.9 in' },
          { label: 'Wading Depth', value: '43 in' },
        ],
      },
      {
        group: 'Charging',
        items: [
          { label: 'Battery', value: '180 kWh Max pack' },
          { label: '10–80% (DC)', value: '41 min' },
          { label: 'Peak Charge Rate', value: '300 kW' },
        ],
      },
    ],
    description: [
      'The Ridge is a quad-motor electric truck engineered for the places pavement forgets. 835 horsepower, 410 miles of range, and a chassis tuned to climb, ford, and crawl.',
      'A full-length gear tunnel, integrated air compressor, and 11,000 lb of towing make it as useful at the trailhead as it is on the job site.',
    ],
    config: [
      {
        id: 'trim',
        label: 'Trim',
        type: 'trim',
        options: [
          { id: 'adventure', name: 'Adventure', price: 0, description: 'Dual-motor AWD · 350 mi' },
          { id: 'expedition', name: 'Expedition', price: 9000, description: 'Tri-motor AWD · 390 mi' },
          { id: 'summit', name: 'Summit', price: 18000, description: 'Quad-motor AWD · 410 mi' },
        ],
      },
      {
        id: 'color',
        label: 'Exterior',
        type: 'color',
        options: [
          { id: 'glacier', name: 'Glacier White', price: 0, hex: '#E8E6E0' },
          { id: 'basalt', name: 'Basalt Black', price: 0, hex: '#1B1B1A' },
          { id: 'pine', name: 'Deep Pine', price: 1500, hex: '#16231E' },
          { id: 'ember', name: 'Ember Orange', price: 2000, hex: '#E4572E' },
          { id: 'dune', name: 'Dune Sand', price: 1500, hex: '#C8B79A' },
        ],
      },
      {
        id: 'wheels',
        label: 'Wheels',
        type: 'wheels',
        options: [
          { id: 'road', name: '21" Road', price: 0, description: 'Optimised for range' },
          { id: 'allterrain', name: '20" All-Terrain', price: 2400, description: 'Trail-rated tyres' },
          { id: 'overland', name: '18" Overland', price: 3200, description: 'Maximum sidewall' },
        ],
      },
      {
        id: 'interior',
        label: 'Interior',
        type: 'interior',
        options: [
          { id: 'ash', name: 'Ash + Wool', price: 0, hex: '#D9D4C8' },
          { id: 'forest', name: 'Forest Green', price: 1500, hex: '#2C3A30' },
          { id: 'clay', name: 'Clay Brown', price: 1500, hex: '#6B4A35' },
        ],
      },
      {
        id: 'packages',
        label: 'Packages',
        type: 'package',
        options: [
          { id: 'camp', name: 'Camp Kitchen', price: 4500, description: 'Slide-out induction galley' },
          { id: 'offgrid', name: 'Off-Grid Power', price: 3800, description: 'Vehicle-to-home + extra outlets' },
          { id: 'tow', name: 'Max Tow', price: 1700, description: 'Integrated brake controller' },
        ],
      },
    ],
  },
  {
    id: 'basin',
    name: 'The Basin',
    type: 'Electric Adventure SUV',
    tagline: 'Room for everyone. And everything.',
    startingPrice: 78000,
    heroImage: '/images/heroes/basin-hero.png',
    sideImage: '/images/vehicles/basin-side.png',
    interiorImage: '/images/vehicles/basin-interior.png',
    keySpecs: [
      { label: 'Range', value: '390 mi' },
      { label: '0–60 mph', value: '3.4s' },
      { label: 'Seats', value: '7' },
      { label: 'Power', value: '800 hp' },
    ],
    specs: [
      {
        group: 'Performance',
        items: [
          { label: 'EPA Range', value: '390 miles' },
          { label: '0–60 mph', value: '3.4 seconds' },
          { label: 'Top Speed', value: '125 mph' },
          { label: 'Peak Power', value: '800 hp' },
          { label: 'Drivetrain', value: 'Tri-motor AWD' },
        ],
      },
      {
        group: 'Space',
        items: [
          { label: 'Seating', value: 'Up to 7' },
          { label: 'Cargo (seats up)', value: '17.7 cu ft' },
          { label: 'Cargo (seats down)', value: '104 cu ft' },
          { label: 'Ground Clearance', value: '15.0 in' },
        ],
      },
      {
        group: 'Charging',
        items: [
          { label: 'Battery', value: '160 kWh Max pack' },
          { label: '10–80% (DC)', value: '38 min' },
          { label: 'Peak Charge Rate', value: '290 kW' },
        ],
      },
    ],
    description: [
      'The Basin carries seven into the backcountry without compromise. Three motors, 390 miles of range, and a cabin built for long hauls and longer weekends.',
      'Fold everything flat for a true campervan footprint, or keep the third row up for the whole crew. Either way, it climbs.',
    ],
    config: [
      {
        id: 'trim',
        label: 'Trim',
        type: 'trim',
        options: [
          { id: 'adventure', name: 'Adventure', price: 0, description: 'Dual-motor AWD · 340 mi' },
          { id: 'expedition', name: 'Expedition', price: 8500, description: 'Tri-motor AWD · 390 mi' },
        ],
      },
      {
        id: 'color',
        label: 'Exterior',
        type: 'color',
        options: [
          { id: 'glacier', name: 'Glacier White', price: 0, hex: '#E8E6E0' },
          { id: 'basalt', name: 'Basalt Black', price: 0, hex: '#1B1B1A' },
          { id: 'pine', name: 'Deep Pine', price: 1500, hex: '#16231E' },
          { id: 'ember', name: 'Ember Orange', price: 2000, hex: '#E4572E' },
          { id: 'glacierblue', name: 'Glacier Blue', price: 1500, hex: '#2E6F8E' },
        ],
      },
      {
        id: 'wheels',
        label: 'Wheels',
        type: 'wheels',
        options: [
          { id: 'road', name: '22" Road', price: 0, description: 'Optimised for range' },
          { id: 'allterrain', name: '20" All-Terrain', price: 2400, description: 'Trail-rated tyres' },
        ],
      },
      {
        id: 'interior',
        label: 'Interior',
        type: 'interior',
        options: [
          { id: 'ash', name: 'Ash + Wool', price: 0, hex: '#D9D4C8' },
          { id: 'forest', name: 'Forest Green', price: 1500, hex: '#2C3A30' },
          { id: 'slate', name: 'Slate Grey', price: 1500, hex: '#4A4E52' },
        ],
      },
      {
        id: 'packages',
        label: 'Packages',
        type: 'package',
        options: [
          { id: 'thirdrow', name: 'Third Row', price: 3500, description: 'Seating for seven' },
          { id: 'camp', name: 'Camp Mode', price: 2800, description: 'Flat-fold + cabin climate hold' },
          { id: 'tow', name: 'Towing Package', price: 1700, description: '7,700 lb capacity' },
        ],
      },
    ],
  },
  {
    id: 'drift',
    name: 'The Drift',
    type: 'Electric Adventure Crossover',
    tagline: 'The trailhead starts at your door.',
    startingPrice: 54000,
    heroImage: '/images/heroes/drift-hero.png',
    sideImage: '/images/vehicles/drift-side.png',
    interiorImage: '/images/vehicles/drift-interior.png',
    keySpecs: [
      { label: 'Range', value: '320 mi' },
      { label: '0–60 mph', value: '4.5s' },
      { label: 'Seats', value: '5' },
      { label: 'Power', value: '540 hp' },
    ],
    specs: [
      {
        group: 'Performance',
        items: [
          { label: 'EPA Range', value: '320 miles' },
          { label: '0–60 mph', value: '4.5 seconds' },
          { label: 'Top Speed', value: '115 mph' },
          { label: 'Peak Power', value: '540 hp' },
          { label: 'Drivetrain', value: 'Dual-motor AWD' },
        ],
      },
      {
        group: 'Space',
        items: [
          { label: 'Seating', value: 'Up to 5' },
          { label: 'Cargo (seats up)', value: '29.1 cu ft' },
          { label: 'Cargo (seats down)', value: '62 cu ft' },
          { label: 'Ground Clearance', value: '9.9 in' },
        ],
      },
      {
        group: 'Charging',
        items: [
          { label: 'Battery', value: '105 kWh pack' },
          { label: '10–80% (DC)', value: '32 min' },
          { label: 'Peak Charge Rate', value: '220 kW' },
        ],
      },
    ],
    description: [
      'The Drift is the everyday NOMAD — 320 miles of range, dual-motor all-wheel drive, and a footprint that fits the city and the canyon road alike.',
      'Smaller, lighter, and more efficient, it keeps the rugged design language and adds the agility of a daily driver.',
    ],
    config: [
      {
        id: 'trim',
        label: 'Trim',
        type: 'trim',
        options: [
          { id: 'standard', name: 'Standard', price: 0, description: 'Dual-motor AWD · 290 mi' },
          { id: 'adventure', name: 'Adventure', price: 6000, description: 'Dual-motor AWD · 320 mi' },
        ],
      },
      {
        id: 'color',
        label: 'Exterior',
        type: 'color',
        options: [
          { id: 'glacier', name: 'Glacier White', price: 0, hex: '#E8E6E0' },
          { id: 'basalt', name: 'Basalt Black', price: 0, hex: '#1B1B1A' },
          { id: 'ember', name: 'Ember Orange', price: 2000, hex: '#E4572E' },
          { id: 'dune', name: 'Dune Sand', price: 1500, hex: '#C8B79A' },
        ],
      },
      {
        id: 'wheels',
        label: 'Wheels',
        type: 'wheels',
        options: [
          { id: 'aero', name: '20" Aero', price: 0, description: 'Optimised for range' },
          { id: 'sport', name: '21" Sport', price: 2000, description: 'Performance compound' },
        ],
      },
      {
        id: 'interior',
        label: 'Interior',
        type: 'interior',
        options: [
          { id: 'ash', name: 'Ash + Wool', price: 0, hex: '#D9D4C8' },
          { id: 'slate', name: 'Slate Grey', price: 1500, hex: '#4A4E52' },
        ],
      },
      {
        id: 'packages',
        label: 'Packages',
        type: 'package',
        options: [
          { id: 'adventuregear', name: 'Adventure Gear', price: 2200, description: 'Roof rails + crossbars' },
          { id: 'allweather', name: 'All-Weather', price: 1400, description: 'Heat pump + heated everything' },
        ],
      },
    ],
  },
];

export function getVehicle(id: string): Vehicle | undefined {
  return vehicles.find((v) => v.id === id);
}
