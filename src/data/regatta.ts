export interface RegattaShow {
  id: string;
  number: string;
  title: string;
  category: string;
  period: "Day" | "Night" | "Dusk";
  timing: string;
  venue: string;
  tagline: string;
  description: string;
  fullDescription: string;
  image: string;
  videoPlaceholder: string;
  highlight: string;
  specs: {
    length: string;
    weight: string;
    crew: string;
    material: string;
    strokeRate: string;
    oarLength: string;
  };
  rules: string[];
  historyNote: string;
}

export interface CenturyMilestone {
  id: string;
  plate: string;
  year: string;
  decadeLabel: string;
  title: string;
  subtitle: string;
  text: string;
  sourceNote: string;
  highlights: string[];
  image?: string;
  isCentenaryTeaser?: boolean;
}

export interface ScheduleSlot {
  id: string;
  time: string;
  title: string;
  category: string;
  venue: string;
  period: "Day" | "Night";
  description: string;
}

export interface InaugurationStep {
  time: string;
  title: string;
  description: string;
  tag: string;
}

export interface RiverLandmark {
  id: string;
  code: string;
  name: string;
  category: "Historic" | "Racing" | "Spectator" | "Facility";
  x: number;
  y: number;
  description: string;
  accessInfo: string;
  amenities: string[];
}

export interface LegendVoice {
  id: string;
  plate: string;
  quote: string;
  author: string;
  title: string;
  batch: string;
  era: string;
}

export interface GalleryFrame {
  id: string;
  catalogId: string;
  src: string;
  alt: string;
  category:
    | "Highlights"
    | "Night Show"
    | "Mashaal"
    | "Kayak Ballet"
    | "Shell Games"
    | "Punts"
    | "Crowd";
  aspect: "wide" | "tall" | "square";
}

export interface SponsorTier {
  tier: string;
  logos: { src: string; alt: string }[];
}

export interface TeamMember {
  id: string;
  department: string;
  departmentGroup: string;
  name: string;
  image?: string;
  isPlaceholderImage?: boolean;
  email?: string;
  instagram?: string;
  linkedin?: string;
  isLeadership?: boolean;
}

export const REGATTA_CONFIG = {
  edition: "99th",
  editionNumeral: "99",
  editionLabel: "99th Edition",
  title: "COEP Regatta",
  fullTitle: "99th COEP Boat Club Regatta",
  brandMarkText: "99TH REGATTA — FORGED IN LEGACY",
  motto: "Forged in Legacy",
  established: 1928,
  coordinates: "18°31'49\"N 73°51'42\"E",
  coordinatesShort: "18.5303° N, 73.8617° E",
  season: "Season 2026–27",
  mainShowcase: {
    dateDisplay: "20 March 2027",
    dayLabel: "Sat 20 Mar 2027",
    timeDisplay: "09:00 AM – 09:30 PM IST",
    targetIso: "2027-03-20T10:00:00+05:30",
  },
  inauguration: {
    dateDisplay: "9 December 2026",
    timeDisplay: "5:30 PM IST Onwards",
    venue: "COEP Boat Club, Mula River",
    address: "COEP Boat Club, Wellesley Road, Shivajinagar, Pune 411005",
    mapsUrl: "https://maps.google.com/?q=COEP+Boat+Club+Shivajinagar+Pune",
    countdownTargetIso: "2026-12-09T17:30:00+05:30",
    chiefGuestNote: "Chief Guest & Official 99th Theme Reveal",
  },
  contact: {
    email: "boatclub@coeptech.ac.in",
    mediaContactName: "Yuvraj Fulsoundar",
    mediaContactPhone: "+91 77098 68683",
    mediaContactTel: "tel:+917709868683",
  },
  socials: {
    instagram: "https://www.instagram.com/coepregatta",
    linkedin: "https://www.linkedin.com/company/coepregatta/",
    twitter: "https://x.com/CoepRegatta",
  },
};

export const MANIFESTO_COPY =
  "Since 1928, when wooden punts first touched the Mula River at Wellesley Road, COEP Boat Club has forged an unbroken ninety-nine-year student aquatic tradition. Entered in the Limca Book of Records as India's longest-running college festival, the 99th Regatta stands as the luminous threshold before the Centenary.";

export const PROLOGUE_PROOF_POINTS = [
  {
    value: "99",
    unit: "Editions",
    label: "Unbroken Annual Tradition",
    detail: "Limca Book of Records Certified",
  },
  {
    value: "06",
    unit: "Showcases",
    label: "Day Craft & Night Fire",
    detail: "From 500m Sculls to Mashaal",
  },
  {
    value: "1928",
    unit: "Est.",
    label: "Years on the Mula River",
    detail: "Sangam Basin · Shivajinagar, Pune",
  },
];

