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
      'Welcome to our societal project presentation on Urban Greening Projects, submitted to Visvesvaraya Technological University, Belagavi, by students of the Department of Mechanical Engineering at Maharaja Institute of Technology Thandavapura under the guidance of Prof. Shivaprasad H.',
  },
  {
    id: 2,
    kicker: '01 · Introduction',
    title: 'Introduction to Urban Greening',
    speakerNotes:
      'Urban greening projects add plants, trees, and gardens to city spaces like roads, rooftops, and walls, making cities cooler, cleaner, and healthier to live in.',
  },
  {
    id: 3,
    kicker: '02 · Rationale',
    title: 'Need and Importance',
    speakerNotes:
      'Rapid urban growth drives five primary environmental and civic pressures: reduction of natural vegetation, increasing air pollution, rising urban temperatures, loss of biodiversity, and lack of recreational green spaces.',
  },
  {
    id: 4,
    kicker: '03 · Ecology',
    title: 'Environmental Benefits',
    speakerNotes:
      'Urban vegetation acts as living ecological infrastructure: leaves capture dust and filter harmful gases, trees and shrubs absorb CO₂, canopy shade and evaporation cool surrounding air, and native plants support urban biodiversity.',
  },
  {
    id: 5,
    kicker: '04 · Community',
    title: 'Social and Health Benefits',
    speakerNotes:
      'Accessible urban green spaces encourage daily walking and exercise, lower mental stress, offer comfortable shaded areas for community interaction, and nurture environmental awareness among residents.',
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
      'This five-stage workflow represents a proposed implementation framework covering site identification, preparation, plantation, rainwater-fed drip irrigation, and ongoing maintenance.',
  },
  {
    id: 11,
    kicker: '10 · Projections',
    title: 'Possible Project Outcomes',
    speakerNotes:
      'These four expected outcomes summarize projected environmental and community benefits: more urban green cover, cleaner local air, reduced urban heat, and improved biodiversity.',
  },
  {
    id: 12,
    kicker: '11 · Constraints',
    title: 'Limitations and Challenges',
    speakerNotes:
      'Practical deployment faces four documented constraints: limited availability of space, high initial installation cost, seasonal water availability, and plant growth and climatic conditions.',
  },
  {
    id: 13,
    kicker: '12 · Roadmap',
    title: 'Sustainability and Future Scope',
    speakerNotes:
      'Priority future actions include expanding rooftop and vertical gardens, using more native plant species, integrating rainwater harvesting, and adopting water-efficient drip irrigation.',
  },
  {
    id: 14,
    kicker: '13 · Synthesis',
    title: 'Conclusion',
    speakerNotes:
      'Urban greening offers a practical pathway to expand vegetation, keep urban surroundings cleaner, provide natural cooling, protect biodiversity, and foster active community participation.',
  },
  {
    id: 15,
    kicker: '14 · Closing',
    title: 'Thank You',
    speakerNotes:
      'Thank you to our project guide Prof. Shivaprasad H, the Department of Mechanical Engineering, and Maharaja Institute of Technology Thandavapura. We welcome your questions and feedback.',
  },
];

export const INTRO_ELEMENTS = [
  'Increasing greenery across built urban environments',
  'Establishing tree plantations and urban public parks',
  'Developing rooftop gardens on building terraces',
  'Planting suitable shade trees along urban roadsides',
];

export const NEED_IMPORTANCE_ITEMS = [
  {
    num: '01',
    title: 'Reduction of Natural Vegetation',
    desc: 'Buildings and roads are replacing trees and soil in cities.',
  },
  {
    num: '02',
    title: 'Increasing Air Pollution',
    desc: 'Vehicle smoke, dust, and factory emissions make city air unhealthy.',
  },
  {
    num: '03',
    title: 'Rising Urban Temperatures',
    desc: 'Concrete and asphalt absorb heat and make cities hotter.',
  },
  {
    num: '04',
    title: 'Loss of Biodiversity',
    desc: 'Birds, bees, and butterflies lose their food and shelter.',
  },
  {
    num: '05',
    title: 'Lack of Recreational Green Spaces',
    desc: 'Crowded areas have few shaded parks for walking and rest.',
  },
];

export const ENVIRONMENTAL_BENEFITS = [
  {
    num: '01',
    title: 'Air Pollution Reduction',
    desc: 'Leaves trap dust and help filter harmful gases.',
    side: 'left' as const,
  },
  {
    num: '02',
    title: 'Carbon Dioxide Absorption',
    desc: 'Trees and shrubs absorb CO₂ through photosynthesis.',
    side: 'left' as const,
  },
  {
    num: '03',
    title: 'Urban Heat Island Reduction',
    desc: 'Tree shade and evaporation cool the surrounding air.',
    side: 'right' as const,
  },
  {
    num: '04',
    title: 'Biodiversity Conservation',
    desc: 'Native plants support pollinators, birds, and urban wildlife.',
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
    title: 'Preparation',
    detail: 'Assess soil quality, drainage, and structural support.',
  },
  {
    step: '03',
    title: 'Plantation',
    detail: 'Plant saplings, beds, or modular wall panels properly.',
  },
  {
    step: '04',
    title: 'Irrigation',
    detail: 'Use rainwater harvesting and drip irrigation.',
  },
  {
    step: '05',
    title: 'Maintenance',
    detail: 'Carry out watering, mulching, and pruning.',
  },
];

export const IMPLEMENTATION_PRACTICES = [
  'Assess site and soil conditions',
  'Choose suitable native species',
  'Use rainwater and drip irrigation',
  'Support care and community upkeep',
];

export const EXPECTED_OUTCOMES = [
  {
    num: '01',
    title: 'More Urban Green Cover',
    desc: 'Increase tree and plant cover across underused spaces and public corridors.',
  },
  {
    num: '02',
    title: 'Cleaner Local Air',
    desc: 'Leaves help trap dust and support better local air quality.',
  },
  {
    num: '03',
    title: 'Reduced Urban Heat',
    desc: 'Shade and vegetation reduce heat exposure in streets and buildings.',
  },
  {
    num: '04',
    title: 'Improved Biodiversity',
    desc: 'Green habitats support birds, bees, butterflies, and other urban wildlife.',
  },
];

export const LIMITATIONS_ITEMS = [
  {
    num: '01',
    title: 'Limited Availability of Space',
    desc: 'Dense neighbourhoods may have limited open ground for traditional tree planting.',
  },
  {
    num: '02',
    title: 'High Initial Installation Cost',
    desc: 'Rooftop waterproofing, vertical-wall frames, and drip lines require upfront investment.',
  },
  {
    num: '03',
    title: 'Water Availability',
    desc: 'Dry seasons can affect irrigation unless rainwater harvesting is included.',
  },
  {
    num: '04',
    title: 'Plant Growth & Climate',
    desc: 'Heat, poor urban soil, and wind exposure can slow plant establishment.',
  },
];

export const FUTURE_SCOPE_ITEMS = [
  {
    num: '01',
    title: 'Expand Rooftop & Vertical Gardens',
    desc: 'Add green roofs and living walls to suitable buildings.',
  },
  {
    num: '02',
    title: 'Use More Native Plant Species',
    desc: 'Choose drought-tolerant plants suited to local soil and rainfall.',
  },
  {
    num: '03',
    title: 'Integrate Rainwater Harvesting',
    desc: 'Collect and store rainwater for garden irrigation.',
  },
  {
    num: '04',
    title: 'Adopt Water-Efficient Drip Irrigation',
    desc: 'Deliver water directly to plant roots and reduce waste.',
  },
];
