export interface ReviewItem {
  id: string;
  author: string;
  timeAgo: string;
  rating: number;
  text: string;
  initials: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  serviceSlug: string;
  category: string;
  location: string;
  image: string;
  caption: string;
}

export interface HeroSlide {
  id: string;
  kicker: string;
  headline: string;
  subtext: string;
  image: string;
  ctaLabel: string;
  targetServiceSlug?: string;
}

export const COMPANY_INFO = {
  name: 'Lucas Gardening LTD',
  shortName: 'Lucas Gardening',
  phoneDisplay: '+447453288452',
  phonePretty: '07453 288 452',
  phoneHref: 'tel:+447453288452',
  whatsappHref: 'https://api.whatsapp.com/send/?phone=447453288452&text&type=phone_number&app_absent=0',
  facebookHref: 'https://www.facebook.com/Lucas.gardening1/',
  email: 'contact@lucasgardening.co.uk',
  address: 'Unit 27, Nottingham NG2 4EQ, United Kingdom',
  companyNumber: '13839149',
  logo: './assets/aistudio/Lucas-New-Logo-768x768_c06cde72.png',
  aboutSummary:
    'Lucas Gardening Ltd in Nottingham provides reliable garden care including grass cutting, hedge trimming, fencing, turf laying, tree surgery, landscaping, overgrown clearance and general maintenance. Friendly, professional and ready to keep your outdoor space looking its best.',
  googleReviewCount: 180,
  googleRatingLabel: 'EXCELLENT',
};

export const SERVICE_AREAS: string[] = [
  'Nottingham City Centre',
  'Arnold',
  'Beeston',
  'West Bridgford',
  'Mapperley',
  'Carlton',
  'Gedling',
  'Hucknall',
  'Bulwell',
  'Basford',
  'Radford',
  'Hyson Green',
  'Lenton',
  'Wollaton',
  'Sherwood',
  'Bestwood',
  'Clifton',
  'Sneinton',
  'St Ann’s',
  'The Meadows',
  'Ruddington',
];

export const GOOGLE_REVIEWS: ReviewItem[] = [
  {
    id: 'pat-wakeling',
    author: 'Pat Wakeling',
    timeAgo: '8 months ago',
    rating: 5,
    initials: 'PW',
    text: 'Very satisfied.. punctual, hard working and knowledgeable. Will definitely use again',
  },
  {
    id: 'alice-plunkett',
    author: 'Alice Plunkett',
    timeAgo: '9 months ago',
    rating: 5,
    initials: 'AP',
    text: 'Lucas and his team did an amazing job cutting down some ivy for us. They were efficient and took great care, and the job was very reasonably priced. Would highly recommend!',
  },
  {
    id: 'itsbbaby',
    author: 'itsBBaby',
    timeAgo: '11 months ago',
    rating: 5,
    initials: 'IB',
    text: 'Great job and did it quickly. Thank you',
  },
  {
    id: 'david-oldham',
    author: 'David Oldham',
    timeAgo: '1 year ago',
    rating: 5,
    initials: 'DO',
    text: 'Lucas and his colleague turned up bang on time he said they would. They got straight down to multiple tasks I needed at the back and the front of the house which had lapsed due to my partners ill health. Apart from a couple of queries to confirm my needs on certain parts of the work they had their heads down for the whole time they were here. Left everywhere very neat and tidy. Highly recommended.',
  },
  {
    id: 'suzy-shaw',
    author: 'Suzy Shaw',
    timeAgo: '1 year ago',
    rating: 5,
    initials: 'SS',
    text: 'Professional, friendly, very knowledgeable, incredibly efficient and did a fabulous job. I have retained their service as my garden project continues. Suzy',
  },
  {
    id: 'kyle',
    author: 'Kyle',
    timeAgo: '1 year ago',
    rating: 5,
    initials: 'KY',
    text: 'They did a fantastic job, made sure everything was to my specification and very tidy and great price. Will recommend and use again',
  },
  {
    id: 'tom-hind',
    author: 'Tom Hind',
    timeAgo: '1 year ago',
    rating: 5,
    initials: 'TH',
    text: 'Lucas came out and gave me a free quote on my garden work. He was honest about what needed to be done and provided me with my options. Offered a fair price, arrived on time and transformed our garden by removing trees and overgrown bushes. Hottest day of the year and issues outside of their control could have thrown the team off, but communicated what they needed to do and got it done. Really friendly team and would highly recommend and use again.',
  },
  {
    id: 'j-robinson',
    author: 'J Robinson',
    timeAgo: '1 year ago',
    rating: 5,
    initials: 'JR',
    text: 'Removed trees and mature shrubs from garden and stump grinded tree trunks to ground level. Lucas and his team worked very hard again and left everywhere clean and tidy. This is the second time I have used them and would not hesitate to recommend.',
  },
  {
    id: 'james-glover',
    author: 'James Glover',
    timeAgo: '1 year ago',
    rating: 5,
    initials: 'JG',
    text: 'I chose Lucas because of the other reviews I read, they were all spot on. They did a brilliant job, quoted quickly, speedy availability and fantastic job done. Will definitely use again.',
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-lawn',
    kicker: 'Nottinghamshire · Residential & Commercial',
    headline: 'Expert Gardening & Landscaping Across Nottingham',
    subtext:
      'Comprehensive garden care tailored to Nottingham’s climate, soil, and local environment—from weekly grass cutting to complete outdoor transformations.',
    image: './assets/aistudio/Lucas-Gardening-Service-Nottingham.jpg_72ad8a49.webp',
    ctaLabel: 'Request Free Quote',
  },
  {
    id: 'slide-hedge',
    kicker: 'Precision Trimming · Full Waste Removal',
    headline: 'Crisp Hedge Shaping & Seasonal Maintenance',
    subtext:
      'Neat boundary lines, ornamental shaping, and dependable seasonal maintenance carried out by fully insured local specialists.',
    image: './assets/aistudio/pexels-shvetsa-5231138-scaled_2b354e12.webp',
    ctaLabel: 'Explore Hedge Trimming',
    targetServiceSlug: 'hedge-trimming',
  },
  {
    id: 'slide-fencing',
    kicker: 'Timber Fencing · Gates · Boundary Security',
    headline: 'Durable Fencing Built for Nottingham Homes',
    subtext:
      'Custom timber panels, concrete gravel boards, picket fencing, and sturdy garden gates installed cleanly with lasting workmanship.',
    image: './assets/aistudio/pexels-ana-dolidze-70590853-27331106-1637x2048_77a0ced3.webp',
    ctaLabel: 'Explore Fencing',
    targetServiceSlug: 'fencing-contractors',
  },
  {
    id: 'slide-clearance',
    kicker: 'Eco-Friendly Disposal · Rapid Turnaround',
    headline: 'Overgrown Garden Clearance & Fresh Turf',
    subtext:
      'Transform neglected or unruly plots back into usable outdoor living spaces with full green-waste removal and ground preparation.',
    image: './assets/aistudio/Grass-cutting-Service-in-Nottingham_8376e25d.jpg',
    ctaLabel: 'Explore Clearance',
    targetServiceSlug: 'overgrown-garden-clearance',
  },
];

