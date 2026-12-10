import React from 'react';

/* Slide 2: Architectural Before & After Urban Greening Comparison */
export const BeforeAfterCityDiagram: React.FC = () => (
  <svg viewBox="0 0 600 420" className="w-full h-full" role="img" aria-label="Before and after urban greening comparison">
    <defs>
      <linearGradient id="beforeSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D7D2C8" />
        <stop offset="100%" stopColor="#EDE8DF" />
      </linearGradient>
      <linearGradient id="afterSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D4EDE0" />
        <stop offset="100%" stopColor="#F2F8F4" />
      </linearGradient>
      <linearGradient id="heatGlow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#C26A4A" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#C26A4A" stopOpacity="0.02" />
      </linearGradient>
    </defs>

    {/* Left Half: Before (Concrete Urban Environment) */}
    <g>
      <rect x="0" y="0" width="295" height="420" rx="12" fill="url(#beforeSky)" />
      <rect x="0" y="0" width="295" height="120" rx="12" fill="url(#heatGlow)" />
      {/* Sun / Heat indicator */}
      <circle cx="62" cy="64" r="24" fill="#D98359" opacity="0.85" />
      <circle cx="62" cy="64" r="34" fill="#D98359" opacity="0.2" />
      {/* Bare Concrete Buildings */}
      <rect x="24" y="138" width="70" height="186" fill="#8B8D8B" rx="2" />
      <rect x="104" y="102" width="84" height="222" fill="#737674" rx="2" />
      <rect x="198" y="156" width="76" height="168" fill="#959795" rx="2" />
      {/* Window grids */}
      {[155, 185, 215, 245, 275].map((y) => (
        <g key={`bw-${y}`} fill="#B6B8B6">
          <rect x="36" y={y} width="16" height="14" rx="1" />
          <rect x="64" y={y} width="16" height="14" rx="1" />
        </g>
      ))}
      {[120, 152, 184, 216, 248, 280].map((y) => (
        <g key={`bw2-${y}`} fill="#A2A4A2">
          <rect x="118" y={y} width="18" height="15" rx="1" />
          <rect x="152" y={y} width="18" height="15" rx="1" />
        </g>
      ))}
      {[172, 204, 236, 268].map((y) => (
        <g key={`bw3-${y}`} fill="#BFC1BF">
          <rect x="210" y={y} width="18" height="14" rx="1" />
          <rect x="240" y={y} width="18" height="14" rx="1" />
        </g>
      ))}
      {/* Asphalt road & bare sidewalk */}
      <rect x="0" y="324" width="295" height="96" fill="#5A5D5C" />
      <rect x="0" y="324" width="295" height="14" fill="#A5A6A3" />
      <line x1="20" y1="376" x2="72" y2="376" stroke="#CFCBC2" strokeWidth="4" strokeDasharray="18 14" />
      <line x1="110" y1="376" x2="265" y2="376" stroke="#CFCBC2" strokeWidth="4" strokeDasharray="18 14" />
      {/* Sparse exhaust / heat haze waves */}
      <path d="M50 306 Q62 292 50 278 T50 250" fill="none" stroke="#B66B4F" strokeWidth="2.5" opacity="0.65" />
      <path d="M168 306 Q180 292 168 278 T168 250" fill="none" stroke="#B66B4F" strokeWidth="2.5" opacity="0.65" />

      {/* Top label */}
      <rect x="18" y="16" width="128" height="28" rx="6" fill="#4A4E4D" />
      <text x="82" y="34" textAnchor="middle" fill="#F8F7F2" fontSize="11.5" fontWeight="600" fontFamily="Montserrat, sans-serif">
        BEFORE: CONCRETE
      </text>
      <text x="148" y="404" textAnchor="middle" fill="#EAE7DF" fontSize="11" fontFamily="Poppins, sans-serif">
        Bare surfaces · Heat retention · Minimal shade
      </text>
    </g>

    {/* Right Half: After (Green & Sustainable City) */}
    <g>
      <rect x="305" y="0" width="295" height="420" rx="12" fill="url(#afterSky)" />
      {/* Clean sun */}
      <circle cx="536" cy="58" r="20" fill="#F1C267" opacity="0.9" />
      {/* Sustainable Buildings with Rooftop & Vertical Gardens */}
      <rect x="328" y="138" width="72" height="186" fill="#EAECE6" stroke="#B8C7BE" strokeWidth="1.5" rx="2" />
      <rect x="412" y="102" width="84" height="222" fill="#F3F4EF" stroke="#B8C7BE" strokeWidth="1.5" rx="2" />
      <rect x="506" y="156" width="74" height="168" fill="#E3E8E1" stroke="#B8C7BE" strokeWidth="1.5" rx="2" />

      {/* Windows */}
      {[155, 185, 215, 245, 275].map((y) => (
        <g key={`aw-${y}`} fill="#79A390" opacity="0.55">
          <rect x="340" y={y} width="16" height="14" rx="1" />
          <rect x="368" y={y} width="16" height="14" rx="1" />
        </g>
      ))}
      {[120, 152, 184, 216, 248, 280].map((y) => (
        <g key={`aw2-${y}`} fill="#6C9985" opacity="0.55">
          <rect x="426" y={y} width="18" height="15" rx="1" />
          <rect x="460" y={y} width="18" height="15" rx="1" />
        </g>
      ))}
      {[172, 204, 236, 268].map((y) => (
        <g key={`aw3-${y}`} fill="#79A390" opacity="0.55">
          <rect x="518" y={y} width="18" height="14" rx="1" />
          <rect x="548" y={y} width="18" height="14" rx="1" />
        </g>
      ))}

      {/* Rooftop Gardens */}
      <rect x="326" y="128" width="76" height="12" rx="3" fill="#1B6B46" />
      <circle cx="342" cy="123" r="10" fill="#4D9E5B" />
      <circle cx="364" cy="120" r="13" fill="#1B6B46" />
      <circle cx="386" cy="124" r="9" fill="#63B46F" />

      <rect x="410" y="92" width="88" height="12" rx="3" fill="#143627" />
      <circle cx="430" cy="86" r="11" fill="#4D9E5B" />
      <circle cx="454" cy="82" r="14" fill="#1B6B46" />
      <circle cx="478" cy="87" r="10" fill="#63B46F" />

      <rect x="504" y="146" width="78" height="12" rx="3" fill="#1B6B46" />
      <circle cx="524" cy="140" r="9" fill="#4D9E5B" />
      <circle cx="546" cy="138" r="12" fill="#1B6B46" />
      <circle cx="566" cy="142" r="8" fill="#63B46F" />

      {/* Vertical Living Wall on center building */}
      <rect x="486" y="130" width="10" height="175" rx="3" fill="#1B6B46" />
      {[140, 165, 190, 215, 240, 265, 288].map((y) => (
        <circle key={`vw-${y}`} cx="491" cy={y} r="6.5" fill="#4D9E5B" />
      ))}

      {/* Green Park Strip & Permeable Sidewalk */}
      <rect x="305" y="324" width="295" height="96" fill="#2B4C3B" />
      <rect x="305" y="324" width="295" height="22" fill="#4D9E5B" />
      <rect x="305" y="346" width="295" height="10" fill="#D9DDD6" />
      <line x1="330" y1="378" x2="575" y2="378" stroke="#A6C7B5" strokeWidth="3.5" strokeDasharray="18 14" />

      {/* Roadside Trees */}
      {[345, 425, 515, 574].map((x, idx) => (
        <g key={`rt-${x}`}>
          <rect x={x - 3} y="294" width="6" height="36" fill="#634B35" rx="1" />
          <circle cx={x} cy="280" r={idx % 2 === 0 ? 22 : 19} fill="#143627" />
          <circle cx={x - 8} cy="285" r="13" fill="#1B6B46" />
          <circle cx={x + 8} cy="276" r="12" fill="#4D9E5B" />
        </g>
      ))}

      {/* Top label */}
      <rect x="323" y="16" width="160" height="28" rx="6" fill="#143627" />
      <text x="403" y="34" textAnchor="middle" fill="#F8F7F2" fontSize="11.5" fontWeight="600" fontFamily="Montserrat, sans-serif">
        AFTER: URBAN GREENING
      </text>
      <text x="452" y="404" textAnchor="middle" fill="#E4F2EA" fontSize="11" fontFamily="Poppins, sans-serif">
        Rooftop &amp; vertical flora · Shaded corridors
      </text>
    </g>

    {/* Center Divider & Arrow */}
    <circle cx="300" cy="210" r="18" fill="#143627" stroke="#F8F7F2" strokeWidth="3" />
    <path d="M294 210 H306 M302 205 L307 210 L302 215" fill="none" stroke="#F8F7F2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Slide 4: Central Tree & Canopy Ecosystem Infographic */
export const EnvironmentalBenefitsDiagram: React.FC = () => (
  <svg viewBox="0 0 420 470" className="w-full h-full" role="img" aria-label="How urban trees and vegetation improve the environment">
    <defs>
      <radialGradient id="canopyGlow" cx="50%" cy="42%" r="50%">
        <stop offset="0%" stopColor="#4D9E5B" stopOpacity="0.22" />
        <stop offset="100%" stopColor="#4D9E5B" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Ambient ecological halo */}
    <circle cx="210" cy="195" r="175" fill="url(#canopyGlow)" />
    <circle cx="210" cy="195" r="142" fill="none" stroke="#1B6B46" strokeWidth="1.2" strokeDasharray="5 5" opacity="0.35" />

    {/* Solar radiation arrows reflected/filtered by canopy */}
    <g stroke="#D98359" strokeWidth="2" strokeLinecap="round">
      <line x1="150" y1="22" x2="164" y2="54" />
      <path d="M158 51 L164 54 L166 47" fill="none" />
      <line x1="210" y1="14" x2="210" y2="48" />
      <path d="M205 42 L210 48 L215 42" fill="none" />
      <line x1="270" y1="22" x2="256" y2="54" />
      <path d="M254 47 L256 54 L262 51" fill="none" />
    </g>
    <text x="210" y="10" textAnchor="middle" fill="#634B35" fontSize="10" fontWeight="600" fontFamily="Montserrat, sans-serif">
      SOLAR HEAT &amp; CO₂ INTERCEPTION
    </text>

    {/* Soil and Root Profile */}
    <rect x="44" y="346" width="332" height="86" rx="12" fill="#EAE4D8" stroke="#C9BFA9" strokeWidth="1.5" />
    <rect x="44" y="346" width="332" height="16" rx="4" fill="#4D9E5B" opacity="0.8" />

    {/* Root network */}
    <g stroke="#5D4632" fill="none" strokeLinecap="round">
      <path d="M210 346 C206 372 178 390 132 406" strokeWidth="4.5" />
      <path d="M210 346 C214 374 242 392 288 408" strokeWidth="4.5" />
      <path d="M210 346 C200 380 188 402 172 420" strokeWidth="3" />
      <path d="M210 346 C222 380 232 402 252 420" strokeWidth="3" />
      <path d="M168 386 C148 394 128 394 112 390" strokeWidth="2" />
      <path d="M254 388 C272 396 292 396 310 392" strokeWidth="2" />
    </g>

    {/* Rainwater infiltration droplets */}
    <g fill="#2F7F9E" opacity="0.85">
      <path d="M90 310 Q95 322 90 328 Q85 322 90 310 Z" />
      <path d="M114 322 Q119 334 114 340 Q109 334 114 322 Z" />
      <path d="M306 322 Q311 334 306 340 Q301 334 306 322 Z" />
      <path d="M330 310 Q335 322 330 328 Q325 322 330 310 Z" />
    </g>

    {/* Trunk and primary branches */}
    <path d="M196 348 L200 226 L220 226 L224 348 Z" fill="#5D4632" />
    <path d="M206 250 L158 198" stroke="#5D4632" strokeWidth="8" strokeLinecap="round" />
    <path d="M214 244 L262 194" stroke="#5D4632" strokeWidth="8" strokeLinecap="round" />

    {/* Layered Tree Canopy */}
    <circle cx="145" cy="186" r="56" fill="#1B6B46" />
    <circle cx="275" cy="186" r="56" fill="#1B6B46" />
    <circle cx="210" cy="126" r="64" fill="#143627" />
    <circle cx="172" cy="166" r="46" fill="#2A7D54" />
    <circle cx="248" cy="164" r="46" fill="#4D9E5B" />
    <circle cx="210" cy="178" r="48" fill="#1F6F49" />

    {/* Pollinators / Birds silhouettes */}
    <path d="M292 126 Q298 120 304 126 Q310 120 316 126" fill="none" stroke="#143627" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="104" cy="138" r="4" fill="#E3B34C" />
    <circle cx="109" cy="135" r="3" fill="#143627" />

    {/* Directional Callout Arrows & Badges inside SVG */}
    <g fontFamily="Poppins, sans-serif" fontSize="10.5" fontWeight="600">
      <rect x="14" y="88" width="112" height="24" rx="5" fill="#143627" />
      <text x="70" y="104" textAnchor="middle" fill="#F8F7F2">O₂ Release &amp; Cool Air</text>

      <rect x="294" y="88" width="112" height="24" rx="5" fill="#143627" />
      <text x="350" y="104" textAnchor="middle" fill="#F8F7F2">PM &amp; Dust Capture</text>

      <rect x="128" y="256" width="164" height="24" rx="5" fill="#F8F7F2" stroke="#1B6B46" strokeWidth="1.2" />
      <text x="210" y="272" textAnchor="middle" fill="#143627">Shaded Microclimate</text>

      <text x="210" y="452" textAnchor="middle" fill="#5D4632" fontSize="10.5" fontWeight="600" fontFamily="Montserrat, sans-serif">
        ROOT SOIL STABILIZATION &amp; STORMWATER PERCOLATION
      </text>
    </g>
  </svg>
);

