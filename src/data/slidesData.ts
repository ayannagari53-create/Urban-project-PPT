export interface SlideMeta {
  id: number;
  kicker: string;
  title: string;
  speakerNotes: string;
}

export const PROJECT_INFO = {
  title: 'URBAN GREENING PROJECTS',
  subtitle: 'Societal Project Presentation',
  university: 'Visvesvaraya Technological University, Belagavi',
  degree: 'Bachelor of Engineering',
  department: 'Department of Mechanical Engineering',
  college: 'MAHARAJA INSTITUTE OF TECHNOLOGY THANDAVAPURA',
  academicYear: '2026–2027',
  guide: {
    name: 'Prof. Shivaprasad H',
    designation: 'Assistant Professor',
    department: 'Department of Mechanical Engineering',
  },
  team: [
    { name: 'Abdulsamad', usn: '4MN25ME003' },
    { name: 'Harsha C Nayaka', usn: '4MN25ME017' },
    { name: 'Sagar C', usn: '4MN25ME040' },
    { name: 'Sohil B Desai', usn: '4MN25ME047' },
  ],
};

export const SLIDE_IMAGES = {
  cover: '/src/assets/images/cover_sustainable_city_1796920065283.jpg',
  parkCommunity: '/src/assets/images/urban_park_community_1796920065510.jpg',
  rooftopGarden: '/src/assets/images/rooftop_garden_terrace_1796920064747.jpg',
  verticalWall: '/src/assets/images/vertical_green_wall_1796920067732.jpg',
  greenPanorama: '/src/assets/images/green_urban_panorama_1796920067167.jpg',
  closingSkyline: '/src/assets/images/closing_eco_skyline_1796920066264.jpg',
};

