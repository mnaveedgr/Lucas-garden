export interface ServiceBullet {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDetail {
  slug: string;
  number: string;
  name: string;
  shortDesc: string;
  pageTitle: string;
  heroIntro: string;
  heroImage: string;
  sectionHeading: string;
  sectionParagraph: string;
  whyChooseHeading: string;
  whyChooseItems: ServiceBullet[];
  offeringsHeading: string;
  offerings: ServiceBullet[];
  benefitsHeading: string;
  benefits: ServiceBullet[];
  processHeading: string;
  processSteps: ProcessStep[];
  extraSection?: {
    heading: string;
    columns: {
      title: string;
      bullets: string[];
    }[];
  };
  quoteHeading: string;
  quoteDescription: string;
}

export const SERVICES: ServiceDetail[] = [
  {
    slug: 'grass-cutting',
    number: '01',
    name: 'Grass Cutting',
    shortDesc: 'Keep your lawn healthy and tidy with regular cutting.',
    pageTitle: 'Grass Cutting Nottingham – Lucas Gardening LTD',
    heroIntro:
      'At Lucas Gardening LTD, we provide professional grass cutting Nottingham services to keep your lawn looking lush, healthy, and well-maintained. Serving homes and businesses across Nottingham, our experienced team combines local knowledge with precision equipment to deliver consistent, high-quality results. Whether you need weekly maintenance or one-off mowing, we ensure your lawn remains vibrant throughout the seasons.',
    heroImage: './assets/aistudio/Lucas-Gardening-Service-Nottingham.jpg_72ad8a49.webp',
    sectionHeading: 'Professional Grass Cutting Services in Nottingham',
    sectionParagraph:
      'Maintaining your lawn isn’t just about aesthetics. Regular grass cutting Nottingham promotes stronger roots, denser grass, and reduces weeds. Our services are designed to suit gardens of all sizes, from small city lawns to large, overgrown plots. With tailored schedules and expert techniques, we help Nottingham homeowners achieve lawns they can be proud of.',
    whyChooseHeading: 'Why Choose Lucas Gardening LTD for Grass Cutting in Nottingham?',
    whyChooseItems: [
      {
        title: 'Experienced Local Gardeners',
        description:
          'We understand Nottingham’s soil, climate, and seasonal growth patterns, ensuring your lawn receives care suited to local conditions.',
      },
      {
        title: 'Reliable & Fully Insured Service',
        description:
          'Our team is fully insured, trained, and committed to punctuality, safety, and professional standards on every visit.',
      },
    ],
    offeringsHeading: 'Our Grass Cutting Nottingham Services',
    offerings: [
      {
        title: 'Standard Lawn Mowing',
        description:
          'We provide precise, consistent mowing for residential and commercial properties, maintaining a tidy and healthy lawn.',
      },
      {
        title: 'Precision Lawn Edging',
        description:
          'Clean, crisp edges along driveways, flowerbeds, and paths enhance the overall appearance of your garden.',
      },
      {
        title: 'Large & Overgrown Lawn Management',
        description:
          'No lawn is too big or neglected. We efficiently manage overgrown areas and restore them to pristine condition.',
      },
    ],
    benefitsHeading: 'Benefits of Regular Grass Cutting in Nottingham',
    benefits: [
      {
        title: 'Healthier, Greener Lawns',
        description:
          'Frequent mowing encourages strong roots and dense growth, producing a rich green lawn throughout the year.',
      },
      {
        title: 'Enhances Property Appearance',
        description:
          'A well-maintained lawn increases curb appeal and adds value to your home or business.',
      },
      {
        title: 'Prevents Pest & Weed Problems',
        description:
          'Regular cutting reduces weeds and discourages pests, keeping your lawn healthy and safe.',
      },
    ],
    processHeading: 'How Our Grass Cutting Process Works',
    processSteps: [
      {
        step: '01',
        title: 'Initial Lawn Assessment',
        description:
          'We start by evaluating your lawn’s size, terrain, and specific requirements for a tailored service.',
      },
      {
        step: '02',
        title: 'Cutting & Trimming',
        description:
          'Our professional-grade equipment ensures even, clean cuts every time, enhancing the lawn’s health and appearance.',
      },
      {
        step: '03',
        title: 'Edging & Finishing Touches',
        description:
          'We perfect the edges along paths, driveways, and flowerbeds for a polished, professional look.',
      },
      {
        step: '04',
        title: 'Post-Service Lawn Care Tips',
        description:
          'Provide advice on watering, fertilizing, and seasonal adjustments to keep your Nottingham lawn in top condition.',
      },
    ],
    quoteHeading: 'Request Your Free Grass Cutting Quote',
    quoteDescription:
      'Get a free, no-obligation quote for any grass cutting Nottingham service. Whether it’s regular lawn mowing, precision edging, or seasonal maintenance, Lucas Gardening LTD delivers expert care for every garden.',
  },
  {
    slug: 'hedge-trimming',
    number: '02',
    name: 'Hedge Trimming',
    shortDesc: 'Maintain neat, attractive hedges and privacy.',
    pageTitle: 'Hedge Trimming Nottingham – Lucas Gardening LTD',
    heroIntro:
      'At Lucas Gardening LTD, we specialize in hedge trimming Nottingham, providing professional, reliable services for both residential and commercial properties. A well-maintained hedge not only enhances the beauty of your garden but also promotes healthy growth, prevents overgrowth, and maintains safety around your property. Our experienced team uses professional tools and techniques to deliver precise, clean cuts every time.',
    heroImage: './assets/aistudio/pexels-shvetsa-5231138-scaled_2b354e12.webp',
    sectionHeading: 'Professional Hedge Trimming Services in Nottingham',
    sectionParagraph:
      'Regular hedge trimming Nottingham is essential to maintain a neat, attractive garden. Our services are tailored to suit all hedge types and sizes, from small domestic hedges to large commercial boundaries. We combine local knowledge, seasonal expertise, and professional equipment to ensure your hedges stay healthy and visually appealing throughout the year.',
    whyChooseHeading: 'Why Choose Lucas Gardening LTD for Hedge Trimming?',
    whyChooseItems: [
      {
        title: 'Experienced Local Gardeners',
        description:
          'We understand Nottingham hedges, shrubs, and seasonal growth patterns, allowing us to care for your hedges according to local conditions.',
      },
      {
        title: 'Fully Insured and Reliable Service',
        description:
          'All our hedge trimming Nottingham services are fully insured and performed by trained professionals who value punctuality and safety.',
      },
      {
        title: 'Customized Hedge Care Plans',
        description:
          'Whether you need a one-off trim or seasonal maintenance, we design a plan that keeps your hedges healthy and well-shaped year-round.',
      },
    ],
    offeringsHeading: 'Our Hedge Trimming Nottingham Services',
    offerings: [
      {
        title: 'Residential Hedge Trimming',
        description:
          'We maintain hedges in homes across Nottingham, keeping boundaries neat and gardens looking polished.',
      },
      {
        title: 'Commercial Hedge Maintenance',
        description:
          'Our team ensures office parks, public spaces, and commercial properties stay presentable with professional hedge care.',
      },
      {
        title: 'Overgrown Hedge Clearance',
        description:
          'Neglected hedges are no problem. We safely restore overgrown or unruly hedges to healthy, tidy shapes.',
      },
      {
        title: 'Decorative and Topiary Hedge Shaping',
        description:
          'For ornamental gardens, we offer topiary and decorative hedge shaping to enhance aesthetics and add character.',
      },
    ],
    benefitsHeading: 'Key Hedge Care Advantages',
    benefits: [
      {
        title: 'Dense, Healthy Growth',
        description:
          'Clean seasonal trims stimulate thick, uniform foliage without stressing shrubs.',
      },
      {
        title: 'Boundary Clarity & Light',
        description:
          'Keep driveways, pathways, and windows clear while preserving natural garden privacy.',
      },
      {
        title: 'Tidy Waste Clearance',
        description:
          'All trimmings and clippings are swept up and cleared away responsibly after every job.',
      },
    ],
    processHeading: 'How Our Hedge Trimming Process Works',
    processSteps: [
      {
        step: '01',
        title: 'Initial Assessment',
        description:
          'We assess the size, type, and condition of your hedges to create a tailored trimming plan.',
      },
      {
        step: '02',
        title: 'Cutting and Shaping',
        description:
          'Using professional-grade tools, we perform precise cuts for clean, symmetrical hedges.',
      },
      {
        step: '03',
        title: 'Clearance and Waste Removal',
        description:
          'After trimming, all debris is removed, leaving your garden tidy and ready to enjoy.',
      },
      {
        step: '04',
        title: 'Seasonal Hedge Care Advice',
        description:
          'We provide guidance on maintenance schedules, fertilization, and pruning to keep your hedges in top condition.',
      },
    ],
    quoteHeading: 'Request Your Free Hedge Trimming Quote in Nottingham',
    quoteDescription:
      'Contact Lucas Gardening LTD today to schedule your hedge trimming Nottingham service. Whether it’s a single garden, commercial property, or overgrown hedges, we provide expert care, precise trimming, and full waste removal.',
  },
  {
    slug: 'fencing-contractors',
    number: '03',
    name: 'Fencing Contractors',
    shortDesc: 'Install or repair fences for security and style.',
    pageTitle: 'Fencing Contractors Nottingham – Lucas Gardening LTD',
    heroIntro:
      'At Lucas Gardening LTD, we provide professional fencing contractors Nottingham services to enhance the security, privacy, and appearance of your property. With years of experience and local expertise, our team delivers tailored fencing solutions for homes, gardens, and commercial properties across Nottingham. From timber fences to panel, picket, and security fencing, we ensure durable, high-quality installations with a professional finish.',
    heroImage: './assets/aistudio/pexels-ana-dolidze-70590853-27331106-1637x2048_77a0ced3.webp',
    sectionHeading: 'Expert Fencing Services in Nottingham',
    sectionParagraph:
      'Our fencing contractors Nottingham services are designed to meet all your garden and property needs. We combine expert craftsmanship with premium materials, creating fences that not only protect but also complement your outdoor spaces. Whether you require a new installation, repair, or commercial fencing solution, our team delivers reliable results with attention to detail.',
    whyChooseHeading: 'Why Choose Lucas Gardening LTD as Your Fencing Contractors in Nottingham?',
    whyChooseItems: [
      {
        title: 'Experienced Local Team',
        description:
          'We understand Nottingham’s properties, planning regulations, and local conditions, ensuring every fence is installed efficiently and to the highest standards.',
      },
      {
        title: 'Professional & Fully Insured Service',
        description:
          'Our team is trained, equipped, and fully insured, guaranteeing safety, reliability, and peace of mind on every project.',
      },
      {
        title: 'Customized Fencing Solutions',
        description:
          'Every garden and property is different. We tailor our fencing designs to your specific requirements, style, and budget.',
      },
    ],
    offeringsHeading: 'Our Fencing Services in Nottingham',
    offerings: [
      {
        title: 'Timber Fencing Installation',
        description:
          'We install classic, durable timber fences suitable for any garden or property.',
      },
      {
        title: 'Panel & Picket Fences',
        description: 'Decorative and functional fencing options for style and security.',
      },
      {
        title: 'Security & Boundary Fencing',
        description: 'Protect your home or business with high-security solutions.',
      },
      {
        title: 'Fence Repair & Maintenance',
        description:
          'Repair damaged panels, posts, and gates with professional maintenance.',
      },
      {
        title: 'Commercial Fencing Solutions',
        description:
          'Industrial and business property fencing tailored to safety and aesthetics.',
      },
    ],
    benefitsHeading: 'Benefits of Hiring Professional Fencing Contractors in Nottingham',
    benefits: [
      {
        title: 'Enhanced Property Security',
        description:
          'Professional installation reduces the risk of intrusions and damage.',
      },
      {
        title: 'Improved Curb Appeal',
        description:
          'A well-fitted fence enhances the appearance and value of your property.',
      },
      {
        title: 'Long-Lasting Results',
        description:
          'Expert craftsmanship and quality materials ensure your fence stands the test of time.',
      },
    ],
    processHeading: 'How Our Fencing Process Works',
    processSteps: [
      {
        step: '01',
        title: 'Free Consultation & Quote',
        description:
          'We evaluate your requirements, provide recommendations, and deliver a detailed quote.',
      },
      {
        step: '02',
        title: 'Design & Material Selection',
        description:
          'Choose from a variety of styles, materials, and finishes to suit your property.',
      },
      {
        step: '03',
        title: 'Professional Installation',
        description: 'Our skilled team ensures precise, secure, and clean installation.',
      },
      {
        step: '04',
        title: 'Post-Installation Support & Maintenance',
        description:
          'We offer guidance on upkeep and repairs to maximize your fence’s lifespan.',
      },
    ],
    quoteHeading: 'Request Your Free Fencing Quote Today',
    quoteDescription:
      'Get a no-obligation quote for any fencing service in Nottingham. Whether it’s timber, panel, picket, or security fencing, Lucas Gardening LTD delivers expert solutions tailored to your property.',
  },
  {
    slug: 'overgrown-garden-clearance',
    number: '04',
    name: 'Overgrown Garden Clearance',
    shortDesc: 'Transform cluttered gardens efficiently.',
    pageTitle: 'Overgrown Garden Clearance Nottingham',
    heroIntro:
      'If your garden in Nottingham has become too much to manage, Lucas Gardening LTD is here to help. Our overgrown garden clearance service is designed to bring neglected outdoor spaces back to life, removing weeds, trimming shrubs, clearing debris, and responsibly disposing of garden waste. Whether you live in the heart of the city or in the surrounding postcodes, our team delivers professional garden clearance with care and attention.',
    heroImage: './assets/aistudio/Overgrown-garden-clearance-Nottingham-768x768_c03121c0.jpg',
    sectionHeading: 'Professional Overgrown Garden Clearance Across Nottingham',
    sectionParagraph:
      'At Lucas Gardening LTD, we handle every aspect of overgrown garden clearance in Nottingham. A well‑maintained garden not only looks better but adds value to your property and gives you more space to enjoy outdoors. Our services focus on both property enhancement and long‑term garden health.',
    whyChooseHeading: 'Why Choose Lucas Gardening LTD for Garden Clearance',
    whyChooseItems: [
      {
        title: 'Experienced, Local Garden Clearance Experts',
        description:
          'Our team knows Nottingham gardens and local conditions well. With years of experience, we provide reliable results and clear communication from start to finish.',
      },
      {
        title: 'Eco‑Friendly Garden Waste Disposal',
        description:
          'Lucas Gardening LTD doesn’t just clear your garden. We dispose of green waste responsibly, prioritising recycling and composting where possible.',
      },
    ],
    offeringsHeading: 'What Our Garden Clearance Includes',
    offerings: [
      {
        title: 'Clearing Overgrown Plants and Weeds',
        description:
          'Targeted removal of brambles, invasive vines, and dense self-seeded weeds.',
      },
      {
        title: 'Hedge and Shrub Trimming',
        description:
          'Cutting back unruly bushes, boundary hedges, and overgrown borders cleanly.',
      },
      {
        title: 'Removal of Unwanted Soil, Wood & Debris',
        description:
          'Full clearance of fallen timber, green waste, and garden clutter.',
      },
      {
        title: 'Lawn Restoration & Preparation',
        description:
          'Ground clearing and preparation so your lawn or garden beds can be reclaimed.',
      },
    ],
    benefitsHeading: 'Benefits of Clearing an Overgrown Garden',
    benefits: [
      {
        title: 'Improved Property Value',
        description: 'A tidy garden enhances your home’s appeal.',
      },
      {
        title: 'Safer Outdoor Space',
        description: 'Removing hazards like tangled plants and debris reduces risks.',
      },
      {
        title: 'Healthier Garden & Easier Maintenance',
        description:
          'Clearing overgrowth encourages new growth, gives your plants room to thrive, and makes regular upkeep faster.',
      },
    ],
    processHeading: 'How Our Garden Clearance Process Works',
    processSteps: [
      {
        step: '01',
        title: 'Initial Assessment and Quote',
        description:
          'We begin with a free site visit if needed, assessing your garden’s condition to provide a clear quote and tailored plan.',
      },
      {
        step: '02',
        title: 'Detailed Clearance',
        description:
          'Our team removes large overgrown vegetation, cuts back bushes, hedges, vines, and tidies paths, borders, and lawns.',
      },
      {
        step: '03',
        title: 'Final Cleanup and Waste Removal',
        description:
          'After clearing the overgrowth, we sweep and tidy the area, leaving your garden neat and waste‑free with responsible processing.',
      },
    ],
    quoteHeading: 'Get Your Overgrown Garden Back Today',
    quoteDescription:
      'No two gardens are the same. Send us photos of your garden using our form below or call us for transparent pricing with no hidden fees.',
  },
  {
    slug: 'turf-laying',
    number: '05',
    name: 'Turf Laying',
    shortDesc: 'Professional turf installation for a lush lawn.',
    pageTitle: 'Turf Laying Nottingham – Lucas Gardening LTD',
    heroIntro:
      'At Lucas Gardening LTD, we specialise in professional turf laying in Nottingham, delivering beautiful, healthy lawns for homes and businesses. Whether you want an instant green garden, a low-maintenance lawn, or a commercial landscape, our expert team ensures every turf installation is flawless.',
    heroImage: './assets/aistudio/turf-768x757_9b2334aa.jpeg',
    sectionHeading: 'Why Choose Lucas Gardening LTD for Turf Laying in Nottingham?',
    sectionParagraph:
      'When it comes to turf, experience and quality matter. Our team brings years of local expertise to every project, ensuring your lawn thrives in Nottingham’s unique soil and climate.',
    whyChooseHeading: 'Quality Turf & Skilled Preparation',
    whyChooseItems: [
      {
        title: 'Experienced Turf Laying Team',
        description:
          'Our gardeners are trained professionals, skilled in both domestic and commercial lawn installations from soil preparation to post-installation care.',
      },
      {
        title: 'High-Quality Turf Varieties',
        description:
          'We source only premium garden turf suited for Nottingham gardens—standard, drought-resistant, or quick-rooting varieties delivered fresh.',
      },
      {
        title: 'Fully Insured and Reliable Service',
        description:
          'Lucas Gardening LTD is fully insured, providing peace of mind alongside punctuality, professionalism, and long-term customer satisfaction.',
      },
    ],
    offeringsHeading: 'Benefits of Professional Turf Laying',
    offerings: [
      {
        title: 'Instant Green Lawn',
        description: 'No need to wait months for grass to grow.',
      },
      {
        title: 'Enhanced Aesthetic Appeal',
        description: 'Create a uniform, healthy lawn for your home or business.',
      },
      {
        title: 'Strong and Healthy Grass Growth',
        description: 'Proper installation reduces weeds and bare patches.',
      },
      {
        title: 'Save Time and Effort',
        description: 'Avoid the hassle of DIY turf installation.',
      },
    ],
    benefitsHeading: 'Factors Affecting Turf Laying Costs in Nottingham',
    benefits: [
      {
        title: 'Lawn Area & Ground Preparation',
        description:
          'Pricing depends on total lawn square meterage and whether old turf removal, levelling, or fresh topsoil is required.',
      },
      {
        title: 'Turf Variety & Accessibility',
        description:
          'Choose from hardwearing family turf or ornamental grades, with transparent quotes based on site access.',
      },
    ],
    processHeading: 'Our Turf Laying Process in Nottingham',
    processSteps: [
      {
        step: '01',
        title: 'Initial Lawn Assessment',
        description:
          'We evaluate soil quality, drainage, and lawn dimensions to ensure the correct turf type and preparation method.',
      },
      {
        step: '02',
        title: 'Ground Preparation',
        description:
          'Old grass, weeds, and debris are removed, the soil is levelled, and topsoil or compost is added to create the perfect base.',
      },
      {
        step: '03',
        title: 'Turf Installation',
        description:
          'Turf rolls are carefully laid with tight seams and even spacing, aligned correctly for seamless coverage.',
      },
      {
        step: '04',
        title: 'Post-Installation Care',
        description:
          'We provide guidance on watering, fertilization, and mowing so strong roots establish quickly.',
      },
    ],
    quoteHeading: 'Free Turf Laying Quote from Lucas Gardening LTD',
    quoteDescription:
      'We provide affordable, no-obligation quotes tailored to your garden without compromising quality. Contact us for an estimate and start your lawn transformation today.',
  },
  {
    slug: 'tree-surgery',
    number: '06',
    name: 'Tree Surgery',
    shortDesc: 'Pruning, removal, and tree health care.',
    pageTitle: 'Tree Surgery Nottingham – Professional Tree Care by Lucas Gardening LTD',
    heroIntro:
      'Maintaining healthy, safe, and beautiful trees requires professional care. Lucas Gardening LTD provides expert tree surgery in Nottingham, working with certified arborists to deliver comprehensive solutions from pruning and removal to emergency tree services—keeping your trees safe and your property looking its best.',
    heroImage: './assets/aistudio/Tree-surgery-in-Nottingham-768x768_f06281f1.jpg',
    sectionHeading: 'Expert Tree Surgery Services in Nottingham',
    sectionParagraph:
      'At Lucas Gardening LTD, we offer a complete range of tree surgery services tailored to Nottingham homeowners and businesses. Whether you need regular maintenance, emergency support, or a full tree removal, our team is ready to help.',
    whyChooseHeading: 'Why Choose Lucas Gardening LTD for Tree Surgery in Nottingham',
    whyChooseItems: [
      {
        title: 'Local Expertise & Certified Arborists',
        description:
          'Our arborists know Nottingham’s trees and conditions, delivering fully insured, certified safety and professionalism.',
      },
      {
        title: 'Advanced Equipment & Eco-Friendly Practices',
        description:
          'Modern tools for precise, safe tree care, transparent pricing with no hidden fees, and responsible green waste recycling.',
      },
    ],
    offeringsHeading: 'Comprehensive Tree Surgery Solutions',
    offerings: [
      {
        title: 'Tree Pruning and Shaping',
        description: 'Improve health, encourage growth, and enhance aesthetics.',
      },
      {
        title: 'Tree Removal and Dismantling',
        description: 'Safe, efficient removal of hazardous or unwanted trees.',
      },
      {
        title: 'Deadwood & Hazard Tree Management',
        description: 'Reduce risks of falling branches over roofs, fences, or paths.',
      },
      {
        title: 'Stump Grinding and Removal',
        description: 'Clear unsightly stumps and restore your landscape.',
      },
      {
        title: 'Emergency Tree Services',
        description: 'Rapid response for storm damage or safety hazards.',
      },
    ],
    benefitsHeading: 'Signs Your Trees Need Professional Care',
    benefits: [
      {
        title: 'Cracks, Splits, or Dead Branches',
        description:
          'Early intervention prevents storm failure and protects surrounding buildings.',
      },
      {
        title: 'Overgrown or Unsafe Canopy',
        description:
          'Controlled thinning restores light to your garden and eases wind load.',
      },
      {
        title: 'Seasonal Tree Care',
        description:
          'Spring & summer pruning for growth and aesthetics; autumn & winter protection from storms.',
      },
    ],
    processHeading: 'Our Nottingham Tree Surgery Process',
    processSteps: [
      {
        step: '01',
        title: 'Initial Assessment and Consultation',
        description:
          'Every project starts with a thorough site inspection evaluating tree health, risks, and growth patterns for a personalized service plan.',
      },
      {
        step: '02',
        title: 'Safe and Efficient Tree Surgery Techniques',
        description:
          'From controlled felling to precision pruning, our certified arborists use rope access or sectional dismantling where needed.',
      },
      {
        step: '03',
        title: 'Post-Service Cleanup and Stump Management',
        description:
          'Debris is removed, stumps are ground down, and we offer mulching or recycling of green waste leaving your property clean and safe.',
      },
    ],
    quoteHeading: 'Request a Tree Surgery Quote in Nottingham',
    quoteDescription:
      'Concerned about an overgrown tree or stubborn stump? Send us photos or request a free site inspection for clear, honest advice.',
  },
  {
    slug: 'landscaping-services',
    number: '07',
    name: 'Landscaping Services',
    shortDesc: 'Design and create beautiful outdoor spaces.',
    pageTitle: 'Landscaping Services Nottingham – Lucas Gardening LTD',
    heroIntro:
      'Transform your outdoor spaces with Lucas Gardening LTD, the trusted choice for landscaping services in Nottingham. Whether you’re looking to revamp your garden, install a new patio, or maintain your lawn, our team of skilled Nottingham landscapers delivers expert results with a focus on quality, style, and sustainability.',
    heroImage: './assets/aistudio/Nottingham-Landscaping-service-768x768_4d2cb7dd.jpg',
    sectionHeading: 'Why Choose Lucas Gardening LTD for Landscaping in Nottingham?',
    sectionParagraph:
      'Our team brings years of experience in both residential and commercial landscaping projects. We understand Nottingham’s soil, weather, and plant preferences, ensuring your garden thrives all year round.',
    whyChooseHeading: 'Built Around Quality & Satisfaction',
    whyChooseItems: [
      {
        title: 'Comprehensive Landscaping Solutions',
        description:
          'From hardscaping like patios, paths, and fencing to softscaping including lawns, flowerbeds, trees, and shrubs, we cover every detail.',
      },
      {
        title: 'Customer Satisfaction & Quality Work',
        description:
          'Our clients in Nottingham consistently rate us highly for professionalism, attention to detail, and timely project completion.',
      },
    ],
    offeringsHeading: 'Our Landscaping Services in Nottingham',
    offerings: [
      {
        title: 'Garden Design and Consultation',
        description:
          'We start with a detailed consultation to understand your vision and create custom plans incorporating sustainable, low-maintenance solutions.',
      },
      {
        title: 'Lawn Installation and Care',
        description:
          'Whether you prefer natural turf or artificial grass, we install and maintain lawns with precision.',
      },
      {
        title: 'Hardscaping Services',
        description:
          'We design and install patios, decking, paths, driveways, and fencing creating functional and elegant outdoor spaces.',
      },
      {
        title: 'Planting and Soft Landscaping',
        description:
          'Seasonal planting, hedging, and tree work tailored to Nottingham’s climate using native and climate-appropriate plants.',
      },
      {
        title: 'Maintenance & Upkeep Services',
        description:
          'Keep your garden pristine with hedge trimming, pruning, lawn care, seasonal clean-ups, and ongoing upkeep.',
      },
    ],
    benefitsHeading: 'Benefits of Professional Landscaping in Nottingham',
    benefits: [
      {
        title: 'Increase Property Value',
        description: 'Well-designed gardens boost curb appeal and home value.',
      },
      {
        title: 'Enhance Outdoor Living Spaces',
        description: 'Enjoy functional areas for entertaining or relaxing.',
      },
      {
        title: 'Sustainable and Eco-Friendly Practices',
        description:
          'Native planting and smart drainage solutions reduce environmental impact.',
      },
    ],
    processHeading: 'How Your Garden Makeover Comes Together',
    processSteps: [
      {
        step: '01',
        title: 'Consultation & Site Survey',
        description:
          'We inspect levels, drainage, sunlight, and layout to align your goals with a practical build plan.',
      },
      {
        step: '02',
        title: 'Groundworks & Hardscaping',
        description:
          'Precision sub-bases, edging, patios, decking, and fencing installed first for lasting structural integrity.',
      },
      {
        step: '03',
        title: 'Turfing, Planting & Finish',
        description:
          'Fresh turf, ornamental borders, planters, and clean finishing touches complete your transformation.',
      },
    ],
    quoteHeading: 'Get a Free Quote for Landscaping Services in Nottingham',
    quoteDescription:
      'Contact Lucas Gardening LTD today for a free quote. Our friendly team is ready to discuss your vision and deliver professional landscaping services that transform your outdoor space.',
  },
  {
    slug: 'garden-maintenance',
    number: '08',
    name: 'Garden Maintenance',
    shortDesc: 'Seasonal care and upkeep for vibrant gardens.',
    pageTitle: 'Garden Maintenance Nottingham – Lucas Gardening LTD',
    heroIntro:
      'Keep your outdoor space neat, vibrant, and effortless throughout every season. Lucas Gardening LTD delivers dependable residential and commercial garden maintenance across Nottingham—combining lawn mowing, border weeding, shrub pruning, hedge care, and tidy waste clearance on a schedule that suits you.',
    heroImage: './assets/aistudio/Garden-maintenance-in-Nottingham-768x768_60bd27b0.jpg',
    sectionHeading: 'Reliable All-Year Garden Maintenance in Nottingham',
    sectionParagraph:
      'Whether you need regular fortnightly visits, seasonal spring/autumn tidy-ups, or multi-task catch-up maintenance for front and back gardens, our team turns up on time, works steadily, and leaves paths, patios, and borders spotless.',
    whyChooseHeading: 'Why Homeowners & Landlords Trust Us',
    whyChooseItems: [
      {
        title: 'Consistent, Punctual Visits',
        description:
          'We arrive when agreed, confirm your priorities clearly, and take pride in leaving every path swept and tidy.',
      },
      {
        title: 'Full-Scope Care Under One Team',
        description:
          'From weeding beds and trimming ivy to mowing lawns and clearing leaves, you get complete upkeep without juggling multiple contractors.',
      },
    ],
    offeringsHeading: 'What Our Garden Maintenance Covers',
    offerings: [
      {
        title: 'Lawn Mowing & Crisp Edging',
        description: 'Regular cutting and trimming along borders, beds, and walkways.',
      },
      {
        title: 'Border Weeding & Mulching',
        description: 'Hand weeding, soil turning, and tidy bed maintenance to keep perennials thriving.',
      },
      {
        title: 'Shrub, Ivy & Bush Pruning',
        description: 'Seasonal shaping and containment of climbers, evergreens, and ornamental shrubs.',
      },
      {
        title: 'Seasonal Leaf & Debris Clearance',
        description: 'Clearing patios, decking, driveways, and gutters of autumn leaves and winter debris.',
      },
    ],
    benefitsHeading: 'Benefits of Ongoing Garden Maintenance',
    benefits: [
      {
        title: 'Prevent Overgrowth Before It Starts',
        description: 'Regular upkeep stops weeds and brambles from taking over.',
      },
      {
        title: 'Healthy Seasonal Transition',
        description: 'Correct pruning and feeding timings tailored to Nottingham weather.',
      },
      {
        title: 'Flexible One-Off or Retained Plans',
        description: 'Book a single catch-up blitz or retain our team throughout the year.',
      },
    ],
    processHeading: 'How Our Maintenance Visits Work',
    processSteps: [
      {
        step: '01',
        title: 'Walkthrough & Priority Checklist',
        description:
          'We agree exactly what tasks need doing across front and rear gardens.',
      },
      {
        step: '02',
        title: 'Thorough Garden Upkeep',
        description:
          'Mowing, trimming, weeding, and pruning completed efficiently with commercial tools.',
      },
      {
        step: '03',
        title: 'Sweep, Blow & Green Waste Removal',
        description:
          'All paths, patios, and lawns are left clean, neat, and ready to enjoy.',
      },
    ],
    quoteHeading: 'Schedule Regular or One-Off Garden Maintenance',
    quoteDescription:
      'Get in touch for a free quote on regular garden maintenance or a full seasonal tidy-up anywhere in Nottingham.',
  },
  {
    slug: 'gravel-and-small-paving',
    number: '09',
    name: 'Gravel and Small Paving',
    shortDesc: 'Durable gravel pathways, borders, and small patio paving.',
    pageTitle: 'Gravel and Small Paving Nottingham – Lucas Gardening LTD',
    heroIntro:
      'Looking to transform your Nottingham garden or outdoor space? Lucas Gardening LTD offers professional gravel and small paving services tailored for homes, patios, driveways, pathways, and decorative garden areas. With local expertise across Nottingham, we deliver practical, low-maintenance solutions that enhance both beauty and functionality.',
    heroImage: './assets/aistudio/yu-768x758_6712e30e.jpeg',
    sectionHeading: 'Professional Gravel and Small Paving Services in Nottingham',
    sectionParagraph:
      'At Lucas Gardening LTD, we specialize in reliable gravel and small paving solutions for gardens, patios, and driveways. Whether it’s a small garden path or a decorative patio, we ensure every project is completed to a high standard with minimal disruption to your home.',
    whyChooseHeading: 'Why Choose Gravel and Small Paving for Your Nottingham Garden?',
    whyChooseItems: [
      {
        title: 'Affordable and Practical',
        description:
          'Gravel and small paving offer cost-effective landscaping without compromising on style—perfect for small gardens, patios, and pathways.',
      },
      {
        title: 'Low-Maintenance Outdoor Surfacing',
        description:
          'Our installations are designed to be durable and easy to maintain, reducing time spent on upkeep.',
      },
      {
        title: 'Improved Drainage & Kerb Appeal',
        description:
          'Gravel allows water to drain effectively during heavy Nottingham rains while boosting property aesthetics.',
      },
    ],
    offeringsHeading: 'Our Gravel & Paving Offerings',
    offerings: [
      {
        title: 'Gravel Pathways & Driveways',
        description: 'Durable and decorative surfacing with weed membrane and solid edging.',
      },
      {
        title: 'Small Patio Paving & Seating Areas',
        description: 'Ideal for cozy seating areas, circular patio features, and backyard patios.',
      },
      {
        title: 'Garden Borders & Decorative Areas',
        description: 'Low-maintenance gravel borders that add crisp kerb appeal and style.',
      },
      {
        title: 'Stepping Stones & Garden Paths',
        description: 'Perfect for small or irregular spaces using natural stone, concrete slabs, or porcelain.',
      },
    ],
    benefitsHeading: 'Gravel vs Small Paving: Which Is Right for Your Garden?',
    benefits: [
      {
        title: 'Gravel Surfacing',
        description:
          'Affordable, low-maintenance, and great for drainage. Perfect for pathways, front gardens, and borders.',
      },
      {
        title: 'Small Paving',
        description:
          'Provides a solid walking surface using concrete slabs, natural stone, block paving, or porcelain for patios and seating areas.',
      },
      {
        title: 'Combined Design',
        description:
          'Many Nottingham homes combine paving centrepieces and gravel surrounds for an attractive, functional garden.',
      },
    ],
    processHeading: 'Our Gravel & Paving Installation Process',
    processSteps: [
      {
        step: '01',
        title: 'Clear and Level the Area',
        description:
          'We excavate weeds and uneven ground, preparing a compacted, level sub-base.',
      },
      {
        step: '02',
        title: 'Install Edging & Weed Membrane',
        description:
          'Sturdy edging is fitted to contain gravel and a breathable heavy-duty weed membrane is laid.',
      },
      {
        step: '03',
        title: 'Lay Paving or Spread Gravel',
        description:
          'Slabs, stepping stones, or decorative shingle are positioned evenly and finished cleanly.',
      },
      {
        step: '04',
        title: 'Compact and Final Finish',
        description:
          'Joints and surfaces are compacted and swept for a smooth, attractive, long-lasting finish.',
      },
    ],
    quoteHeading: 'Request a Free Gravel or Small Paving Quote',
    quoteDescription:
      'Send us photos of your front or back garden to receive a fast, transparent quote for gravel or small paving work in Nottingham.',
  },
  {
    slug: 'planters',
    number: '10',
    name: 'Planters',
    shortDesc: 'Stylish and durable timber sleeper and patio planters.',
    pageTitle: 'Planters Nottingham – Stylish and Durable Garden Solutions by Lucas Gardening LTD',
    heroIntro:
      'Transform your Nottingham garden with premium planters from Lucas Gardening LTD. Whether you want to enhance your patio, balcony, or outdoor space, our durable and stylish planters are designed to suit every home and garden style.',
    heroImage: './assets/aistudio/uy-768x751_d664bebf.jpeg',
    sectionHeading: 'Why Choose Lucas Gardening LTD for Planters in Nottingham?',
    sectionParagraph:
      'Custom timber sleepers and thoughtfully positioned planters bring structure, greenery, and seasonal colour even to compact or paved gardens across Nottingham.',
    whyChooseHeading: 'Tailored Planter Design & Construction',
    whyChooseItems: [
      {
        title: 'Consider Garden Size and Layout',
        description:
          'Small patios need compact planters; larger gardens can accommodate bold L-shaped timber sleeper borders and statement pieces.',
      },
      {
        title: 'Material & Durability',
        description:
          'We build and supply planters suited for Nottingham’s weather conditions, using pressure-treated sleepers and durable finishes.',
      },
      {
        title: 'Plant Type Compatibility',
        description:
          'We match planter depth, lining, drainage, and width to your plants’ roots and growth habits.',
      },
    ],
    offeringsHeading: 'Benefits of Using Planters in Your Garden',
    offerings: [
      {
        title: 'Enhances Curb Appeal',
        description: 'Frame doorways, patios, and boundary edges with clean architectural lines.',
      },
      {
        title: 'Optimizes Limited Spaces',
        description: 'Turn paved courtyards or concrete patios into thriving planted spaces.',
      },
      {
        title: 'Protects Plants from Soil Issues',
        description: 'Control soil quality and drainage independently from heavy clay ground.',
      },
      {
        title: 'Enables Seasonal Plant Rotation',
        description: 'Easily refresh herbs, bulbs, shrubs, and ornamental grasses year-round.',
      },
    ],
    benefitsHeading: 'Custom Sleeper & Patio Planter Details',
    benefits: [
      {
        title: 'Proper Liner & Drainage Preparation',
        description:
          'Every built-in planter is lined and drained properly to prevent waterlogging and protect timber longevity.',
      },
      {
        title: 'Quality Topsoil & Compost Blend',
        description:
          'We fill beds with nutrient-rich garden soil ready for immediate planting.',
      },
    ],
    processHeading: 'How Our Planter Service Works',
    processSteps: [
      {
        step: '01',
        title: 'Measure & Design',
        description:
          'We measure your patio or boundary and recommend ideal dimensions and sleeper heights.',
      },
      {
        step: '02',
        title: 'Timber Fabrication & Lining',
        description:
          'Precision-cut treated timber sleepers are secured cleanly and lined for moisture protection.',
      },
      {
        step: '03',
        title: 'Soil Fill & Finishing',
        description:
          'Filled with screened topsoil and swept clean so you can plant straight away.',
      },
    ],
    quoteHeading: 'Request Your Free Planters Quote in Nottingham',
    quoteDescription:
      'Looking to add bespoke raised sleeper planters or patio borders? Contact Lucas Gardening LTD today for a free, no-obligation quote.',
  },
];