export const CENTURY_MILESTONES: CenturyMilestone[] = [
  {
    id: "era-1928",
    plate: "PLATE 01",
    year: "1928",
    decadeLabel: "Founding",
    title: "Genesis on the Mula",
    subtitle: "The First Oar Breaks the Water",
    text: "Faculty and engineering students gathered at Sangam on Wellesley Road with wooden punts and cedar sculls to christen the COEP Boat Club.",
    sourceNote: "From the 1928 Boat Club Logbook Minutes",
    highlights: [
      "First fleet of 6 wooden punts commissioned.",
      "Founding Regatta held with 40 rowers.",
      "Tradition established along the Mula riverbank.",
    ],
    image: "/gallery/18.jpg",
  },
  {
    id: "era-1944",
    plate: "PLATE 02",
    year: "1944",
    decadeLabel: "Nocturnal Birth",
    title: "The Spark of the Mashaal",
    subtitle: "Night Dances upon the River",
    text: "Kerosene torches were first mounted onto wooden punts in total river darkness, giving birth to the Mashaal Dance in honour of graduating seniors.",
    sourceNote: "Archival Records of the 16th Regatta Committee",
    highlights: [
      "Birth of the iconic Mashaal Dance.",
      "First night performance on Indian river waters.",
      "Geometric pyramids erected on floating punts.",
    ],
    image: "/events/mashaal.jpg",
  },
  {
    id: "era-1976",
    plate: "PLATE 03",
    year: "1976",
    decadeLabel: "Olympic Fleet",
    title: "The Golden Fleet & Olympic Rowers",
    subtitle: "Athletic Supremacy",
    text: "Olympic-grade racing shells replaced vintage timber, and COEP rowers went on to represent India at the Asian Games and national championships.",
    sourceNote: "Prof. V.R. Kulkarni, Faculty Incharge (1974–1981)",
    highlights: [
      "Composite racing shells introduced for national competition.",
      "Alumni inducted into the National Rowing Squad.",
      "Introduction of synchronized Kayak Ballet.",
    ],
    image: "/events/shell.jpg",
  },
  {
    id: "era-2005",
    plate: "PLATE 04",
    year: "2005",
    decadeLabel: "National Record",
    title: "A Century in the Making",
    subtitle: "Entering the New Millennium",
    text: "Entering the new millennium, the COEP Regatta continued its annual student-led tradition along the banks of the Mula River in Pune.",
    sourceNote: "Regatta Secretarial Committee Records",
    highlights: [
      "Limca Book of Records official certification.",
      "Annual riverfront audience crosses 12,000 spectators.",
      "Modern timing gates along the 500m straight.",
    ],
    image: "/gallery/10.jpg",
  },
  {
    id: "era-2027",
    plate: "PLATE 05",
    year: "2027",
    decadeLabel: "99th Edition",
    title: "Forged in Legacy",
    subtitle: "The Threshold of 99",
    text: "Ninety-nine uninterrupted editions on the Mula River. Each stroke carries forward the grit and discipline of COEP rowers toward the centenary.",
    sourceNote: "99th Regatta Core Committee (2026–27)",
    highlights: [
      "99th annual edition on the Mula River.",
      "Season inaugurated 9 December 2026; Showcase 20 March 2027.",
      "Project Jaldoot river conservation & para-rowing clinics.",
    ],
    image: "/gallery/1.jpg",
  },
  {
    id: "era-100",
    plate: "PLATE 06",
    year: "100",
    decadeLabel: "Centenary Horizon",
    title: "The Centenary Regatta",
    subtitle: "Next Stop: 1928 — 2028",
    text: "One hundred chapters on the living waters of Pune. The 99th Regatta is the solemn bridge before COEP Boat Club's centenary.",
    sourceNote: "COEP Boat Club Centenary Horizon",
    highlights: [
      "Centenary year milestone approaching.",
      "Unbroken student stewardship since 1928.",
    ],
    isCentenaryTeaser: true,
  },
];