export const SLIDES_META: SlideMeta[] = [
  {
    id: 1,
    kicker: 'Cover Page',
    title: 'Urban Greening Projects',
    speakerNotes:
      'Welcome to our societal project presentation on Urban Greening Projects, submitted to Visvesvaraya Technological University, Belagavi, by students of the Department of Mechanical Engineering at Maharaja Institute of Technology Thandavapura under the guidance of Prof. Shivaprasad H. Note: Official university and college emblems can be placed in the top institutional header when exporting or editing in Google Slides.',
  },
  {
    id: 2,
    kicker: '01 · Introduction',
    title: 'Introduction to Urban Greening',
    speakerNotes:
      'Urban greening systematically integrates trees, parks, rooftop gardens, vertical walls, and roadside plantations into built-up environments. As rapid urbanization replaces permeable soil with concrete and asphalt, sustainable utilization of unused urban spaces becomes essential for ecological balance.',
  },
  {
    id: 3,
    kicker: '02 · Rationale',
    title: 'Need and Importance',
    speakerNotes:
      'Rapid urban expansion drives six interconnected environmental pressures: loss of natural vegetation, rising air pollution, escalating urban heat, declining biodiversity, scarcity of recreational spaces, and overall environmental degradation.',
  },
  {
    id: 4,
    kicker: '03 · Ecology',
    title: 'Environmental Benefits',
    speakerNotes:
      'Urban vegetation acts as living ecological infrastructure: leaves capture airborne particulates, photosynthesis absorbs carbon dioxide, canopy shade and evapotranspiration moderate heat islands, roots stabilize soil and aid rainwater infiltration, and flora sustains urban wildlife.',
  },
  {
    id: 5,
    kicker: '04 · Community',
    title: 'Social and Health Benefits',
    speakerNotes:
      'Beyond ecology, accessible urban green spaces encourage daily walking and exercise, lower mental stress, offer comfortable shaded areas for community interaction, and nurture environmental awareness among residents.',
  },
  {
    id: 6,
    kicker: '05 · Review',
    title: 'Literature Survey',
    speakerNotes:
      'Our literature study synthesizes five key thematic areas explored in the project report: urban green spaces, trees as air pollution sinks, urban temperature mitigation, rooftop and vertical gardening systems, and biodiversity-focused sustainable practices.',
  },
  {
    id: 7,
    kicker: '06 · Diagnosis',
    title: 'Problem Statement',
    speakerNotes:
      'The project addresses five critical urban challenges: shrinking green cover, intensifying vehicular and particulate air pollution, elevated ambient temperatures, loss of native habitats, and underutilized terraces, walls, and roadside margins.',
  },
  {
    id: 8,
    kicker: '07 · Direction',
    title: 'Objectives of the Project',
    speakerNotes:
      'Five clearly defined project objectives guide this societal study: increasing green cover, improving local air quality, lowering urban surface and air temperatures, protecting urban biodiversity, and advancing sustainable urban development.',
  },
  {
    id: 9,
    kicker: '08 · Techniques',
    title: 'Urban Greening Methods',
    speakerNotes:
      'Depending on spatial availability and structural constraints, five complementary urban greening techniques are highlighted: roadside plantation, rooftop gardening, vertical gardening, urban parks and gardens, and space-efficient container gardening.',
  },
  {
    id: 10,
    kicker: '09 · Methodology',
    title: 'Sustainable Implementation Approach',
    speakerNotes:
      'This seven-stage workflow represents a proposed sustainable implementation approach—not a completed field trial—covering site identification, native species selection, soil and climate preparation, plantation, rainwater-fed drip irrigation, maintenance, and growth monitoring.',
  },
  {
    id: 11,
    kicker: '10 · Projections',
    title: 'Possible Project Outcomes',
    speakerNotes:
      'These points represent expected outcomes identified in the project report rather than measured experimental data: expanded green cover, cleaner local air, reduced heat exposure, improved pollinator and bird habitats, stronger community involvement, and lasting environmental sustainability.',
  },
  {
    id: 12,
    kicker: '11 · Constraints',
    title: 'Limitations and Challenges',
    speakerNotes:
      'Practical deployment faces six documented constraints: scarce urban land, higher initial setup expenses, ongoing pruning and care, seasonal water scarcity, variable soil and climatic conditions, and the need for sustained public participation.',
  },
  {
    id: 13,
    kicker: '12 · Roadmap',
    title: 'Sustainability and Future Scope',
    speakerNotes:
      'Future development pathways include scaling rooftop and vertical gardens, prioritizing resilient native species, integrating rainwater harvesting with drip irrigation, establishing green institutional campuses, and fostering community-led stewardship.',
  },
  {
    id: 14,
    kicker: '13 · Synthesis',
    title: 'Conclusion',
    speakerNotes:
      'Urban greening offers a practical, scalable pathway to restore ecological balance, cool dense neighborhoods, protect biodiversity, and make productive use of neglected urban spaces through shared civic responsibility.',
  },
  {
    id: 15,
    kicker: '14 · Closing',
    title: 'Thank You',
    speakerNotes:
      'Thank you to our project guide Prof. Shivaprasad H, the Department of Mechanical Engineering, and Maharaja Institute of Technology Thandavapura. We welcome your questions and feedback.',
  },
];

export const NEED_IMPORTANCE_ITEMS = [
  {
    num: '01',
    title: 'Reduction of Natural Vegetation',
    desc: 'Rapid expansion of buildings and paved roads steadily displaces natural soil and tree cover.',
  },
  {
    num: '02',
    title: 'Increasing Air Pollution',
    desc: 'Vehicular exhaust, construction dust, and industrial emissions degrade urban air quality.',
  },
  {
    num: '03',
    title: 'Rising Urban Temperatures',
    desc: 'Heat-absorbing concrete and asphalt intensify localized warming across dense settlements.',
  },
  {
    num: '04',
    title: 'Loss of Biodiversity',
    desc: 'Fragmented habitats reduce food and shelter for birds, bees, butterflies, and native flora.',
  },
  {
    num: '05',
    title: 'Lack of Recreational Green Spaces',
    desc: 'High-density neighborhoods often lack shaded parks for walking, rest, and outdoor activity.',
  },
  {
    num: '06',
    title: 'Environmental Degradation',
    desc: 'Increased stormwater runoff, soil erosion, and ecological imbalance weaken urban resilience.',
  },
];