/* Slide 7: Urban Environmental Challenge Cross-Section */
export const ProblemUrbanCrossSection: React.FC = () => (
  <svg viewBox="0 0 480 430" className="w-full h-full" role="img" aria-label="Urban environmental challenges illustration">
    <defs>
      <linearGradient id="smogSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#DDD6CA" />
        <stop offset="100%" stopColor="#F2EEE6" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="480" height="430" rx="14" fill="url(#smogSky)" />

    {/* Heat & Emissions Layers */}
    <circle cx="395" cy="68" r="32" fill="#D57B52" opacity="0.8" />
    <circle cx="395" cy="68" r="46" fill="#D57B52" opacity="0.18" />
    <text x="395" y="130" textAnchor="middle" fill="#9A4829" fontSize="10.5" fontWeight="700" fontFamily="Montserrat, sans-serif">
      ELEVATED HEAT
    </text>

    {/* Dense Concrete Blocks */}
    <rect x="28" y="138" width="84" height="198" fill="#7D8280" rx="3" />
    <rect x="128" y="96" width="102" height="240" fill="#676B69" rx="3" />
    <rect x="246" y="156" width="90" height="180" fill="#8B8F8D" rx="3" />
    <rect x="352" y="184" width="96" height="152" fill="#767A78" rx="3" />

    {/* Unutilized Flat Rooftops callout */}
    <line x1="179" y1="92" x2="179" y2="54" stroke="#1E2623" strokeWidth="1.5" strokeDasharray="3 3" />
    <rect x="78" y="28" width="202" height="26" rx="5" fill="#1E2623" />
    <text x="179" y="45" textAnchor="middle" fill="#F8F7F2" fontSize="10.5" fontWeight="600" fontFamily="Poppins, sans-serif">
      Unutilized Bare Concrete Rooftops
    </text>

    {/* Windows */}
    {[158, 190, 222, 254, 286].map((y) => (
      <g key={`p1-${y}`} fill="#A8ACAA">
        <rect x="42" y={y} width="20" height="16" rx="1" />
        <rect x="76" y={y} width="20" height="16" rx="1" />
      </g>
    ))}
    {[118, 152, 186, 220, 254, 288].map((y) => (
      <g key={`p2-${y}`} fill="#929694">
        <rect x="144" y={y} width="26" height="18" rx="1" />
        <rect x="188" y={y} width="26" height="18" rx="1" />
      </g>
    ))}
    {[176, 210, 244, 278].map((y) => (
      <g key={`p3-${y}`} fill="#B2B6B4">
        <rect x="262" y={y} width="22" height="16" rx="1" />
        <rect x="298" y={y} width="22" height="16" rx="1" />
      </g>
    ))}

    {/* Road & Exhaust Plumes */}
    <rect x="0" y="336" width="480" height="94" fill="#474A49" />
    <rect x="0" y="336" width="480" height="12" fill="#9E9F9B" />
    <line x1="20" y1="382" x2="460" y2="382" stroke="#C5C2B8" strokeWidth="3.5" strokeDasharray="20 14" />

    {/* Simple vehicles emitting pollution */}
    <rect x="70" y="356" width="56" height="20" rx="5" fill="#B55B40" />
    <circle cx="84" cy="378" r="6" fill="#232625" />
    <circle cx="112" cy="378" r="6" fill="#232625" />
    <circle cx="54" cy="356" r="9" fill="#8C8B87" opacity="0.55" />
    <circle cx="40" cy="342" r="12" fill="#8C8B87" opacity="0.4" />

    <rect x="284" y="354" width="68" height="22" rx="5" fill="#5D6462" />
    <circle cx="300" cy="378" r="6" fill="#232625" />
    <circle cx="336" cy="378" r="6" fill="#232625" />
    <circle cx="268" cy="354" r="10" fill="#8C8B87" opacity="0.55" />
    <circle cx="252" cy="338" r="13" fill="#8C8B87" opacity="0.4" />

    {/* Lone stressed tree stump / minimal greenery */}
    <rect x="398" y="314" width="7" height="22" fill="#6E5742" />
    <circle cx="401" cy="306" r="11" fill="#8E9C78" opacity="0.8" />

    {/* Bottom diagnostic bar */}
    <text x="240" y="414" textAnchor="middle" fill="#EAE7DF" fontSize="11" fontWeight="500" fontFamily="Poppins, sans-serif">
      High Impervious Surface · Vehicular Emissions · Fragmented Habitat
    </text>
  </svg>
);