export const REGATTA_SHOWS: RegattaShow[] = [
  {
    id: "kayak-ballet",
    number: "01",
    title: "Kayak Ballet",
    category: "Artistry",
    period: "Night",
    timing: "19:15 – 20:00",
    venue: "Mula River Main Course",
    tagline: "Synchronized kayaking choreography across dark water.",
    description:
      "Student kayakers glide across the Mula River in tight, synchronized formations with smoke flares and illuminated paddles.",
    fullDescription:
      "A seamless blend of aquatic athleticism and theatrical rhythm. Multiple single and double kayaks perform intricate ballet maneuvers, tight spirals, interlocking circles, and illuminated paddle flips in harmony with live riverfront cadence.",
    image: "/events/kayak.jpg",
    videoPlaceholder: "[ASSET: kayak-ballet-reel.mp4 — from regatta.coepboatclub.com]",
    highlight: "Synchronized River Choreography",
    specs: {
      length: "5.2 m",
      weight: "12 – 18 kg",
      crew: "Single (K1) / Tandem (K2)",
      material: "Carbon Kevlar Composite",
      strokeRate: "28 – 36 strokes/min",
      oarLength: "2.15 m Double-Bladed Paddle",
    },
    rules: [
      "Synchronized stroke frequency adheres to live cues.",
      "Illuminated paddle tips provide visual reference lines at night.",
      "Strict formation spacing maintained via cross-river markers.",
    ],
    historyNote:
      "Introduced as an artistic innovation by COEP students to pair precision boat handling with nocturnal choreography.",
  },
  {
    id: "shell-games",
    number: "02",
    title: "Shell Games",
    category: "Olympic Racing",
    period: "Day",
    timing: "10:00 – 15:30",
    venue: "500m Regatta Sprint Course",
    tagline: "Precision and power in the fastest shells on the Mula.",
    description:
      "500-meter sprint races in Olympic-grade singles, doubles, fours, and eights along the Mula straight.",
    fullDescription:
      "The high-speed competitive heart of Regatta. Olympic-grade sculls (Single, Double, Coxed Fours, and Eights) sprint down the 500-meter straight course, propelled by stroke-for-stroke power and coxswain steering commands.",
    image: "/events/shell.jpg",
    videoPlaceholder: "[ASSET: shell-games-sprint.mp4 — from regatta.coepboatclub.com]",
    highlight: "500m High-Speed Sprints",
    specs: {
      length: "10.4 m (Fours) / 17.5 m (Eights)",
      weight: "52 kg (Fours) / 96 kg (Eights)",
      crew: "1, 2, 4, or 8 Rowers + Coxswain",
      material: "Honeycomb Carbon Fibre",
      strokeRate: "34 – 42 strokes/min",
      oarLength: "3.75 m Sweep / 2.88 m Scull",
    },
    rules: [
      "500m straight sprint course regulations apply.",
      "Coxswain controls rudder lines and enforces stroke tempo.",
      "False start penalty applies after one warning.",
    ],
    historyNote:
      "COEP Boat Club rowers trained on these racing shells have represented India at the Asian Games and national championships.",
  },
  {
    id: "punt-formation",
    number: "03",
    title: "Punt Formation",
    category: "Tradition",
    period: "Dusk",
    timing: "17:30 – 18:30",
    venue: "Upstream Basin & Sangam Junction",
    tagline: "Flat-bottomed wooden punts interlocked in geometric balance.",
    description:
      "Flat-bottomed wooden punts linked together on the river to form glowing geometric patterns at dusk.",
    fullDescription:
      "Traditional flat-bottomed wooden punts are steered using long bamboo poles pushed against the riverbed. Rowers link boats end-to-end and side-by-side, erecting multi-tiered human towers and illuminated floating structures.",
    image: "/events/punt.jpg",
    videoPlaceholder: "[ASSET: punt-formation-dusk.mp4 — from regatta.coepboatclub.com]",
    highlight: "Illuminated Geometric Patterns",
    specs: {
      length: "7.5 m",
      weight: "160 kg",
      crew: "4 – 6 Pole Specialists per craft",
      material: "Burma Teak & Polished Cedar Wood",
      strokeRate: "18 – 22 pole plants/min",
      oarLength: "4.5 m (14.7 ft) Bamboo Punt Pole",
    },
    rules: [
      "Requires precise riverbed bottom-sensing and weight distribution.",
      "Interlocking locks maintain structural stability during pyramids.",
    ],
    historyNote:
      "Punting at COEP preserves the traditional river craft introduced when the Boat Club was founded in 1928.",
  },
  {
    id: "telematches",
    number: "04",
    title: "Telematches",
    category: "Competitive",
    period: "Day",
    timing: "15:30 – 17:00",
    venue: "Spectator Basin Frontage",
    tagline: "Aquatic obstacle relays and inter-departmental water grit.",
    description:
      "Inter-departmental obstacle relays, kayak tilts, and water challenges staged right in front of the main stands.",
    fullDescription:
      "A high-energy series of aquatic team games and obstacle courses. Crews navigate slalom buoys, balance beams between craft, kayak jousting with padded lances, and rescue sprints in front of the riverbank enclosures.",
    image: "/events/telematches.jpg",
    videoPlaceholder: "[ASSET: telematches-relays.mp4 — from regatta.coepboatclub.com]",
    highlight: "Aquatic Relays & Team Grit",
    specs: {
      length: "Varied (Kayaks, Canoes, Dinghies)",
      weight: "15 – 45 kg",
      crew: "2 – 4 per team",
      material: "Reinforced Polyethylene & Fiberglass",
      strokeRate: "Sprint & Maneuver burst cycles",
      oarLength: "2.10 m Sprint Paddles",
    },
    rules: [
      "Knockout tournament rounds between inter-departmental crews.",
      "Scored on obstacle completion time and clean balance technique.",
    ],
    historyNote:
      "A mainstay of daytime Regatta spectacle since the 1960s, turning raw river agility into fierce inter-departmental rivalry.",
  },
  {
    id: "arrow-formation",
    number: "05",
    title: "Arrow Formation",
    category: "Display",
    period: "Night",
    timing: "18:45 – 19:15",
    venue: "Full River Course (500m to Finish)",
    tagline: "Lit chevron fleet slicing downriver at twilight.",
    description:
      "A disciplined fleet of sculls and canoes cuts downriver in a lit V-formation as evening falls.",
    fullDescription:
      "As dusk settles over the Mula River, a disciplined fleet of single sculls and canoes locks into a razor-sharp V-formation. With unified strokes, the chevron cuts downriver, carving mirrored wake lines that herald the evening spectacles.",
    image: "/events/arrow.jpg",
    videoPlaceholder: "[ASSET: arrow-formation-twilight.mp4 — from regatta.coepboatclub.com]",
    highlight: "Unified Twilight Chevron",
    specs: {
      length: "6.5 m – 10.4 m",
      weight: "Composite fleet",
      crew: "14 rowers across 7 boats",
      material: "Carbon Hybrid & Wood",
      strokeRate: "26 strokes/min synchronized",
      oarLength: "2.88 m Sculling Oars",
    },
    rules: [
      "Strict bow-to-stern spacing along the river axis.",
      "Simultaneous catch and feathering across all seven craft.",
    ],
    historyNote:
      "Symbolizes the forward momentum of COEP—direct, disciplined, and forged by generations of rowers heading toward the Centenary.",
  },
  {
    id: "mashaal-dance",
    number: "06",
    title: "Mashaal Dance",
    category: "Signature Climax",
    period: "Night",
    timing: "20:15 – 21:00",
    venue: "Central River Arena (Mula Basin)",
    tagline: "Flaming kerosene torches gliding in silent nocturnal formation.",
    description:
      "Rowers carry flaming kerosene torches across the dark river in slow, silent formation.",
    fullDescription:
      "The iconic soul of the COEP Regatta since 1944. In total river darkness, rowers hold blazing kerosene torches atop narrow floating craft, executing synchronized geometric pyramids and sweeping flame arcs across the black Mula water.",
    image: "/events/mashaal.jpg",
    videoPlaceholder: "[ASSET: mashaal-hero-loop.mp4 — from regatta.coepboatclub.com]",
    highlight: "The Grand Nocturnal Finale",
    specs: {
      length: "9.2 m (Ceremonial Punts)",
      weight: "180 kg",
      crew: "8 – 12 Fire Bearers + Steersman",
      material: "Treated Hardwood & Fire-Retardant Deck",
      strokeRate: "Controlled Drift Formations",
      oarLength: "3 ft Kerosene Mashaal Torches",
    },
    rules: [
      "Rowers undergo 4 months of fire safety and water rescue drills.",
      "Non-drip kerosene torches with dedicated river safety patrol skiffs.",
      "Accompanied by live riverbank percussion.",
    ],
    historyNote:
      "Originated in 1944 as a night tribute to graduating senior rowers and evolved into COEP Regatta's signature nocturnal spectacle.",
  },
];