export const ENVIRONMENTAL_BENEFITS = [
  {
    num: '01',
    title: 'Air Pollution Reduction',
    desc: 'Foliage traps suspended particulate matter and helps filter gaseous urban pollutants.',
    side: 'left' as const,
  },
  {
    num: '02',
    title: 'Carbon Dioxide Absorption',
    desc: 'Growing trees and shrubs sequester atmospheric CO₂ through ongoing photosynthesis.',
    side: 'left' as const,
  },
  {
    num: '03',
    title: 'Urban Heat Island Reduction',
    desc: 'Tree canopies provide direct shade while evapotranspiration naturally cools ambient air.',
    side: 'left' as const,
  },
  {
    num: '04',
    title: 'Rainwater Management',
    desc: 'Vegetated soil slows surface runoff, reducing waterlogging and aiding groundwater recharge.',
    side: 'right' as const,
  },
  {
    num: '05',
    title: 'Soil Erosion Control',
    desc: 'Root networks bind topsoil firmly, preventing wind and rainfall runoff degradation.',
    side: 'right' as const,
  },
  {
    num: '06',
    title: 'Biodiversity Conservation',
    desc: 'Native plants sustain pollinators, songbirds, and beneficial urban micro-ecosystems.',
    side: 'right' as const,
  },
];

export const LITERATURE_SURVEY_AREAS = [
  {
    num: '01',
    area: 'Urban Green Spaces',
    finding:
      'Planned parks, green corridors, and neighborhood plantations serve as essential ecological buffers that restore balance within densely built cities.',
  },
  {
    num: '02',
    area: 'Role of Trees in Reducing Air Pollution',
    finding:
      'Tree foliage intercepts airborne dust and particulate matter while absorbing carbon dioxide and releasing oxygen across high-traffic zones.',
  },
  {
    num: '03',
    area: 'Urban Greening and Temperature Reduction',
    finding:
      'Vegetated surfaces reflect less solar heat than bare concrete, lowering surface temperatures through shade and natural evaporative cooling.',
  },
  {
    num: '04',
    area: 'Rooftop and Vertical Gardening Systems',
    finding:
      'Terrace planters and modular vertical green walls enable meaningful vegetation growth even where ground-level land is scarce.',
  },
  {
    num: '05',
    area: 'Biodiversity and Sustainable Greening Practices',
    finding:
      'Selecting native plant species alongside rainwater harvesting and efficient irrigation strengthens long-term survival and pollinator habitats.',
  },
];

export const PROBLEM_STATEMENTS = [
  {
    num: '01',
    title: 'Reduction of Green Spaces',
    desc: 'Unplanned concrete expansion leaves minimal open ground for healthy urban plantations.',
  },
  {
    num: '02',
    title: 'Increasing Air Pollution',
    desc: 'Concentration of traffic and urban dust exposes residents to degraded ambient air.',
  },
  {
    num: '03',
    title: 'Increasing Urban Temperature',
    desc: 'Exposed rooftops and unshaded roadways retain heat and elevate microclimate temperatures.',
  },
  {
    num: '04',
    title: 'Loss of Biodiversity',
    desc: 'Replacement of native plants diminishes nesting sites and food sources for urban fauna.',
  },
  {
    num: '05',
    title: 'Improper Utilization of Urban Spaces',
    desc: 'Terraces, building facades, medians, and vacant plots remain barren instead of supporting greenery.',
  },
];

export const PROJECT_OBJECTIVES = [
  {
    num: '01',
    title: 'Increase Green Cover',
    desc: 'Expand vegetation across roadsides, institutional campuses, rooftops, and unused spaces.',
  },
  {
    num: '02',
    title: 'Improve Air Quality',
    desc: 'Leverage tree canopies and leafy plants to absorb CO₂ and trap particulate pollutants.',
  },
  {
    num: '03',
    title: 'Reduce Urban Temperature',
    desc: 'Mitigate heat buildup using shaded walkways, green roofs, and vegetated walls.',
  },
  {
    num: '04',
    title: 'Protect Biodiversity',
    desc: 'Cultivate native flora that restores habitats for birds, bees, and butterflies.',
  },
  {
    num: '05',
    title: 'Promote Sustainable Development',
    desc: 'Integrate water-efficient irrigation and civic participation into long-term urban growth.',
  },
];