export const RECENT_WORKS: GalleryItem[] = [
  {
    id: 'work-lawn-stripes',
    title: 'Striped Lawn Mowing & Boundary Cut',
    serviceSlug: 'grass-cutting',
    category: 'Grass Cutting',
    location: 'West Bridgford, Nottingham',
    image: './assets/aistudio/Grass-cutting-Service-in-Nottingham_8376e25d.jpg',
    caption: 'Overgrown rear lawn cut, striped, and neatly edged along side hedges.',
  },
  {
    id: 'work-hedge-drive',
    title: 'Driveway Boundary Hedge Trimming',
    serviceSlug: 'hedge-trimming',
    category: 'Hedge Trimming',
    location: 'Mapperley, Nottingham',
    image: './assets/aistudio/Hedge-trimming-in-Nottingham-768x768_6a06b12a.jpg',
    caption: 'Tall driveway hedge brought back to crisp geometric lines with full debris clearance.',
  },
  {
    id: 'work-fencing-gate',
    title: 'Timber Fence & Gate Replacement',
    serviceSlug: 'fencing-contractors',
    category: 'Fencing Contractors',
    location: 'Carlton, Nottingham',
    image: './assets/aistudio/Lucas-Fencing-contractors-Nottingham_5bb20fa4.jpg',
    caption: 'Old leaning panels replaced with closeboard timber fencing, concrete posts, and matching gate.',
  },
  {
    id: 'work-turf-front',
    title: 'Fresh Turf Laying & Border Prep',
    serviceSlug: 'turf-laying',
    category: 'Turf Laying',
    location: 'Beeston, Nottingham',
    image: './assets/aistudio/turf-768x757_9b2334aa.jpeg',
    caption: 'Ground cleared, levelled, and laid with fresh premium turf rolls with tight seams.',
  },
  {
    id: 'work-gravel-patio',
    title: 'Gravel & Circular Stone Patio Feature',
    serviceSlug: 'gravel-and-small-paving',
    category: 'Gravel & Small Paving',
    location: 'Sherwood, Nottingham',
    image: './assets/aistudio/yu-768x758_6712e30e.jpeg',
    caption: 'Weedy front plot converted into weed-membrane gravel surfacing with a circular paving centrepiece.',
  },
  {
    id: 'work-planters-sleeper',
    title: 'Bespoke Timber Sleeper Planter Build',
    serviceSlug: 'planters',
    category: 'Planters',
    location: 'Wollaton, Nottingham',
    image: './assets/aistudio/uy-768x751_d664bebf.jpeg',
    caption: 'L-shaped treated timber sleeper planter installed neatly along a trimmed privet boundary.',
  },
  {
    id: 'work-tree-surgery',
    title: 'Crown Reduction & Rope-Access Pruning',
    serviceSlug: 'tree-surgery',
    category: 'Tree Surgery',
    location: 'Arnold, Nottingham',
    image: './assets/aistudio/Tree-surgery-in-Nottingham-768x768_f06281f1.jpg',
    caption: 'Safe climbing crown work and branch thinning above garden boundary fencing.',
  },
  {
    id: 'work-landscaping-borders',
    title: 'Full Lawn Edging & Border Landscaping',
    serviceSlug: 'landscaping-services',
    category: 'Landscaping Services',
    location: 'Ruddington, Nottingham',
    image: './assets/aistudio/Nottingham-Landscaping-service-768x768_4d2cb7dd.jpg',
    caption: 'Curved flowerbed borders edged, mulched, and paired with freshly trimmed lawn.',
  },
  {
    id: 'work-clearance-plot',
    title: 'Full Plot Overgrown Garden Clearance',
    serviceSlug: 'overgrown-garden-clearance',
    category: 'Overgrown Clearance',
    location: 'Gedling, Nottingham',
    image: './assets/aistudio/Overgrown-garden-clearance-Nottingham-768x768_c03121c0.jpg',
    caption: 'Dense brambles, weeds, and tall grass cleared back to bare cultivated topsoil.',
  },
  {
    id: 'work-maintenance-deck',
    title: 'Decking, Lawn & Laurel Maintenance',
    serviceSlug: 'garden-maintenance',
    category: 'Garden Maintenance',
    location: 'West Bridgford, Nottingham',
    image: './assets/aistudio/Garden-maintenance-in-Nottingham-768x768_60bd27b0.jpg',
    caption: 'Laurel hedge reduced and shaped alongside lawn mowing and patio upkeep.',
  },
  {
    id: 'work-hedge-front',
    title: 'Residential Front Hedge Shaping',
    serviceSlug: 'hedge-trimming',
    category: 'Hedge Trimming',
    location: 'Beeston, Nottingham',
    image: './assets/aistudio/Hedge-trimming-Service-in-Nottingham_d9643524.jpg',
    caption: 'Front garden and driveway hedges trimmed level for sharp kerb appeal.',
  },
  {
    id: 'work-fencing-height',
    title: 'High-Privacy Vertical Timber Fencing',
    serviceSlug: 'fencing-contractors',
    category: 'Fencing Contractors',
    location: 'Hucknall, Nottingham',
    image: './assets/aistudio/Fencing-Nottingham_26b78811.jpg',
    caption: 'Extended timber feather-edge fencing secured to sturdy posts for full garden privacy.',
  },
  {
    id: 'work-fencing-ivy',
    title: 'Ivy Removal & Panel Fence Renewal',
    serviceSlug: 'fencing-contractors',
    category: 'Fencing Contractors',
    location: 'Lenton, Nottingham',
    image: './assets/aistudio/Fencing-contractors-Nottingham-1_1fd8e145.jpg',
    caption: 'Overgrown ivy cleared and broken timber panels replaced with concrete gravel boards.',
  },
  {
    id: 'work-lawn-courtyard',
    title: 'Paved Path & Lawn Restoration',
    serviceSlug: 'grass-cutting',
    category: 'Grass Cutting',
    location: 'Nottingham City Centre',
    image: './assets/aistudio/Nottingham-Grass-cutting_8aea2d0e.jpg',
    caption: 'Long overgrown grass cut down and brick paths swept clean around box shrubs.',
  },
  {
    id: 'work-lawn-large',
    title: 'Large Overgrown Lawn Recovery',
    serviceSlug: 'grass-cutting',
    category: 'Grass Cutting',
    location: 'Bulwell, Nottingham',
    image: './assets/aistudio/67-768x750_a31fb7f5.jpeg',
    caption: 'Commercial-grade mowers restoring an overgrown meadow-height garden lawn.',
  },
  {
    id: 'work-clearance-lawn-gravel',
    title: 'Front Gravel Tidy & Rear Lawn Makeover',
    serviceSlug: 'overgrown-garden-clearance',
    category: 'Overgrown Clearance',
    location: 'Basford, Nottingham',
    image: './assets/aistudio/Overgrown-garden-clearance-Nottingham-1-1536x1536_1b92380a.webp',
    caption: 'Front shingle driveway weeded and back garden cleared with crisp green lawn.',
  },
  {
    id: 'work-clearance-soil',
    title: 'Turf Strip & Soil Bed Preparation',
    serviceSlug: 'overgrown-garden-clearance',
    category: 'Overgrown Clearance',
    location: 'Clifton, Nottingham',
    image: './assets/aistudio/Overgrown-garden-clearance-service-in-Nottingham-1536x1536_0dc2104a.jpg',
    caption: 'Old turf dug out and cultivated ready for fresh planting or new lawn installation.',
  },
  {
    id: 'work-hedge-twin',
    title: 'Twin Boundary Hedge & Lawn Stripes',
    serviceSlug: 'hedge-trimming',
    category: 'Hedge Trimming',
    location: 'Sneinton, Nottingham',
    image: './assets/aistudio/Hedge-trimming-Nottingham-1536x1536_9a886c40.webp',
    caption: 'Both long boundary hedges trimmed symmetrically with striped central lawn.',
  },
];