export const INAUGURATION_TIMELINE: InaugurationStep[] = [
  {
    time: "05:30 PM",
    title: "Riverfront Assembly & Welcome",
    description:
      "Alumni, dignitaries, faculty, and students gather along the historic COEP Boat Club banks as twilight settles over the Mula.",
    tag: "Arrival",
  },
  {
    time: "06:00 PM",
    title: "Ceremonial Mashaal Lighting",
    description:
      "The traditional passing of the flame marks the official commencement of the 99th Regatta season.",
    tag: "Tradition",
  },
  {
    time: "06:25 PM",
    title: "99th Edition Theme & Poster Reveal",
    description:
      "Unveiling the official identity, motto, and vision for the penultimate edition before COEP Regatta's centenary.",
    tag: "Reveal",
  },
  {
    time: "07:00 PM",
    title: "Curtain-Raiser Water Showcase",
    description:
      "A glimpse of synchronized shells, illuminated punts, and flaming torches gliding across the dark river waters.",
    tag: "Showcase",
  },
];

export const RACE_DAY_SCHEDULE: ScheduleSlot[] = [
  {
    id: "sch-1",
    time: "09:00 AM",
    title: "Grand Inauguration & Traditional Puja",
    category: "Ceremony",
    venue: "Boat Club Pontoons",
    period: "Day",
    description: "Opening blessings on the Mula waters with hoisting of the 99th Regatta Flag.",
  },
  {
    id: "sch-2",
    time: "10:00 AM",
    title: "Single Scull Preliminary Heats",
    category: "Olympic Racing",
    venue: "500m Course",
    period: "Day",
    description: "Individual scullers battle for spots in the afternoon championship finals.",
  },
  {
    id: "sch-3",
    time: "11:30 AM",
    title: "Double Sculls & Coxed Fours Sprint",
    category: "Olympic Racing",
    venue: "500m Course",
    period: "Day",
    description: "High-speed team rowing sprint trials with coxswain tactical commands.",
  },
  {
    id: "sch-4",
    time: "01:30 PM",
    title: "Inter-Collegiate Invitational Regatta",
    category: "Racing",
    venue: "Sprint Track",
    period: "Day",
    description: "Invited university teams compete against COEP rowers in 500m head-to-head dashes.",
  },
  {
    id: "sch-5",
    time: "03:30 PM",
    title: "Telematches & Water Obstacle Derbies",
    category: "Competitive",
    venue: "Spectator Basin",
    period: "Day",
    description: "Obstacle courses, kayak tilts, and aquatic agility trials.",
  },
  {
    id: "sch-6",
    time: "05:00 PM",
    title: "Punt Formations & Human Pyramids",
    category: "Tradition",
    venue: "Central River",
    period: "Day",
    description: "Traditional wooden punts interlock into multi-tiered pyramids at dusk.",
  },
  {
    id: "sch-7",
    time: "06:30 PM",
    title: "Sunset River Salutation & Dignitary Welcome",
    category: "Ceremony",
    venue: "VIP Enclosure",
    period: "Night",
    description: "Arrival of alumni, water sports dignitaries, and evening festival address.",
  },
  {
    id: "sch-8",
    time: "07:00 PM",
    title: "The Arrow Formation Display",
    category: "Display",
    venue: "River Basin",
    period: "Night",
    description: "Sleek racing craft cut through twilight in unified chevron formations.",
  },
  {
    id: "sch-9",
    time: "07:45 PM",
    title: "Kayak Ballet with Illuminated Oars",
    category: "Artistry",
    venue: "River Main Stage",
    period: "Night",
    description: "Synchronized symphony of illuminated paddles dancing in darkness.",
  },
  {
    id: "sch-10",
    time: "08:30 PM",
    title: "The Mashaal Dance",
    category: "Signature Climax",
    venue: "Central Waters",
    period: "Night",
    description: "Pitch darkness gives way to sacred kerosene torches gliding upon the water.",
  },
  {
    id: "sch-11",
    time: "09:30 PM",
    title: "Centenary Countdown Salute & Prize Distribution",
    category: "Celebration",
    venue: "Riverbank Promenade",
    period: "Night",
    description: "Presentation of historic trophies and the Road-to-100 centenary salute.",
  },
];