/* Slide 11: Expected Outcomes Before & After Comparison */
export const OutcomeComparisonGraphic: React.FC = () => (
  <svg viewBox="0 0 560 360" className="w-full h-full" role="img" aria-label="Expected urban landscape transformation">
    {/* Left Panel: Baseline */}
    <rect x="0" y="0" width="272" height="360" rx="12" fill="#E8E4DA" />
    <rect x="16" y="16" width="136" height="24" rx="5" fill="#5C5F5D" />
    <text x="84" y="32" textAnchor="middle" fill="#F8F7F2" fontSize="10" fontWeight="700" fontFamily="Montserrat, sans-serif">
      UNGREENED BASELINE
    </text>

    <rect x="28" y="110" width="90" height="170" fill="#929593" rx="2" />
    <rect x="132" y="84" width="110" height="196" fill="#7D807E" rx="2" />
    <rect x="0" y="280" width="272" height="80" fill="#585B5A" />
    <rect x="0" y="280" width="272" height="10" fill="#A8AAA7" />

    <text x="136" y="316" textAnchor="middle" fill="#EAE7DF" fontSize="11" fontWeight="600" fontFamily="Poppins, sans-serif">
      Exposed surfaces &amp; higher glare
    </text>
    <text x="136" y="336" textAnchor="middle" fill="#CFCBC2" fontSize="10" fontFamily="Poppins, sans-serif">
      Limited shelter for wildlife
    </text>

    {/* Right Panel: Expected Outcome */}
    <rect x="288" y="0" width="272" height="360" rx="12" fill="#E1F0E7" />
    <rect x="304" y="16" width="154" height="24" rx="5" fill="#143627" />
    <text x="381" y="32" textAnchor="middle" fill="#F8F7F2" fontSize="10" fontWeight="700" fontFamily="Montserrat, sans-serif">
      EXPECTED OUTCOME
    </text>

    <rect x="316" y="110" width="90" height="170" fill="#F4F5F0" stroke="#B6C8BD" strokeWidth="1.5" rx="2" />
    <rect x="420" y="84" width="110" height="196" fill="#EBF0EC" stroke="#B6C8BD" strokeWidth="1.5" rx="2" />

    {/* Rooftop planters */}
    <rect x="314" y="100" width="94" height="10" rx="2" fill="#1B6B46" />
    <circle cx="336" cy="95" r="9" fill="#4D9E5B" />
    <circle cx="362" cy="92" r="11" fill="#1B6B46" />
    <circle cx="388" cy="96" r="8" fill="#4D9E5B" />

    <rect x="418" y="74" width="114" height="10" rx="2" fill="#143627" />
    <circle cx="442" cy="69" r="10" fill="#4D9E5B" />
    <circle cx="472" cy="65" r="13" fill="#1B6B46" />
    <circle cx="504" cy="70" r="9" fill="#63B46F" />

    {/* Shaded street & pollinators */}
    <rect x="288" y="280" width="272" height="80" fill="#1E3F30" />
    <rect x="288" y="280" width="272" height="16" fill="#4D9E5B" />
    {[330, 412, 505].map((x) => (
      <g key={`ot-${x}`}>
        <rect x={x - 3} y="246" width="6" height="36" fill="#5D4632" />
        <circle cx={x} cy="232" r="22" fill="#143627" />
        <circle cx={x + 8} cy="228" r="14" fill="#4D9E5B" />
      </g>
    ))}
    <path d="M462 152 Q468 146 474 152 Q480 146 486 152" fill="none" stroke="#143627" strokeWidth="2" strokeLinecap="round" />

    <text x="424" y="318" textAnchor="middle" fill="#F8F7F2" fontSize="11" fontWeight="600" fontFamily="Poppins, sans-serif">
      Cooler shaded corridors &amp; cleaner air
    </text>
    <text x="424" y="338" textAnchor="middle" fill="#BEE0CC" fontSize="10" fontFamily="Poppins, sans-serif">
      Active bird &amp; pollinator habitats
    </text>

    {/* Center transformation badge */}
    <circle cx="280" cy="180" r="18" fill="#143627" stroke="#F8F7F2" strokeWidth="3" />
    <path d="M274 180 H286 M282 175 L287 180 L282 185" fill="none" stroke="#F8F7F2" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Slide 13: Sustainable Smart-City Green Infrastructure Diagram */
export const SmartGreenCityDiagram: React.FC = () => (
  <svg viewBox="0 0 500 420" className="w-full h-full" role="img" aria-label="Sustainable green urban infrastructure diagram">
    <defs>
      <linearGradient id="ecoSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#D8EFE3" />
        <stop offset="100%" stopColor="#F5FAF7" />
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="500" height="420" rx="14" fill="url(#ecoSky)" />

    {/* Campus / Civic Buildings */}
    <rect x="38" y="134" width="128" height="196" rx="4" fill="#F4F5EF" stroke="#B6C8BD" strokeWidth="1.5" />
    <rect x="190" y="96" width="142" height="234" rx="4" fill="#EAECE4" stroke="#B6C8BD" strokeWidth="1.5" />
    <rect x="356" y="152" width="110" height="178" rx="4" fill="#F4F5EF" stroke="#B6C8BD" strokeWidth="1.5" />

    {/* Rooftop Garden & Rainwater Harvesting Tank */}
    <rect x="36" y="122" width="132" height="12" rx="3" fill="#1B6B46" />
    <circle cx="62" cy="116" r="11" fill="#4D9E5B" />
    <circle cx="94" cy="112" r="14" fill="#143627" />
    <circle cx="128" cy="116" r="10" fill="#4D9E5B" />

    {/* Rooftop solar + terrace garden on center building */}
    <rect x="188" y="84" width="146" height="12" rx="3" fill="#143627" />
    <circle cx="218" cy="78" r="12" fill="#4D9E5B" />
    <circle cx="250" cy="74" r="15" fill="#1B6B46" />
    <polygon points="282,82 322,82 316,66 288,66" fill="#2B5278" />

    {/* Vertical Green Wall */}
    <rect x="316" y="114" width="16" height="198" rx="4" fill="#1B6B46" />
    {[126, 152, 178, 204, 230, 256, 282].map((y) => (
      <circle key={`sg-${y}`} cx="324" cy={y} r="7" fill="#63B46F" />
    ))}

    {/* Rainwater Cistern & Drip Line */}
    <rect x="166" y="274" width="24" height="56" rx="4" fill="#2F7F9E" />
    <path d="M166 288 H190 M166 306 H190" stroke="#A6DCEB" strokeWidth="1.5" />
    <path d="M178 134 V274" stroke="#2F7F9E" strokeWidth="2.5" strokeDasharray="4 3" />
    {/* Drip line to ground vegetation */}
    <path d="M190 322 H430" stroke="#2F7F9E" strokeWidth="2.5" strokeDasharray="6 4" />
    {[220, 270, 350, 410].map((x) => (
      <circle key={`dr-${x}`} cx={x} cy="322" r="3" fill="#2F7F9E" />
    ))}

    {/* Green Campus Park & Permeable Ground */}
    <rect x="0" y="330" width="500" height="90" fill="#143627" />
    <rect x="0" y="330" width="500" height="20" fill="#4D9E5B" />

    {/* Native Avenue Trees */}
    {[80, 386, 444].map((x) => (
      <g key={`nt-${x}`}>
        <rect x={x - 3} y="294" width="6" height="40" fill="#5D4632" />
        <circle cx={x} cy="280" r="22" fill="#143627" />
        <circle cx={x + 8} cy="276" r="14" fill="#4D9E5B" />
      </g>
    ))}

    {/* Clean Diagram Labels */}
    <g fontFamily="Poppins, sans-serif" fontSize="9.5" fontWeight="600">
      <rect x="20" y="36" width="128" height="22" rx="4" fill="#143627" />
      <text x="84" y="51" textAnchor="middle" fill="#F8F7F2">Rooftop Gardens</text>

      <rect x="344" y="36" width="136" height="22" rx="4" fill="#1B6B46" />
      <text x="412" y="51" textAnchor="middle" fill="#F8F7F2">Vertical Living Walls</text>

      <rect x="194" y="370" width="152" height="24" rx="4" fill="#2F7F9E" />
      <text x="270" y="386" textAnchor="middle" fill="#F8F7F2">Rainwater + Drip Irrigation</text>
    </g>
  </svg>
);

/* Slide 9 Architectural Method Illustrations (A: Roadside, D: Urban Parks, E: Container) */
export const MethodIllustration: React.FC<{ type: 'roadside' | 'parks' | 'container' }> = ({ type }) => {
  if (type === 'roadside') {
    return (
      <svg viewBox="0 0 180 110" className="w-full h-full" role="img" aria-label="Roadside plantation illustration">
        <rect width="180" height="110" rx="8" fill="#E3F0E7" />
        <rect x="0" y="74" width="180" height="36" fill="#4A524E" />
        <rect x="0" y="70" width="180" height="8" fill="#4D9E5B" />
        <line x1="12" y1="93" x2="168" y2="93" stroke="#D5DBD6" strokeWidth="2.5" strokeDasharray="12 10" />
        {[34, 90, 146].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="46" width="6" height="26" fill="#5D4632" />
            <circle cx={x} cy="36" r="18" fill="#143627" />
            <circle cx={x + 7} cy="32" r="11" fill="#4D9E5B" />
          </g>
        ))}
      </svg>
    );
  }
  if (type === 'parks') {
    return (
      <svg viewBox="0 0 180 110" className="w-full h-full" role="img" aria-label="Urban parks and gardens illustration">
        <rect width="180" height="110" rx="8" fill="#E5F2EA" />
        <path d="M0 78 Q90 62 180 78 L180 110 L0 110 Z" fill="#4D9E5B" />
        <path d="M40 110 Q85 88 128 74" fill="none" stroke="#EAE4D7" strokeWidth="14" strokeLinecap="round" />
        <rect x="96" y="74" width="26" height="6" rx="1" fill="#6D4F37" />
        <rect x="100" y="80" width="3" height="6" fill="#473425" />
        <rect x="115" y="80" width="3" height="6" fill="#473425" />
        <circle cx="44" cy="44" r="20" fill="#143627" />
        <rect x="41" y="58" width="6" height="22" fill="#5D4632" />
        <circle cx="144" cy="48" r="17" fill="#1B6B46" />
        <rect x="141" y="60" width="5" height="18" fill="#5D4632" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 110" className="w-full h-full" role="img" aria-label="Container gardening illustration">
      <rect width="180" height="110" rx="8" fill="#EFF3EC" />
      <rect x="0" y="86" width="180" height="24" fill="#D5D2C7" />
      {/* Three modular planters */}
      <polygon points="24,62 56,62 52,86 28,86" fill="#9E5B3E" />
      <circle cx="40" cy="46" r="14" fill="#1B6B46" />
      <circle cx="33" cy="52" r="9" fill="#4D9E5B" />

      <rect x="70" y="54" width="42" height="32" rx="3" fill="#49544E" />
      <circle cx="84" cy="42" r="12" fill="#143627" />
      <circle cx="98" cy="40" r="13" fill="#4D9E5B" />

      <polygon points="126,64 156,64 152,86 130,86" fill="#8C533B" />
      <circle cx="141" cy="48" r="13" fill="#1B6B46" />
      <circle cx="148" cy="54" r="8" fill="#63B46F" />
    </svg>
  );
};