export const IMPLEMENTATION_STEPS = [
  {
    step: '01',
    title: 'Site Identification',
    detail: 'Survey roadsides, terraces, walls, and vacant lots.',
  },
  {
    step: '02',
    title: 'Plant Selection',
    detail: 'Choose hardy native flora suited to local climate.',
  },
  {
    step: '03',
    title: 'Preparation',
    detail: 'Assess soil quality, drainage, and structural support.',
  },
  {
    step: '04',
    title: 'Plantation',
    detail: 'Plant saplings, beds, or modular wall panels properly.',
  },
  {
    step: '05',
    title: 'Irrigation',
    detail: 'Apply rainwater harvesting and drip irrigation.',
  },
  {
    step: '06',
    title: 'Maintenance',
    detail: 'Conduct regular watering, mulching, and pruning.',
  },
  {
    step: '07',
    title: 'Monitoring',
    detail: 'Track plant survival, canopy health, and civic care.',
  },
];

export const EXPECTED_OUTCOMES = [
  'Increased urban green cover across underutilized surfaces and public corridors.',
  'Contribution to better local air quality through natural particulate filtration.',
  'Reduced heat exposure in walkways and buildings via shade and vegetation.',
  'Improved habitats supporting birds, bees, butterflies, and urban biodiversity.',
  'Increased environmental awareness among students, residents, and institutions.',
  'Greater community participation in caring for shared neighborhood greenery.',
  'More sustainable, livable, and climate-resilient urban environments.',
];

export const LIMITATIONS_ITEMS = [
  {
    num: '01',
    title: 'Limited Availability of Space',
    desc: 'Dense built-up neighborhoods restrict open ground for traditional tree plantation.',
  },
  {
    num: '02',
    title: 'High Initial Installation Cost',
    desc: 'Rooftop waterproofing, vertical wall frames, and drip lines require upfront capital.',
  },
  {
    num: '03',
    title: 'Regular Maintenance Requirements',
    desc: 'Continuous pruning, weeding, nutrient care, and structural checks are essential.',
  },
  {
    num: '04',
    title: 'Water Availability',
    desc: 'Seasonal dry spells strain irrigation unless rainwater harvesting is integrated.',
  },
  {
    num: '05',
    title: 'Plant Growth & Climatic Conditions',
    desc: 'Heat stress, poor urban soil, and wind exposure can slow sapling establishment.',
  },
  {
    num: '06',
    title: 'Public Participation & Awareness',
    desc: 'Long-term survival depends on active local stewardship and civic responsibility.',
  },
];

export const FUTURE_SCOPE_ITEMS = [
  {
    title: 'Expansion of Rooftop & Vertical Gardens',
    desc: 'Scale terrace and facade greening across residential and commercial buildings.',
  },
  {
    title: 'Increased Use of Native Plant Species',
    desc: 'Prioritize drought-tolerant regional flora adapted to local soil and rainfall.',
  },
  {
    title: 'Rainwater Harvesting Integration',
    desc: 'Capture rooftop runoff in storage tanks to supply year-round garden irrigation.',
  },
  {
    title: 'Water-Efficient Drip Irrigation',
    desc: 'Deliver moisture directly to plant root zones to minimize evaporation losses.',
  },
  {
    title: 'Community-Led Plantation Activities',
    desc: 'Engage neighborhood groups in neighborhood planting drives and shared upkeep.',
  },
  {
    title: 'Green Campuses & Public Institutions',
    desc: 'Transform colleges, schools, and civic offices into living sustainability models.',
  },
  {
    title: 'Regular Monitoring & Maintenance',
    desc: 'Establish periodic audits to protect plant health and sustain long-term impact.',
  },
];