export const LEGEND_VOICES: LegendVoice[] = [
  {
    id: "voice-kumbhar",
    plate: "REC. 01",
    quote:
      "Practice begins before sunrise on the Mula. What students take away from those mornings at the Boat Club stays with them long after they graduate.",
    author: "Dr. Satish S. Kumbhar",
    title: "Regatta Incharge",
    batch: "COEP Technological University",
    era: "Faculty Stewardship",
  },
  {
    id: "voice-shinde",
    plate: "REC. 02",
    quote:
      "Standing on a wooden punt in the dark with a lit mashaal is something you never forget. Everyone moves together in complete silence except for the oars.",
    author: "Er. Vijay Shinde",
    title: "Alumni Stroke Rower",
    batch: "Batch of 1984 · Alumni Rowers Guild",
    era: "Class of 1984",
  },
  {
    id: "voice-deshpande",
    plate: "REC. 03",
    quote:
      "The Boat Club taught us patience and trust in the crew sitting behind you. Coming back to the riverbanks every year feels like coming home.",
    author: "Priya Deshpande",
    title: "National Rowing Medalist",
    batch: "Batch of 2012",
    era: "National Squad",
  },
];

export const JALDOOT_METRICS = [
  { value: "45+ TONS", label: "River Hyacinth Cleared", detail: "Pre-Regatta Mula cleanup" },
  { value: "1,200+", label: "Student Volunteer Hours", detail: "Ecology & water safety" },
  { value: "100%", label: "Water Quality Audited", detail: "Tested before crew launches" },
  { value: "25+", label: "Para-Rowing Beneficiaries", detail: "Adaptive water sports clinic" },
];

export const RIVER_LANDMARKS: RiverLandmark[] = [
  {
    id: "boathouse",
    code: "MULA-01",
    name: "Historic COEP Boat Club Boathouse",
    category: "Historic",
    x: 22,
    y: 38,
    description:
      "Erected in 1928 on the Mula riverbank. Houses racing shells, wooden punts, kayaks, and historic trophy cabinets.",
    accessInfo: "Restricted access during racing heats. Alumni and media tours scheduled.",
    amenities: ["Oar Vault", "Crew Prep Area", "Historical Archive", "First Aid Station"],
  },
  {
    id: "launch-pontoon",
    code: "MULA-02",
    name: "Main Launch Pontoon & Docks",
    category: "Racing",
    x: 28,
    y: 46,
    description:
      "The staging docks where sculls and punts enter the river, marshalled by safety officers and equipment crews.",
    accessInfo: "Authorised rowers and safety officers only. Life jackets mandatory.",
    amenities: ["Launch Ramps", "Rescue Skiffs", "Inspection Station"],
  },
  {
    id: "start-line",
    code: "MULA-03",
    name: "500m Sprint Starting Line",
    category: "Racing",
    x: 14,
    y: 54,
    description:
      "The upstream starting pontoon for all competitive 500m sprint heats and time trials.",
    accessInfo: "Aligning referee boat and starting horns stationed here.",
    amenities: ["Starter Tower", "Aligning Skiffs"],
  },
  {
    id: "finish-line",
    code: "MULA-04",
    name: "Finish Line & Grand Judges Tower",
    category: "Racing",
    x: 72,
    y: 52,
    description:
      "The roaring climax of every sprint heat, equipped with timing gates and photofinish optics.",
    accessInfo: "Directly opposite Spectator Enclosure A.",
    amenities: ["Timing Display", "Public Address System", "Referee Deck"],
  },
  {
    id: "mashaal-arena",
    code: "MULA-05",
    name: "Mashaal Dance Sacred Arena",
    category: "Historic",
    x: 52,
    y: 56,
    description:
      "The wide river basin where pitch-black night ceremonies and fire torch pyramids are executed.",
    accessInfo: "Clear water perimeter maintained by 4 patrol motorboats during night shows.",
    amenities: ["Fire Safety Boats", "Spotlight Towers", "Acoustic Arrays"],
  },
  {
    id: "enclosure-a",
    code: "MULA-06",
    name: "Spectator Enclosure A (Riverbank North)",
    category: "Spectator",
    x: 62,
    y: 28,
    description:
      "Primary tiered seating bank accommodating students and visitors with panoramic views of the course.",
    accessInfo: "Entry via Boat Club Gate (Wellesley Road / Sangam Bridge).",
    amenities: ["Tiered Seating", "Refreshment Promenades", "Information Kiosk"],
  },
  {
    id: "enclosure-b",
    code: "MULA-07",
    name: "Spectator Enclosure B (Riverfront Promenade)",
    category: "Spectator",
    x: 42,
    y: 26,
    description:
      "Open riverfront viewing promenade offering prime sightlines for Kayak Ballet and Telematches.",
    accessInfo: "Entry via Gate 2 (COEP Main Campus Walkway).",
    amenities: ["Hydration Points", "First Aid Post"],
  },
  {
    id: "parking-sangam",
    code: "MULA-08",
    name: "Designated Parking (COEP Main Ground)",
    category: "Facility",
    x: 84,
    y: 30,
    description:
      "Two-wheeler and four-wheeler spectator parking at COEP Main Ground near Sangam Bridge.",
    accessInfo: "Follow Boat Club volunteer signage from Wellesley Road.",
    amenities: ["Two-Wheeler Bays", "Four-Wheeler Zone", "Volunteer Guidance"],
  },
];

