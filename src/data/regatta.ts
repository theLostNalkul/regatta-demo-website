export interface RegattaEvent {
  id: string;
  number: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  image: string;
  highlight: string;
}

export interface TimelineItem {
  time: string;
  title: string;
  description: string;
  tag: string;
}

export interface SponsorTier {
  tier: string;
  logos: { src: string; alt: string }[];
}

export interface TeamMember {
  id: string;
  department: string;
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
  editionLabel: "99th Edition",
  title: "COEP Regatta",
  fullTitle: "99th COEP Regatta",
  themeTitle: "Towards the Centenary",
  tagline:
    "Where 99 years of heritage ignite the Mula River. Witness the grand inauguration of India's longest-running college festival.",
  established: 1928,
  inauguration: {
    dateDisplay: "Date To Be Announced",
    season: "Season 2026–27",
    timeDisplay: "5:30 PM IST Onwards",
    venue: "COEP Boat Club, Mula River",
    address: "COEP Boat Club, Shivajinagar, Pune 411005",
    mapsUrl: "https://maps.google.com/?q=COEP+Boat+Club+Shivajinagar+Pune",
    // Placeholder target date for countdown; update when official date is finalized
    countdownTargetIso: "2027-03-14T17:30:00+05:30",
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

export const LEGACY_STATS = [
  { value: "1928", label: "Established", detail: "Banks of the Mula River" },
  { value: "99th", label: "Edition", detail: "Road to the Centenary" },
  { value: "12,000+", label: "Spectators", detail: "Annual Riverfront Crowd" },
  { value: "Limca", label: "Book of Records", detail: "India's Oldest College Fest" },
];

export const INAUGURATION_TIMELINE: TimelineItem[] = [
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

export const REGATTA_EVENTS: RegattaEvent[] = [
  {
    id: "kayak-ballet",
    number: "01",
    title: "Kayak Ballet",
    category: "Artistry",
    tagline: "Graceful synchronized kayaking performances on water.",
    description:
      "Precision choreography meets fluid motion as student kayakers weave intricate formations across the Mula River amidst vibrant smoke flares and twilight reflections.",
    image: "/events/kayak.jpg",
    highlight: "Synchronized River Choreography",
  },
  {
    id: "shell-games",
    number: "02",
    title: "Shell Games",
    category: "Racing",
    tagline: "Precision and power in the fastest boats on the Mula.",
    description:
      "Pure endurance and rhythm. Multi-oared racing shells slice through the river in high-speed sprints that showcase decades of COEP Boat Club rowing discipline.",
    image: "/events/shell.jpg",
    highlight: "High-Speed Multi-Oar Sprints",
  },
  {
    id: "punt-formation",
    number: "03",
    title: "Punt Formation",
    category: "Tradition",
    tagline: "Creative formations showcasing balance and coordination.",
    description:
      "Iconic flat-bottomed punts align in geometric patterns and illuminated structures on the water—a timeless hallmark of the Regatta's visual storytelling.",
    image: "/events/punt.jpg",
    highlight: "Illuminated Geometric Patterns",
  },
  {
    id: "telematches",
    number: "04",
    title: "Telematches",
    category: "Competitive",
    tagline: "Exciting team challenges testing speed and agility.",
    description:
      "High-energy aquatic obstacle races and team relays that bring fierce camaraderie, roaring riverfront cheers, and unforgettable moments.",
    image: "/events/telematches.jpg",
    highlight: "Aquatic Relays & Team Grit",
  },
  {
    id: "mashaal-dance",
    number: "05",
    title: "Mashaal Dance",
    category: "Signature",
    tagline: "A luminous spectacle where flaming torches glide across the water.",
    description:
      "The crowning jewel of the night. Dozens of flaming torches trace mesmerizing arcs of fire against the pitch-dark sky and silent river waters.",
    image: "/events/mashaal.jpg",
    highlight: "The Grand Nocturnal Finale",
  },
];

export const GALLERY_IMAGES: { src: string; alt: string; category: string }[] = [
  { src: "/gallery/1.jpg", alt: "COEP Regatta riverfront performance", category: "Highlights" },
  { src: "/gallery/3.jpg", alt: "Illuminated night formation on the Mula River", category: "Night Show" },
  { src: "/gallery/6.jpg", alt: "Kayak Ballet synchronized formation", category: "Kayak Ballet" },
  { src: "/gallery/7.jpg", alt: "Shell Games racing crew", category: "Shell Games" },
  { src: "/gallery/8.jpg", alt: "Mashaal Dance flaming torches", category: "Mashaal" },
  { src: "/gallery/9.jpg", alt: "Punt formation under twilight", category: "Punts" },
  { src: "/gallery/10.jpg", alt: "Spectators gathered at COEP Boat Club", category: "Crowd" },
  { src: "/gallery/11.jpg", alt: "Fireworks and river reflections", category: "Night Show" },
  { src: "/gallery/12.jpg", alt: "Rowing shells cutting across the water", category: "Shell Games" },
  { src: "/gallery/14.jpg", alt: "Evening sparkler display on water", category: "Night Show" },
  { src: "/gallery/15.jpg", alt: "Kayakers with tricolor smoke flares", category: "Kayak Ballet" },
  { src: "/gallery/16.jpg", alt: "Lit boat formation on the river", category: "Punts" },
  { src: "/gallery/17.jpg", alt: "Mashaal torchbearers in formation", category: "Mashaal" },
  { src: "/gallery/18.jpg", alt: "COEP Boat Club heritage waterfront", category: "Highlights" },
  { src: "/gallery/19.jpg", alt: "Synchronized oars in motion", category: "Shell Games" },
  { src: "/gallery/20.jpg", alt: "Vibrant night spectacle at Regatta", category: "Night Show" },
  { src: "/gallery/21.jpg", alt: "Team preparation at the Boat Club", category: "Highlights" },
  { src: "/gallery/22.jpg", alt: "Illuminated river patterns", category: "Punts" },
  { src: "/gallery/23.jpg", alt: "Mashaal Dance finale glow", category: "Mashaal" },
  { src: "/gallery/24.jpg", alt: "Kayak stunt showcase", category: "Kayak Ballet" },
  { src: "/gallery/25.jpg", alt: "Riverfront celebration", category: "Highlights" },
  { src: "/gallery/26.jpg", alt: "Nocturnal water formation", category: "Night Show" },
  { src: "/gallery/27.jpg", alt: "Regatta racing heat", category: "Shell Games" },
  { src: "/gallery/28.jpg", alt: "Torches reflecting on the Mula", category: "Mashaal" },
  { src: "/gallery/29.jpg", alt: "Punt balance showcase", category: "Punts" },
  { src: "/gallery/31.jpg", alt: "Grand finale fireworks", category: "Night Show" },
  { src: "/gallery/32.jpg", alt: "COEP Boat Club crew in action", category: "Highlights" },
  { src: "/gallery/33.jpg", alt: "Sparkler water trail", category: "Night Show" },
  { src: "/gallery/34.jpg", alt: "Kayak formation at dusk", category: "Kayak Ballet" },
  { src: "/gallery/35.jpg", alt: "98th Regatta closing spectacle", category: "Night Show" },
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
    name: "S. S. Kumbhar",
    image: "/team/ri.png",
    email: "mailto:ssk.comp@coeptech.ac.in",
    isLeadership: true,
  },
  {
    id: "sanket-khedkar",
    department: "Regatta Secretary",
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
    name: "Utkarsh More",
    isLeadership: true,
  },
  {
    id: "sahil-mulay",
    department: "Account and Documentation",
    name: "Sahil Mulay",
    image: "/team/ac1.jpg",
    email: "mailto:sahilmulay9088@gmail.com",
  },
  {
    id: "sanket-rokade",
    department: "Account and Documentation",
    name: "Sanket Rokade",
    image: "/team/ac2.jpg",
    email: "mailto:sanketrokadepatil@gmail.com",
  },
  {
    id: "kunal-jadhav",
    department: "Web and Tech",
    name: "Kunal Jadhav",
    isPlaceholderImage: true,
    // Add email, instagram, and linkedin links when ready
  },
  {
    id: "dhananjay-jirekar",
    department: "Design",
    name: "Dhananjay Jirekar",
    image: "/team/d1.png",
    email: "mailto:dattatrayajd24.meta@coeptech.ac.in",
    instagram: "https://www.instagram.com/yktv.dhananjay?rpxt=NnhvOGZvM2kwdXlz",
    linkedin: "http://www.linkedin.com/in/dhananjay-jirekar",
  },
  {
    id: "sahil-sabale",
    department: "ESM",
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
    name: "Omkar Kekan",
  },
  {
    id: "deep-more",
    department: "Infrastructure",
    name: "Deep More",
    image: "/team/i1.png",
    email: "mailto:moredn24.civil@coeptech.ac.in",
    linkedin: "https://www.linkedin.com/in/deep-more",
  },
  {
    id: "suyog-sawant",
    department: "Infrastructure",
    name: "Suyog Sawant",
    image: "/team/i2.jpg",
    email: "mailto:sawantss24.plan@coeptech.ac.in",
  },
  {
    id: "sahil-gade",
    department: "VFX",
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
    name: "Soham Tonape",
    image: "/team/vfx2.jpg",
    email: "mailto:nileshts24.extc@coeptech.ac.in",
    instagram: "https://www.instagram.com/tonapesoham?srtk=OHd3MnlqMGZ3OXg2",
  },
  {
    id: "aditya-thube",
    department: "Media",
    name: "Aditya Thube",
    image: "/team/m1.jpg",
    email: "mailto:rajuta24.instru@coeptech.ac.in",
    instagram:
      "https://www.instagram.com/a.di1y.a?rpxt=MXJtaGFrZDBubWtiMg%3D%3D&utm_source=qr",
  },
  {
    id: "nandini-tayade",
    department: "Media",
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
    name: "Om Haral",
    image: "/team/r1.png",
    email: "mailto:omharal8@gmail.com",
    linkedin:
      "https://www.linkedin.com/in/om-haral-93342a377?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    id: "siddhesh-honde",
    department: "Refreshment",
    name: "Siddhesh Honde",
    image: "/team/r2.jpg",
    email: "mailto:annasahebhs24.elec@coeptech.ac.in",
  },
  {
    id: "suraj-thete",
    department: "Refreshment",
    name: "Suraj Thete",
    email: "mailto:surajthete2006@gmail.com",
  },
  {
    id: "shravni-shinde",
    department: "Sponsorship",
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
    name: "Kanak Chavan",
    image: "/team/s2.jpg",
    email: "mailto:chavankp24.meta@coeptech.ac.in",
    linkedin:
      "https://www.linkedin.com/in/kanak-chavan-756364357?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    id: "shreya-garje",
    department: "Sponsorship",
    name: "Shreya Garje",
    image: "/team/s3.jpg",
    email: "mailto:shreyagarje1512@gmail.com",
  },
  {
    id: "vaishnavi-kekan",
    department: "Events and Races",
    name: "Vaishnavi G. Kekan",
    image: "/team/e1.jpg",
    email: "mailto:Vaishnavikekan1111@gmail.com",
  },
  {
    id: "rohit-naikwade",
    department: "Events and Races",
    name: "Rohit Naikwade",
    image: "/team/e2.jpg",
    email: "mailto:rohitnaikwade59@gmail.com",
  },
  {
    id: "samiksha-teke",
    department: "Alumni Outreach Group",
    name: "Samiksha Teke",
    image: "/team/a1.jpg",
    email: "mailto:aaryasontakke.0103@gmail.com",
    instagram: "https://instagram.com/r.ya.underscore",
  },
  {
    id: "om-kolape",
    department: "Safety",
    name: "Om Kolape",
    image: "/team/sf1.jpg",
    email: "mailto:omkolape2005@gmail.com",
  },
  {
    id: "asmita-jadhav",
    department: "Decor",
    name: "Asmita Jadhav",
    image: "/team/dc1.jpg",
    email: "mailto:sudhirja24.extc@coeptech.ac.in",
    instagram: "https://www.instagram.com/_a5mitaa_?psln=MTU3ZGh1OHFobW4yNw==",
    linkedin:
      "https://www.linkedin.com/in/asmita-jadhav-29099b3b7?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
];