/* Slide 8 Distinct Environmental Illustrations */
export const ObjectiveIllustration: React.FC<{ index: number }> = ({ index }) => {
  switch (index) {
    case 0: // Increase Green Cover
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <rect width="120" height="72" rx="6" fill="#E6F2EA" />
          <rect x="0" y="54" width="120" height="18" fill="#4D9E5B" rx="3" />
          {[28, 60, 92].map((x) => (
            <g key={x}>
              <rect x={x - 2} y="38" width="4" height="18" fill="#5D4632" />
              <circle cx={x} cy="30" r="13" fill="#143627" />
              <circle cx={x + 5} cy="28" r="8" fill="#4D9E5B" />
            </g>
          ))}
        </svg>
      );
    case 1: // Improve Air Quality
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <rect width="120" height="72" rx="6" fill="#E8F3EE" />
          <path d="M18 26 Q38 18 58 26 T98 26" fill="none" stroke="#2F7F9E" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M22 42 Q42 34 62 42 T102 42" fill="none" stroke="#4D9E5B" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="60" cy="56" r="10" fill="#1B6B46" />
          <circle cx="52" cy="58" r="7" fill="#4D9E5B" />
          <circle cx="68" cy="58" r="7" fill="#143627" />
        </svg>
      );
    case 2: // Reduce Urban Temperature
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <rect width="120" height="72" rx="6" fill="#EEF4EA" />
          <circle cx="88" cy="22" r="10" fill="#E39D56" />
          <rect x="28" y="18" width="12" height="40" rx="6" fill="#FFFFFF" stroke="#143627" strokeWidth="2" />
          <rect x="31" y="34" width="6" height="20" rx="3" fill="#1B6B46" />
          <path d="M50 34 L58 42 L66 34" fill="none" stroke="#1B6B46" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="58" y1="22" x2="58" y2="42" stroke="#1B6B46" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 3: // Protect Biodiversity
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <rect width="120" height="72" rx="6" fill="#E6F2EA" />
          <path d="M22 60 Q60 30 98 60" fill="none" stroke="#1B6B46" strokeWidth="3" />
          <circle cx="46" cy="30" r="8" fill="#E3B34C" opacity="0.85" />
          <circle cx="56" cy="26" r="6" fill="#143627" />
          <path d="M74 26 Q80 20 86 26 Q92 20 98 26" fill="none" stroke="#143627" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="60" cy="52" r="12" fill="#4D9E5B" />
        </svg>
      );
    default: // Promote Sustainable Development
      return (
        <svg viewBox="0 0 120 72" className="w-full h-16" aria-hidden="true">
          <rect width="120" height="72" rx="6" fill="#E7F2EC" />
          <rect x="26" y="28" width="28" height="32" fill="#FFFFFF" stroke="#1B6B46" strokeWidth="1.5" />
          <rect x="24" y="23" width="32" height="6" rx="2" fill="#1B6B46" />
          <rect x="66" y="20" width="28" height="40" fill="#FFFFFF" stroke="#143627" strokeWidth="1.5" />
          <rect x="64" y="15" width="32" height="6" rx="2" fill="#143627" />
          <path d="M40 60 H84" stroke="#4D9E5B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
  }
};