export interface TermsSection {
  number: string;
  title: string;
  items: string[];
}

export const TERMS_SECTIONS: TermsSection[] = [
  {
    number: '1',
    title: 'Introduction',
    items: [
      'These Terms & Conditions (“Terms”) apply to all gardening, landscaping, and maintenance services (“Services”) provided by Lucas Gardening Ltd (“Company”, “we”, “us”, “our”) to the client (“you”, “your”). By engaging our services, you agree to these Terms.',
    ],
  },
  {
    number: '2',
    title: 'Services',
    items: [
      'We will provide the Services as agreed in your quotation or service agreement.',
      'Any changes to the scope of work must be agreed in writing.',
      'We reserve the right to decline work that is unsafe, unlawful, or beyond our expertise.',
    ],
  },
  {
    number: '3',
    title: 'Quotations & Pricing',
    items: [
      'All quotations are valid for 14 days from issue.',
      'Prices are based on the information provided; additional work may incur extra charges.',
      'Materials will be charged at cost plus a handling fee unless otherwise agreed.',
    ],
  },
  {
    number: '4',
    title: 'Payment',
    items: [
      'Payment is due upon completion of the Services, unless otherwise agreed in writing.',
      'Payments must be made on the day of completion by cash, bank transfer, or agreed method.',
      'We reserve the right to withhold further work until payment is received.',
      'Late payments may incur additional charges.',
    ],
  },
  {
    number: '5',
    title: 'Cancellations & Rescheduling',
    items: [
      'If you need to cancel or reschedule, please give at least 48 hours’ notice.',
      'Cancellations with less than 24 hours’ notice may be charged at 50% of the service fee.',
      'We may cancel or postpone due to severe weather or circumstances beyond our control.',
    ],
  },
  {
    number: '6',
    title: 'Client Responsibilities',
    items: [
      'Ensure access to the property on the agreed dates/times.',
      'Inform us of any hazards (e.g. uneven ground, hidden cables/pipes, dangerous plants, pets).',
      'Obtain necessary permissions (planning, landlord, council) before work begins.',
    ],
  },
  {
    number: '7',
    title: 'Liability',
    items: [
      'We will exercise reasonable skill and care in providing our Services.',
      'We are not liable for pre-existing damage to property, plants, or turf.',
      'We are not liable for damage caused by hidden obstructions (pipes, cables, roots).',
      'We are not liable for weather-related damage after work completion.',
      'Our liability is limited to the value of the contract.',
    ],
  },
  {
    number: '8',
    title: 'Insurance',
    items: [
      'We carry public liability insurance up to £1,000,000.',
      'Proof of insurance is available upon request.',
    ],
  },
  {
    number: '9',
    title: 'Materials & Waste',
    items: [
      'All materials supplied remain our property until paid in full.',
      'Waste removal will only be included if agreed in writing; otherwise, it is the client’s responsibility.',
    ],
  },
  {
    number: '10',
    title: 'Complaints',
    items: [
      'Complaints must be made in writing within 7 days of the service.',
      'We will aim to resolve complaints promptly and fairly.',
    ],
  },
  {
    number: '11',
    title: 'Governing Law',
    items: [
      'These Terms are governed by the laws of England & Wales. Any disputes will be subject to the exclusive jurisdiction of the courts of England & Wales.',
    ],
  },
];