export const GALLERY_IMAGES: GalleryFrame[] = [
  { id: "g-1", catalogId: "ARC-001", src: "/gallery/1.jpg", alt: "COEP Regatta riverfront performance", category: "Highlights", aspect: "wide" },
  { id: "g-2", catalogId: "ARC-002", src: "/gallery/3.jpg", alt: "Illuminated night formation on the Mula River", category: "Night Show", aspect: "tall" },
  { id: "g-3", catalogId: "ARC-003", src: "/gallery/6.jpg", alt: "Kayak Ballet synchronized formation", category: "Kayak Ballet", aspect: "square" },
  { id: "g-4", catalogId: "ARC-004", src: "/gallery/7.jpg", alt: "Shell Games racing crew", category: "Shell Games", aspect: "wide" },
  { id: "g-5", catalogId: "ARC-005", src: "/gallery/8.jpg", alt: "Mashaal Dance flaming torches", category: "Mashaal", aspect: "tall" },
  { id: "g-6", catalogId: "ARC-006", src: "/gallery/9.jpg", alt: "Punt formation under twilight", category: "Punts", aspect: "square" },
  { id: "g-7", catalogId: "ARC-007", src: "/gallery/10.jpg", alt: "Spectators gathered at COEP Boat Club", category: "Crowd", aspect: "wide" },
  { id: "g-8", catalogId: "ARC-008", src: "/gallery/11.jpg", alt: "Fireworks and river reflections", category: "Night Show", aspect: "tall" },
  { id: "g-9", catalogId: "ARC-009", src: "/gallery/12.jpg", alt: "Rowing shells cutting across the water", category: "Shell Games", aspect: "square" },
  { id: "g-10", catalogId: "ARC-010", src: "/gallery/14.jpg", alt: "Evening sparkler display on water", category: "Night Show", aspect: "square" },
  { id: "g-11", catalogId: "ARC-011", src: "/gallery/15.jpg", alt: "Kayakers with tricolor smoke flares", category: "Kayak Ballet", aspect: "tall" },
  { id: "g-12", catalogId: "ARC-012", src: "/gallery/16.jpg", alt: "Lit boat formation on the river", category: "Punts", aspect: "wide" },
  { id: "g-13", catalogId: "ARC-013", src: "/gallery/17.jpg", alt: "Mashaal torchbearers in formation", category: "Mashaal", aspect: "square" },
  { id: "g-14", catalogId: "ARC-014", src: "/gallery/18.jpg", alt: "COEP Boat Club heritage waterfront", category: "Highlights", aspect: "wide" },
  { id: "g-15", catalogId: "ARC-015", src: "/gallery/19.jpg", alt: "Synchronized oars in motion", category: "Shell Games", aspect: "square" },
  { id: "g-16", catalogId: "ARC-016", src: "/gallery/20.jpg", alt: "Vibrant night spectacle at Regatta", category: "Night Show", aspect: "tall" },
  { id: "g-17", catalogId: "ARC-017", src: "/gallery/21.jpg", alt: "Team preparation at the Boat Club", category: "Highlights", aspect: "square" },
  { id: "g-18", catalogId: "ARC-018", src: "/gallery/22.jpg", alt: "Illuminated river patterns", category: "Punts", aspect: "wide" },
  { id: "g-19", catalogId: "ARC-019", src: "/gallery/23.jpg", alt: "Mashaal Dance finale glow", category: "Mashaal", aspect: "tall" },
  { id: "g-20", catalogId: "ARC-020", src: "/gallery/24.jpg", alt: "Kayak stunt showcase", category: "Kayak Ballet", aspect: "square" },
  { id: "g-21", catalogId: "ARC-021", src: "/gallery/25.jpg", alt: "Riverfront celebration", category: "Highlights", aspect: "square" },
  { id: "g-22", catalogId: "ARC-022", src: "/gallery/26.jpg", alt: "Nocturnal water formation", category: "Night Show", aspect: "wide" },
  { id: "g-23", catalogId: "ARC-023", src: "/gallery/27.jpg", alt: "Regatta racing heat", category: "Shell Games", aspect: "square" },
  { id: "g-24", catalogId: "ARC-024", src: "/gallery/28.jpg", alt: "Torches reflecting on the Mula", category: "Mashaal", aspect: "tall" },
  { id: "g-25", catalogId: "ARC-025", src: "/gallery/29.jpg", alt: "Punt balance showcase", category: "Punts", aspect: "square" },
  { id: "g-26", catalogId: "ARC-026", src: "/gallery/31.jpg", alt: "Grand finale fireworks", category: "Night Show", aspect: "wide" },
  { id: "g-27", catalogId: "ARC-027", src: "/gallery/32.jpg", alt: "COEP Boat Club crew in action", category: "Highlights", aspect: "square" },
  { id: "g-28", catalogId: "ARC-028", src: "/gallery/33.jpg", alt: "Sparkler water trail", category: "Night Show", aspect: "tall" },
  { id: "g-29", catalogId: "ARC-029", src: "/gallery/34.jpg", alt: "Kayak formation at dusk", category: "Kayak Ballet", aspect: "square" },
  { id: "g-30", catalogId: "ARC-030", src: "/gallery/35.jpg", alt: "98th Regatta closing spectacle", category: "Night Show", aspect: "wide" },
];

export const SPONSOR_TIERS: SponsorTier[] = [
  {
    tier: "Title Sponsor",
    logos: [{ src: "/sponsors/img1.jpg", alt: "Title Sponsor" }],
  },
  {
    tier: "Chief & Associate Sponsors",
    logos: [
      { src: "/sponsors/img2.jpg", alt: "Chief Sponsor" },
      { src: "/sponsors/img3.jpg", alt: "Associate Sponsor" },
    ],
  },
  {
    tier: "Key Partners",
    logos: [
      { src: "/sponsors/img4.jpg", alt: "Excellence Partner" },
      { src: "/sponsors/img5.jpg", alt: "SRGPL — Stability Partner" },
      { src: "/sponsors/img6.jpg", alt: "Aadarsh Bharat Group — Sustainability Partner" },
      { src: "/sponsors/img7.jpg", alt: "Exide — Strategic Partner" },
      { src: "/sponsors/img8.jpg", alt: "Budhani Bros Waferwala — Snacks Partner" },
    ],
  },
  {
    tier: "Media & Outreach Partners",
    logos: [
      { src: "/sponsors/img9.jpg", alt: "Media Partner 1" },
      { src: "/sponsors/img10.jpg", alt: "Media Partner 2" },
      { src: "/sponsors/img11.jpg", alt: "Media Partner 3" },
      { src: "/sponsors/img12.jpg", alt: "Media Partner 4" },
      { src: "/sponsors/img13.jpg", alt: "Media Partner 5" },
      { src: "/sponsors/img14.jpg", alt: "Media Partner 6" },
      { src: "/sponsors/img15.jpg", alt: "Media Partner 7" },
      { src: "/sponsors/img16.jpg", alt: "Media Partner 8" },
      { src: "/sponsors/img17.jpg", alt: "Media Partner 9" },
      { src: "/sponsors/img18.jpg", alt: "Media Partner 10" },
      { src: "/sponsors/img19.jpg", alt: "Media Partner 11" },
      { src: "/sponsors/img20.jpg", alt: "Media Partner 12" },
      { src: "/sponsors/img21.jpg", alt: "Media Partner 13" },
      { src: "/sponsors/img22.jpg", alt: "Media Partner 14" },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "ssk",
    department: "Regatta Incharge",
    departmentGroup: "Executive Leadership",
    name: "Dr. Satish S. Kumbhar",
    image: "/team/ri.png",
    email: "mailto:ssk.comp@coeptech.ac.in",
    isLeadership: true,
  },
  {
    id: "sanket-khedkar",
    department: "Regatta Secretary",
    departmentGroup: "Executive Leadership",
    name: "Sanket Khedkar",
    image: "/team/rs.jpg",
    email: "mailto:khedkarss24.mech@coeptech.ac.in",
    instagram: "https://www.instagram.com/_khedkarsanket_?rpxt=MWNlZ2RlazQ0NG9tZA==",
    linkedin:
      "https://www.linkedin.com/in/sanket-khedkar-55b156325?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    isLeadership: true,
  },
  {
    id: "utkarsh-more",
    department: "Regatta Chief Coordinator",
    departmentGroup: "Executive Leadership",
    name: "Utkarsh More",
    isLeadership: true,
  },
  {
    id: "vaishnavi-kekan",
    department: "Events & Races",
    departmentGroup: "Events & Races",
    name: "Vaishnavi G. Kekan",
    image: "/team/e1.jpg",
    email: "mailto:Vaishnavikekan1111@gmail.com",
  },
  {
    id: "rohit-naikwade",
    department: "Events & Races",
    departmentGroup: "Events & Races",
    name: "Rohit Naikwade",
    image: "/team/e2.jpg",
    email: "mailto:rohitnaikwade59@gmail.com",
  },
  {
    id: "shravni-shinde",
    department: "Sponsorship",
    departmentGroup: "Sponsorship",
    name: "Shravni Shinde",
    image: "/team/s1.jpg",
    email: "mailto:shravanias24.plan@coeptech.ac.in",
    instagram:
      "https://www.instagram.com/isthatshravni?cplk=ZHQ1MDUxbWN0bzky&utm_source=qr",
    linkedin:
      "https://www.linkedin.com/in/shravni-shinde-4abb8023a?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    id: "kanak-chavan",
    department: "Sponsorship",
    departmentGroup: "Sponsorship",
    name: "Kanak Chavan",
    image: "/team/s2.jpg",
    email: "mailto:chavankp24.meta@coeptech.ac.in",
    linkedin:
      "https://www.linkedin.com/in/kanak-chavan-756364357?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    id: "shreya-garje",
    department: "Sponsorship",
    departmentGroup: "Sponsorship",
    name: "Shreya Garje",
    image: "/team/s3.jpg",
    email: "mailto:shreyagarje1512@gmail.com",
  },
  {
    id: "sahil-mulay",
    department: "Account & Documentation",
    departmentGroup: "Finance & Docs",
    name: "Sahil Mulay",
    image: "/team/ac1.jpg",
    email: "mailto:sahilmulay9088@gmail.com",
  },
  {
    id: "sanket-rokade",
    department: "Account & Documentation",
    departmentGroup: "Finance & Docs",
    name: "Sanket Rokade",
    image: "/team/ac2.jpg",
    email: "mailto:sanketrokadepatil@gmail.com",
  },
  {
    id: "kunal-jadhav",
    department: "Web & Tech",
    departmentGroup: "Web & Tech",
    name: "Kunal Jadhav",
    isPlaceholderImage: true,
  },
  {
    id: "dhananjay-jirekar",
    department: "Design",
    departmentGroup: "Design & VFX",
    name: "Dhananjay Jirekar",
    image: "/team/d1.png",
    email: "mailto:dattatrayajd24.meta@coeptech.ac.in",
    instagram: "https://www.instagram.com/yktv.dhananjay?rpxt=NnhvOGZvM2kwdXlz",
    linkedin: "http://www.linkedin.com/in/dhananjay-jirekar",
  },
  {
    id: "sahil-gade",
    department: "VFX",
    departmentGroup: "Design & VFX",
    name: "Sahil Gade",
    image: "/team/vfx1.jpg",
    email: "mailto:vijaygs24.instru@coeptech.ac.in",
    instagram: "https://www.instagram.com/kaapuskonda?xtok=NXQ2cTN6ZzhpNzEx",
    linkedin:
      "https://www.linkedin.com/in/sahil-gade-640a6a362?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "soham-tonape",
    department: "VFX",
    departmentGroup: "Design & VFX",
    name: "Soham Tonape",
    image: "/team/vfx2.jpg",
    email: "mailto:nileshts24.extc@coeptech.ac.in",
    instagram: "https://www.instagram.com/tonapesoham?srtk=OHd3MnlqMGZ3OXg2",
  },
  {
    id: "deep-more",
    department: "Infrastructure",
    departmentGroup: "Infrastructure & Decor",
    name: "Deep More",
    image: "/team/i1.png",
    email: "mailto:moredn24.civil@coeptech.ac.in",
    linkedin: "https://www.linkedin.com/in/deep-more",
  },
  {
    id: "suyog-sawant",
    department: "Infrastructure",
    departmentGroup: "Infrastructure & Decor",
    name: "Suyog Sawant",
    image: "/team/i2.jpg",
    email: "mailto:sawantss24.plan@coeptech.ac.in",
  },
  {
    id: "asmita-jadhav",
    department: "Decor",
    departmentGroup: "Infrastructure & Decor",
    name: "Asmita Jadhav",
    image: "/team/dc1.jpg",
    email: "mailto:sudhirja24.extc@coeptech.ac.in",
    instagram: "https://www.instagram.com/_a5mitaa_?psln=MTU3ZGh1OHFobW4yNw==",
    linkedin:
      "https://www.linkedin.com/in/asmita-jadhav-29099b3b7?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "sahil-sabale",
    department: "ESM",
    departmentGroup: "ESM & Safety",
    name: "Sahil Sabale",
    image: "/team/esm1.jpg",
    email: "mailto:rajendrass24.mech@coeptech.ac.in",
    instagram: "https://www.instagram.com/saheeel__016?psln=czdtZ2M4OTJyN2d0",
    linkedin:
      "https://www.linkedin.com/in/sahil-sabale-645486327?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "omkar-kekan",
    department: "ESM",
    departmentGroup: "ESM & Safety",
    name: "Omkar Kekan",
  },
  {
    id: "om-kolape",
    department: "Safety",
    departmentGroup: "ESM & Safety",
    name: "Om Kolape",
    image: "/team/sf1.jpg",
    email: "mailto:omkolape2005@gmail.com",
  },
  {
    id: "aditya-thube",
    department: "Media",
    departmentGroup: "Media & PR",
    name: "Aditya Thube",
    image: "/team/m1.jpg",
    email: "mailto:rajuta24.instru@coeptech.ac.in",
    instagram:
      "https://www.instagram.com/a.di1y.a?rpxt=MXJtaGFrZDBubWtiMg%3D%3D&utm_source=qr",
  },
  {
    id: "nandini-tayade",
    department: "Media",
    departmentGroup: "Media & PR",
    name: "Nandini Tayade",
    image: "/team/m2.jpg",
    email: "mailto:santoshtn24.extc@coeptech.ac.in",
    instagram: "https://www.instagram.com/nandinitayade07?obrf=NGNyYjNmemV5Mjk=",
    linkedin:
      "https://www.linkedin.com/in/nandini-tayade-781b7633a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "atharv-gadekar",
    department: "Purchase",
    departmentGroup: "Operations & AOG",
    name: "Atharv Gadekar",
    image: "/team/p1.jpg",
    email: "mailto:nileshga24.elec@coeptech.ac.in",
    instagram: "https://www.instagram.com/atharv_.jp?exln=eml1ZjUwN2d0dXE0",
    linkedin:
      "https://www.linkedin.com/in/atharv-gadekar-820bb8331?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "om-haral",
    department: "Refreshment",
    departmentGroup: "Operations & AOG",
    name: "Om Haral",
    image: "/team/r1.png",
    email: "mailto:omharal8@gmail.com",
    linkedin:
      "https://www.linkedin.com/in/om-haral-93342a377?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "siddhesh-honde",
    department: "Refreshment",
    departmentGroup: "Operations & AOG",
    name: "Siddhesh Honde",
    image: "/team/r2.jpg",
    email: "mailto:annasahebhs24.elec@coeptech.ac.in",
  },
  {
    id: "suraj-thete",
    department: "Refreshment",
    departmentGroup: "Operations & AOG",
    name: "Suraj Thete",
    email: "mailto:surajthete2006@gmail.com",
  },
  {
    id: "samiksha-teke",
    department: "Alumni Outreach Group",
    departmentGroup: "Operations & AOG",
    name: "Samiksha Teke",
    image: "/team/a1.jpg",
    email: "mailto:aaryasontakke.0103@gmail.com",
    instagram: "https://instagram.com/r.ya.underscore",
  },
];
