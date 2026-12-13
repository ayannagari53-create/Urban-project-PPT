import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Factory,
  Flower2,
  HeartPulse,
  Leaf,
  MapPin,
  Sun,
  Trees,
  Users,
} from 'lucide-react';
import {
  ENVIRONMENTAL_BENEFITS,
  EXPECTED_OUTCOMES,
  FUTURE_SCOPE_ITEMS,
  IMPLEMENTATION_PRACTICES,
  IMPLEMENTATION_STEPS,
  INTRO_ELEMENTS,
  LIMITATIONS_ITEMS,
  LITERATURE_SURVEY_AREAS,
  NEED_IMPORTANCE_ITEMS,
  PROBLEM_STATEMENTS,
  PROJECT_INFO,
  PROJECT_OBJECTIVES,
  SLIDE_IMAGES,
  SLIDES_META,
} from '../data/slidesData';
import {
  BeforeAfterCityDiagram,
  EnvironmentalBenefitsDiagram,
  MethodIllustration,
  ObjectiveIllustration,
  OutcomeComparisonGraphic,
  ProblemUrbanCrossSection,
  SmartGreenCityDiagram,
} from './diagrams/SlideIllustrations';

const SLIDE_W = 1280;
const SLIDE_H = 720;

interface SlidePhotoProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

const SlidePhoto: React.FC<SlidePhotoProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'Environmental Photograph',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#143627] via-[#1B6B46] to-[#2B5D45] text-[#F8F7F2] p-6 ${className}`}
      >
        <Trees className="w-10 h-10 opacity-80 mb-2" />
        <span className="text-xs font-medium tracking-wide opacity-90 text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface SlideHeaderProps {
  slideNum: number;
  kicker: string;
  title: string;
  subtitle?: string;
}

const SlideHeader: React.FC<SlideHeaderProps> = ({ kicker, title, subtitle }) => (
  <header className="px-14 pt-9 pb-4 border-b border-[#143627]/12 flex items-end justify-between gap-6 shrink-0">
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B6B46] mb-1">
        {kicker}
      </p>
      <h2 className="font-display text-[30px] font-bold tracking-tight text-[#143627] leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[13.5px] text-[#45514C] mt-1 max-w-3xl leading-snug">{subtitle}</p>
      )}
    </div>
    <div className="text-right shrink-0 pb-0.5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#143627]/65">
        Urban Greening Projects
      </p>
      <p className="text-[11px] text-[#5C6862]">MIT Thandavapura · Mechanical Engg.</p>
    </div>
  </header>
);

const SlideFooter: React.FC<{ slideNum: number }> = ({ slideNum }) => (
  <footer className="px-14 py-3.5 border-t border-[#143627]/10 flex items-center justify-between text-[11px] text-[#5C6862] shrink-0 bg-[#F8F7F2]">
    <span>Societal Project Presentation · Academic Year {PROJECT_INFO.academicYear}</span>
    <span className="font-mono tabular-nums font-semibold text-[#143627]">
      {String(slideNum).padStart(2, '0')} / 15
    </span>
  </footer>
);

export const SlideCanvas: React.FC<{ slideNumber: number }> = ({ slideNumber }) => {
  const renderContent = () => {
    switch (slideNumber) {
      /* SLIDE 1: COVER PAGE */
      case 1:
        return (
          <div className="relative w-full h-full overflow-hidden bg-[#143627] text-[#F8F7F2] flex flex-col justify-between">
            <SlidePhoto
              src={SLIDE_IMAGES.cover}
              alt="Modern sustainable green city with trees, parks, and rooftop gardens"
              className="absolute inset-0 w-full h-full object-cover"
              fallbackLabel="Sustainable Green City"
            />
            {/* Measured deep forest green editorial scrim for crisp contrast */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(102deg, rgba(16, 44, 31, 0.94) 0%, rgba(16, 44, 31, 0.84) 56%, rgba(16, 44, 31, 0.48) 100%)',
              }}
            />

            {/* Top Institutional Banner */}
            <div className="relative z-10 px-14 pt-10 flex items-start justify-between border-b border-white/15 pb-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#A8DFBA] font-semibold">
                  Submitted to
                </p>
                <p className="text-[15px] font-semibold text-white mt-0.5">
                  {PROJECT_INFO.university}
                </p>
                <p className="text-[12.5px] text-[#D7ECE0] mt-0.5">
                  {PROJECT_INFO.degree} · {PROJECT_INFO.department}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[14px] font-display font-bold tracking-wide text-white">
                  {PROJECT_INFO.college}
                </p>
                <p className="text-[12.5px] text-[#A8DFBA] font-medium mt-0.5">
                  Academic Year {PROJECT_INFO.academicYear}
                </p>
              </div>
            </div>

            {/* Hero Title Centerpiece */}
            <div className="relative z-10 px-14 my-auto max-w-[790px]">
              <p className="text-[14px] font-semibold uppercase tracking-[0.22em] text-[#8AD3A2] mb-3">
                {PROJECT_INFO.subtitle}
              </p>
              <h1 className="font-display text-[56px] font-extrabold tracking-tight text-white leading-[1.06]">
                {PROJECT_INFO.title}
              </h1>
              <div className="w-24 h-1 bg-[#4D9E5B] mt-5 mb-5" />
              <p className="text-[16px] text-[#E4F0E9] leading-relaxed max-w-2xl">
                Integrating urban vegetation, roadside plantations, rooftop gardens, and vertical
                living systems to foster cooler, cleaner, and resilient cities.
              </p>
            </div>

            {/* Bottom Guide & Student Team Roster */}
            <div className="relative z-10 px-14 pb-9 pt-5 border-t border-white/15 bg-[#0F2A1E]/75 backdrop-blur-[2px] grid grid-cols-12 gap-8 items-start">
              <div className="col-span-4">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8AD3A2] font-semibold mb-1.5">
                  Project Guide
                </p>
                <p className="text-[17px] font-display font-bold text-white">
                  {PROJECT_INFO.guide.name}
                </p>
                <p className="text-[12.5px] text-[#D7ECE0] mt-0.5">
                  {PROJECT_INFO.guide.designation}
                </p>
                <p className="text-[12px] text-[#B7D6C4]">{PROJECT_INFO.guide.department}</p>
              </div>

              <div className="col-span-8">
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8AD3A2] font-semibold mb-2">
                  Submitted By
                </p>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                  {PROJECT_INFO.team.map((member, idx) => (
                    <div
                      key={member.usn}
                      className="flex items-center justify-between border-b border-white/15 pb-1.5"
                    >
                      <span className="text-[14px] font-medium text-white">
                        {idx + 1}. {member.name}
                      </span>
                      <span className="font-mono tabular-nums text-[13px] text-[#A8DFBA] font-semibold">
                        {member.usn}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      /* SLIDE 2: INTRODUCTION TO URBAN GREENING */
      case 2:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={2}
              kicker="01 · Introduction"
              title="Introduction to Urban Greening"
              subtitle="Systematic integration of living vegetation into built-up environments to counter rapid urbanization."
            />
            <div className="px-14 py-6 flex-1 min-h-0 grid grid-cols-12 gap-9 items-center">
              <div className="col-span-5 flex flex-col justify-between h-full py-2">
                <div className="bg-white border border-[#143627]/12 rounded-xl p-6">
                  <h3 className="font-display text-[17px] font-bold text-[#143627] mb-2.5">
                    What Are Urban Greening Projects?
                  </h3>
                  <p className="text-[14.5px] text-[#35403B] leading-relaxed">
                    Urban greening projects add plants, trees, and gardens to city spaces like
                    roads, rooftops, and walls. They make cities cooler, cleaner, and healthier to
                    live in.
                  </p>
                </div>

                <div className="mt-5 flex-1 flex flex-col justify-center">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B6B46] mb-3">
                    Core Elements of Urban Greening
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {INTRO_ELEMENTS.map((point, idx) => (
                      <div
                        key={point}
                        className="flex items-start gap-3.5 py-2 border-b border-[#143627]/8 last:border-none"
                      >
                        <span className="font-mono tabular-nums text-[12.5px] font-semibold text-[#1B6B46] mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="text-[14px] text-[#1E2623] font-medium leading-snug">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="col-span-7 h-full min-h-0 flex flex-col justify-center">
                <div className="bg-white border border-[#143627]/12 rounded-xl p-4 h-full min-h-0 max-h-[455px] flex flex-col">
                  <div className="flex-1 min-h-0">
                    <BeforeAfterCityDiagram />
                  </div>
                  <p className="text-[11.5px] text-[#5C6862] mt-2 text-center">
                    Conceptual transition from a concrete-dominated streetscape to a shaded,
                    multi-layered green urban corridor.
                  </p>
                </div>
              </div>
            </div>
            <SlideFooter slideNum={2} />
          </div>
        );

      /* SLIDE 3: NEED AND IMPORTANCE */
      case 3: {
        const icons = [Trees, Factory, Sun, Flower2, MapPin];
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={3}
              kicker="02 · Rationale"
              title="Need and Importance"
              subtitle="Five primary environmental and civic pressures driving the urgency for urban greening initiatives."
            />
            <div className="px-14 py-7 flex-1 min-h-0 flex flex-col justify-between gap-6">
              <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
                {NEED_IMPORTANCE_ITEMS.slice(0, 3).map((item, idx) => {
                  const Icon = icons[idx];
                  return (
                    <div
                      key={item.num}
                      className="bg-white border border-[#143627]/12 rounded-xl p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-11 h-11 rounded-lg bg-[#E9F4ED] flex items-center justify-center text-[#143627]">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono tabular-nums text-[22px] font-bold text-[#143627]/20">
                            {item.num}
                          </span>
                        </div>
                        <h3 className="font-display text-[17.5px] font-bold text-[#143627] leading-snug mb-2">
                          {item.title}
                        </h3>
                        <p className="text-[14px] text-[#45514C] leading-relaxed">{item.desc}</p>
                      </div>
                      <div className="pt-3 mt-3 border-t border-[#143627]/8 flex items-center justify-between text-[11px] font-medium text-[#1B6B46]">
                        <span>Urban Pressure Indicator</span>
                        <span className="font-mono tabular-nums">Priority {item.num}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-6 flex-1 min-h-0">
                {NEED_IMPORTANCE_ITEMS.slice(3, 5).map((item, idx) => {
                  const Icon = icons[idx + 3];
                  return (
                    <div
                      key={item.num}
                      className="bg-white border border-[#143627]/12 rounded-xl p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-11 h-11 rounded-lg bg-[#E9F4ED] flex items-center justify-center text-[#143627]">
                            <Icon className="w-5 h-5" />
                          </div>
                          <span className="font-mono tabular-nums text-[22px] font-bold text-[#143627]/20">
                            {item.num}
                          </span>
                        </div>
                        <h3 className="font-display text-[17.5px] font-bold text-[#143627] leading-snug mb-2">
                          {item.title}
                        </h3>
                        <p className="text-[14px] text-[#45514C] leading-relaxed">{item.desc}</p>
                      </div>
                      <div className="pt-3 mt-3 border-t border-[#143627]/8 flex items-center justify-between text-[11px] font-medium text-[#1B6B46]">
                        <span>Urban Pressure Indicator</span>
                        <span className="font-mono tabular-nums">Priority {item.num}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <SlideFooter slideNum={3} />
          </div>
        );
      }

      /* SLIDE 4: ENVIRONMENTAL BENEFITS */
      case 4: {
        const leftBenefits = ENVIRONMENTAL_BENEFITS.filter((b) => b.side === 'left');
        const rightBenefits = ENVIRONMENTAL_BENEFITS.filter((b) => b.side === 'right');
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={4}
              kicker="03 · Ecology"
              title="Environmental Benefits"
              subtitle="How urban trees and vegetation actively restore atmospheric, thermal, and ecological health."
            />
            <div className="px-14 py-6 flex-1 min-h-0 grid grid-cols-12 gap-7 items-center">
              {/* Left 2 Benefits */}
              <div className="col-span-4 flex flex-col gap-6">
                {leftBenefits.map((b) => (
                  <div
                    key={b.num}
                    className="bg-white border border-[#143627]/12 rounded-xl p-6 relative"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono tabular-nums text-[12.5px] font-bold text-[#1B6B46]">
                        {b.num}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#4D9E5B]" />
                    </div>
                    <h3 className="font-display text-[18px] font-bold text-[#143627] mb-2">
                      {b.title}
                    </h3>
                    <p className="text-[13.5px] text-[#45514C] leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>

              {/* Center Visual Ecosystem Diagram */}
              <div className="col-span-4 h-full min-h-0 max-h-[470px] bg-white border border-[#143627]/12 rounded-xl p-3 flex items-center justify-center">
                <EnvironmentalBenefitsDiagram />
              </div>

              {/* Right 2 Benefits */}
              <div className="col-span-4 flex flex-col gap-6">
                {rightBenefits.map((b) => (
                  <div
                    key={b.num}
                    className="bg-white border border-[#143627]/12 rounded-xl p-6 relative"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <ArrowRight className="w-4 h-4 text-[#4D9E5B] rotate-180" />
                      <span className="font-mono tabular-nums text-[12.5px] font-bold text-[#1B6B46]">
                        {b.num}
                      </span>
                    </div>
                    <h3 className="font-display text-[18px] font-bold text-[#143627] mb-2">
                      {b.title}
                    </h3>
                    <p className="text-[13.5px] text-[#45514C] leading-relaxed">{b.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <SlideFooter slideNum={4} />
          </div>
        );
      }

      /* SLIDE 5: SOCIAL AND HEALTH BENEFITS */
      case 5:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={5}
              kicker="04 · Community & Wellness"
              title="Social and Health Benefits"
              subtitle="Accessible urban green spaces strengthen physical vitality, mental calm, and neighborhood cohesion."
            />
            <div className="px-14 py-6 flex-1 min-h-0 grid grid-cols-12 gap-9 items-stretch">
              <div className="col-span-6 flex flex-col min-h-0">
                <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-[#143627]/12 bg-white relative">
                  <SlidePhoto
                    src={SLIDE_IMAGES.parkCommunity}
                    alt="Citizens walking, jogging, and relaxing in a shaded green urban park"
                    className="w-full h-full object-cover"
                    fallbackLabel="Urban Park Community Life"
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 p-5 text-white"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(16, 44, 31, 0.9) 0%, rgba(16, 44, 31, 0.45) 65%, transparent 100%)',
                    }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#A8DFBA] font-semibold">
                      Living Public Infrastructure
                    </p>
                    <p className="text-[14px] font-medium mt-0.5">
                      Shaded footpaths and neighborhood parks invite daily activity across all age
                      groups.
                    </p>
                  </div>
                </div>
              </div>

              <div className="col-span-6 flex flex-col justify-between py-1">
                <div className="bg-white border border-[#143627]/12 rounded-xl p-5">
                  <div className="flex items-center gap-2.5 mb-3">
                    <HeartPulse className="w-5 h-5 text-[#1B6B46]" />
                    <h3 className="font-display text-[16px] font-bold text-[#143627]">
                      Physical &amp; Mental Well-Being
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        title: 'Better Recreational Spaces',
                        text: 'Safe, clean outdoor settings for leisure and family gatherings.',
                      },
                      {
                        title: 'Walking & Exercise',
                        text: 'Green trails encourage daily walking, jogging, and active habits.',
                      },
                      {
                        title: 'Mental Well-Being',
                        text: 'Natural greenery fosters restorative calm amidst busy city life.',
                      },
                      {
                        title: 'Stress Reduction',
                        text: 'Visual contact with trees and quiet parks eases daily fatigue.',
                      },
                    ].map((item) => (
                      <div key={item.title} className="p-3 rounded-lg bg-[#F8F7F2]">
                        <p className="text-[13px] font-semibold text-[#143627]">{item.title}</p>
                        <p className="text-[12px] text-[#45514C] mt-1 leading-snug">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#143627] text-[#F8F7F2] rounded-xl p-5 mt-4">
                  <div className="flex items-center gap-2.5 mb-3">
                    <Users className="w-5 h-5 text-[#8AD3A2]" />
                    <h3 className="font-display text-[16px] font-bold text-white">
                      Civic Life &amp; Comfort
                    </h3>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      {
                        title: 'Community Interaction',
                        text: 'Shared parks strengthen social ties across neighborhoods.',
                      },
                      {
                        title: 'Environmental Awareness',
                        text: 'Visible greenery inspires civic ecological responsibility.',
                      },
                      {
                        title: 'Shaded Public Spaces',
                        text: 'Tree canopies create comfortable microclimates outdoors.',
                      },
                    ].map((item) => (
                      <div key={item.title} className="border-t border-white/20 pt-2.5">
                        <p className="text-[12.5px] font-semibold text-[#A8DFBA]">{item.title}</p>
                        <p className="text-[11.5px] text-[#E4F0E9] mt-1 leading-snug">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <SlideFooter slideNum={5} />
          </div>
        );

      /* SLIDE 6: LITERATURE SURVEY */
      case 6: {
        const surveyIcons = [Trees, Leaf, Sun, Building2, Flower2];
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={6}
              kicker="05 · Review of Study Themes"
              title="Literature Survey"
              subtitle="Synthesis of the five foundational research areas examined in the societal project report."
            />
            <div className="px-14 py-6 flex-1 min-h-0 flex flex-col justify-between gap-5">
              {/* Top Row: 3 Research Themes */}
              <div className="grid grid-cols-3 gap-6 flex-1">
                {LITERATURE_SURVEY_AREAS.slice(0, 3).map((item, idx) => {
                  const Icon = surveyIcons[idx];
                  return (
                    <div
                      key={item.num}
                      className="bg-white border border-[#143627]/12 rounded-xl p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-mono tabular-nums text-[12px] font-bold text-[#1B6B46]">
                            AREA {item.num}
                          </span>
                          <Icon className="w-5 h-5 text-[#143627]" />
                        </div>
                        <h3 className="font-display text-[17px] font-bold text-[#143627] leading-snug mb-2.5">
                          {item.area}
                        </h3>
                        <p className="text-[13.5px] text-[#3E4A44] leading-relaxed">{item.finding}</p>
                      </div>
                      <div className="pt-3 mt-4 border-t border-[#143627]/10 text-[11px] font-medium text-[#5C6862]">
                        Key thematic takeaway from project report
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Row: 2 Wide Research Themes */}
              <div className="grid grid-cols-2 gap-6 flex-1">
                {LITERATURE_SURVEY_AREAS.slice(3, 5).map((item, idx) => {
                  const Icon = surveyIcons[idx + 3];
                  return (
                    <div
                      key={item.num}
                      className="bg-white border border-[#143627]/12 rounded-xl p-6 flex items-start gap-5"
                    >
                      <div className="w-12 h-12 rounded-xl bg-[#143627] text-[#F8F7F2] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <p className="font-mono tabular-nums text-[11.5px] font-bold text-[#1B6B46] mb-1">
                          AREA {item.num}
                        </p>
                        <h3 className="font-display text-[17.5px] font-bold text-[#143627] leading-snug mb-2">
                          {item.area}
                        </h3>
                        <p className="text-[13.5px] text-[#3E4A44] leading-relaxed">
                          {item.finding}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <SlideFooter slideNum={6} />
          </div>
        );
      }

      /* SLIDE 7: PROBLEM STATEMENT */
      case 7:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={7}
              kicker="06 · Problem Identification"
              title="Problem Statement"
              subtitle="Critical environmental challenges observed across rapidly expanding concrete urban settlements."
            />
            <div className="px-14 py-5 flex-1 min-h-0 grid grid-cols-12 gap-8 items-stretch">
              <div className="col-span-6 h-full min-h-0 bg-white border border-[#143627]/12 rounded-xl p-4 flex flex-col">
                <div className="flex-1 min-h-0">
                  <ProblemUrbanCrossSection />
                </div>
                <p className="text-[11.5px] text-[#5C6862] text-center mt-2">
                  Cross-sectional view of rapid urbanization impacts: bare terraces, emissions, and
                  diminished tree cover.
                </p>
              </div>

              <div className="col-span-6 flex flex-col gap-3.5">
                {PROBLEM_STATEMENTS.map((prob) => (
                  <div
                    key={prob.num}
                    className="bg-white border border-[#143627]/12 rounded-xl px-5 py-4 flex items-start gap-4"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#143627] text-white font-mono tabular-nums text-[13px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {prob.num}
                    </div>
                    <div>
                      <h3 className="font-display text-[16px] font-bold text-[#143627]">
                        {prob.title}
                      </h3>
                      <p className="text-[13px] text-[#45514C] mt-0.5 leading-snug">{prob.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <SlideFooter slideNum={7} />
          </div>
        );

      /* SLIDE 8: OBJECTIVES OF THE PROJECT */
      case 8:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={8}
              kicker="07 · Project Goals"
              title="Objectives of the Project"
              subtitle="Five core ecological and societal goals guiding the Urban Greening Projects study."
            />
            <div className="px-14 py-8 flex-1 min-h-0 grid grid-cols-5 gap-5 items-stretch">
              {PROJECT_OBJECTIVES.map((obj, idx) => (
                <div
                  key={obj.num}
                  className="bg-white border border-[#143627]/12 rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-mono tabular-nums text-[13px] font-bold text-[#1B6B46]">
                        OBJ {obj.num}
                      </span>
                      <span className="w-2 h-2 rounded-sm bg-[#4D9E5B]" />
                    </div>
                    <div className="mb-4 rounded-lg overflow-hidden border border-[#143627]/8">
                      <ObjectiveIllustration index={idx} />
                    </div>
                    <h3 className="font-display text-[17px] font-bold text-[#143627] leading-snug mb-2.5">
                      {obj.title}
                    </h3>
                    <p className="text-[13px] text-[#45514C] leading-relaxed">{obj.desc}</p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-[#143627]/10 text-[11px] font-semibold text-[#1B6B46]">
                    Target Pillar {obj.num}
                  </div>
                </div>
              ))}
            </div>
            <SlideFooter slideNum={8} />
          </div>
        );

      /* SLIDE 9: URBAN GREENING METHODS */
      case 9:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={9}
              kicker="08 · Greening Techniques"
              title="Urban Greening Methods"
              subtitle="Complementary vegetative techniques adaptable to roadsides, rooftops, walls, parks, and compact spaces."
            />
            <div className="px-14 py-5 flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch">
              {/* Left Column: Methods A, D, E with architectural vignettes */}
              <div className="col-span-6 flex flex-col justify-between gap-4 min-h-0">
                {[
                  {
                    code: 'A',
                    title: 'Roadside Plantation',
                    desc: 'Planting suitable shade and pollution-tolerant trees along roads, medians, and public walkways.',
                    type: 'roadside' as const,
                  },
                  {
                    code: 'D',
                    title: 'Urban Parks and Gardens',
                    desc: 'Developing green public spaces with trees, lawns, and pathways for recreation and environmental relief.',
                    type: 'parks' as const,
                  },
                  {
                    code: 'E',
                    title: 'Container Gardening',
                    desc: 'Using modular pots, raised boxes, and planters to grow plants in areas with limited land availability.',
                    type: 'container' as const,
                  },
                ].map((method) => (
                  <div
                    key={method.code}
                    className="bg-white border border-[#143627]/12 rounded-xl p-4 flex items-center gap-5 flex-1 min-h-0"
                  >
                    <div className="w-[165px] h-[102px] rounded-lg overflow-hidden border border-[#143627]/10 shrink-0">
                      <MethodIllustration type={method.type} />
                    </div>
                    <div className="flex-1">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B6B46]">
                        Method {method.code}
                      </p>
                      <h3 className="font-display text-[17.5px] font-bold text-[#143627] mt-0.5 mb-1">
                        {method.title}
                      </h3>
                      <p className="text-[12.5px] text-[#45514C] leading-snug">{method.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Right Column: High-res Photo Spotlights for B (Rooftop) and C (Vertical) */}
              <div className="col-span-6 flex flex-col justify-between gap-4 min-h-0">
                <div className="flex-1 min-h-0 bg-white border border-[#143627]/12 rounded-xl overflow-hidden grid grid-cols-12">
                  <div className="col-span-7 relative h-full min-h-0">
                    <SlidePhoto
                      src={SLIDE_IMAGES.rooftopGarden}
                      alt="Rooftop garden with raised green beds atop an urban building"
                      className="w-full h-full object-cover"
                      fallbackLabel="Rooftop Gardening"
                    />
                  </div>
                  <div className="col-span-5 p-5 flex flex-col justify-center bg-white">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#1B6B46]">
                      Method B
                    </p>
                    <h3 className="font-display text-[18px] font-bold text-[#143627] mt-1 mb-2">
                      Rooftop Gardening
                    </h3>
                    <p className="text-[12.5px] text-[#45514C] leading-relaxed">
                      Utilizing building rooftops and terraces for growing shrubs, herbs, and
                      ornamental plants while insulating upper floors.
                    </p>
                  </div>
                </div>

                <div className="flex-1 min-h-0 bg-white border border-[#143627]/12 rounded-xl overflow-hidden grid grid-cols-12">
                  <div className="col-span-7 relative h-full min-h-0">
                    <SlidePhoto
                      src={SLIDE_IMAGES.verticalWall}
                      alt="Living vertical garden wall mounted on a modern building facade"
                      className="w-full h-full object-cover"
                      fallbackLabel="Vertical Gardening"
                    />
                  </div>
                  <div className="col-span-5 p-5 flex flex-col justify-center bg-[#143627] text-white">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#8AD3A2]">
                      Method C
                    </p>
                    <h3 className="font-display text-[18px] font-bold text-white mt-1 mb-2">
                      Vertical Gardening
                    </h3>
                    <p className="text-[12.5px] text-[#DCECE2] leading-relaxed">
                      Growing dense foliage on specially designed modular vertical structures and
                      building walls without requiring ground space.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <SlideFooter slideNum={9} />
          </div>
        );

      /* SLIDE 10: SUSTAINABLE IMPLEMENTATION APPROACH */
      case 10:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={10}
              kicker="09 · Proposed Methodology"
              title="Sustainable Implementation Approach"
              subtitle="A practical framework for planning, establishing, and sustaining urban greenery."
            />
            <div className="px-14 py-6 flex-1 min-h-0 flex flex-col justify-between gap-5">
              {/* Explicit Proposal Banner */}
              <div className="bg-[#E8F3EC] border border-[#1B6B46]/25 rounded-xl px-6 py-3.5 flex items-center">
                <span className="font-display text-[14px] font-bold uppercase tracking-[0.04em] text-[#143627]">
                  Proposed Implementation Framework
                </span>
              </div>

              {/* 5-Stage Workflow Timeline */}
              <div className="grid grid-cols-5 gap-4 flex-1 min-h-0 items-stretch">
                {IMPLEMENTATION_STEPS.map((st) => (
                  <div
                    key={st.step}
                    className="bg-white border border-[#143627]/15 rounded-xl p-5 flex flex-col justify-start"
                  >
                    <span className="inline-flex w-9 h-9 items-center justify-center font-mono tabular-nums text-[13px] font-bold rounded-lg bg-[#143627] text-white mb-4">
                      {st.step}
                    </span>
                    <h3 className="font-display text-[16.5px] font-bold text-[#143627] leading-snug mb-2">
                      {st.title}
                    </h3>
                    <p className="text-[13px] text-[#45514C] leading-relaxed">{st.detail}</p>
                  </div>
                ))}
              </div>

              {/* Key Implementation Practices */}
              <div className="bg-[#143627] text-white rounded-xl px-7 py-6">
                <p className="font-display text-[13.5px] font-bold uppercase tracking-[0.06em] text-white mb-4">
                  Key Implementation Practices
                </p>
                <div className="grid grid-cols-4 gap-6">
                  {IMPLEMENTATION_PRACTICES.map((practice) => (
                    <div key={practice} className="flex items-start gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#8AD3A2] mt-1.5 shrink-0" />
                      <span className="text-[13px] font-medium text-[#EDF5F0] leading-snug">
                        {practice}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <SlideFooter slideNum={10} />
          </div>
        );

      /* SLIDE 11: POSSIBLE PROJECT OUTCOMES */
      case 11:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={11}
              kicker="10 · Expected Outcomes"
              title="Possible Project Outcomes"
              subtitle="Projected environmental and community improvements from urban greening."
            />
            <div className="px-14 py-6 flex-1 min-h-0 flex flex-col justify-between gap-5">
              <div className="bg-[#E8F3EC] border border-[#1B6B46]/25 rounded-xl px-6 py-3.5 flex items-center">
                <span className="font-display text-[14px] font-bold uppercase tracking-[0.04em] text-[#143627]">
                  Expected Outcomes
                </span>
              </div>

              <div className="flex-1 min-h-0 grid grid-cols-12 gap-7 items-stretch">
                <div className="col-span-7 flex flex-col justify-between gap-3.5">
                  {EXPECTED_OUTCOMES.map((outcome) => (
                    <div
                      key={outcome.num}
                      className="flex-1 bg-white border border-[#143627]/12 rounded-xl px-5 py-3.5 flex items-center gap-4"
                    >
                      <span className="font-mono tabular-nums text-[13px] font-bold text-[#1B6B46] shrink-0">
                        {outcome.num}
                      </span>
                      <div>
                        <h3 className="font-display text-[15.5px] font-bold text-[#143627]">
                          {outcome.title}
                        </h3>
                        <p className="text-[12.5px] text-[#45514C] mt-0.5 leading-snug">
                          {outcome.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="col-span-5 h-full min-h-0 bg-white border border-[#143627]/12 rounded-xl p-5 flex items-center justify-center">
                  <OutcomeComparisonGraphic />
                </div>
              </div>
            </div>
            <SlideFooter slideNum={11} />
          </div>
        );

      /* SLIDE 12: LIMITATIONS AND CHALLENGES */
      case 12:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={12}
              kicker="11 · Constraints Analysis"
              title="Limitations and Challenges"
              subtitle="Four practical constraints to consider during implementation."
            />
            <div className="px-14 py-7 flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-6">
              {LIMITATIONS_ITEMS.map((item) => (
                <div
                  key={item.num}
                  className="bg-white border border-[#143627]/12 rounded-xl p-7 flex flex-col justify-between"
                >
                  <div>
                    <div className="inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-[#E9F4ED] font-mono tabular-nums text-[14px] font-bold text-[#143627] mb-5">
                      {item.num}
                    </div>
                    <h3 className="font-display text-[19px] font-bold text-[#143627] mb-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[#45514C] leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="pt-3 mt-4 border-t border-[#143627]/10 text-[12px] font-medium text-[#7A5440]">
                    Needs careful planning
                  </div>
                </div>
              ))}
            </div>
            <SlideFooter slideNum={12} />
          </div>
        );

      /* SLIDE 13: SUSTAINABILITY AND FUTURE SCOPE */
      case 13:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={13}
              kicker="12 · Future Directions"
              title="Sustainability and Future Scope"
              subtitle="Priority actions for expanding and maintaining urban green spaces."
            />
            <div className="px-14 py-6 flex-1 min-h-0 grid grid-cols-12 gap-8 items-stretch">
              <div className="col-span-5 h-full min-h-0 bg-white border border-[#143627]/12 rounded-xl p-5 flex items-center justify-center">
                <SmartGreenCityDiagram />
              </div>

              <div className="col-span-7 flex flex-col justify-between gap-4">
                {FUTURE_SCOPE_ITEMS.map((item) => (
                  <div
                    key={item.num}
                    className="flex-1 bg-white border border-[#143627]/12 rounded-xl px-6 py-4 flex items-center gap-4"
                  >
                    <span className="font-mono tabular-nums text-[13.5px] font-bold text-[#1B6B46] shrink-0">
                      {item.num}
                    </span>
                    <div>
                      <h3 className="font-display text-[16.5px] font-bold text-[#143627]">
                        {item.title}
                      </h3>
                      <p className="text-[13px] text-[#45514C] mt-0.5 leading-snug">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <SlideFooter slideNum={13} />
          </div>
        );

      /* SLIDE 14: CONCLUSION */
      case 14:
        return (
          <div className="w-full h-full bg-[#F8F7F2] flex flex-col justify-between">
            <SlideHeader
              slideNum={14}
              kicker="13 · Project Synthesis"
              title="Conclusion"
              subtitle="Urban greening provides an effective, practical pathway toward resilient and sustainable cities."
            />
            <div className="px-14 py-6 flex-1 min-h-0 grid grid-cols-12 gap-8 items-stretch">
              <div className="col-span-6 min-h-0 rounded-xl overflow-hidden border border-[#143627]/12 relative">
                <SlidePhoto
                  src={SLIDE_IMAGES.greenPanorama}
                  alt="Aerial view of a thriving green urban neighborhood with avenues and pocket parks"
                  className="w-full h-full object-cover"
                  fallbackLabel="Green Urban Panorama"
                />
                <div
                  className="absolute inset-x-0 bottom-0 p-6 text-white"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(16, 44, 31, 0.94) 0%, rgba(16, 44, 31, 0.55) 65%, transparent 100%)',
                  }}
                >
                  <p className="font-display text-[20px] font-bold text-white leading-snug">
                    “Greener Cities, Healthier Lives, Sustainable Future.”
                  </p>
                </div>
              </div>

              <div className="col-span-6 flex flex-col justify-center">
                <div className="bg-[#143627] text-white rounded-xl p-8 h-full flex flex-col justify-center">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#8AD3A2] mb-6">
                    Key Pillars Highlighted
                  </p>
                  <div className="grid grid-cols-2 gap-x-7 gap-y-6">
                    {[
                      'Increased urban vegetation cover',
                      'Cleaner, fresher urban surroundings',
                      'Natural microclimate cooling',
                      'Protection of urban biodiversity',
                      'Efficient use of available spaces',
                      'Sustainable water & resource management',
                      'Active public & community participation',
                    ].map((point) => (
                      <div key={point} className="flex items-start gap-3">
                        <Leaf className="w-4 h-4 text-[#8AD3A2] shrink-0 mt-1" />
                        <span className="text-[14.5px] text-[#EDF5F0] leading-snug">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <SlideFooter slideNum={14} />
          </div>
        );

      /* SLIDE 15: THANK YOU */
      case 15:
      default:
        return (
          <div className="relative w-full h-full overflow-hidden bg-[#143627] text-white flex flex-col justify-between">
            <SlidePhoto
              src={SLIDE_IMAGES.closingSkyline}
              alt="Sustainable green city skyline along a reflective riverfront at golden hour"
              className="absolute inset-0 w-full h-full object-cover"
              fallbackLabel="Sustainable City Horizon"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(120deg, rgba(15, 42, 30, 0.92) 0%, rgba(18, 52, 37, 0.82) 55%, rgba(15, 42, 30, 0.68) 100%)',
              }}
            />

            <div className="relative z-10 px-14 pt-10 flex items-center justify-between border-b border-white/15 pb-5">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#A8DFBA]">
                {PROJECT_INFO.title}
              </span>
              <span className="font-mono tabular-nums text-[12px] text-[#D7ECE0]">15 / 15</span>
            </div>

            <div className="relative z-10 px-14 my-auto max-w-4xl">
              <h1 className="font-display text-[68px] font-extrabold tracking-tight text-white leading-none">
                THANK YOU
              </h1>
              <div className="w-24 h-1 bg-[#4D9E5B] my-6" />
              <p className="text-[22px] font-display font-medium text-[#E4F0E9] leading-snug">
                “Let’s Build a Greener and More Sustainable Future Together.”
              </p>
            </div>

            <div className="relative z-10 px-14 pb-10 pt-6 border-t border-white/15 bg-[#0F2A1E]/75 backdrop-blur-[2px] flex items-end justify-between gap-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#8AD3A2] font-semibold mb-1.5">
                  Team Members
                </p>
                <p className="text-[15.5px] font-medium text-white">
                  Abdulsamad <span className="text-[#8AD3A2] mx-1.5">|</span> Harsha C Nayaka{' '}
                  <span className="text-[#8AD3A2] mx-1.5">|</span> Sagar C{' '}
                  <span className="text-[#8AD3A2] mx-1.5">|</span> Sohil B Desai
                </p>
              </div>
              <div className="text-right">
                <p className="text-[14px] font-display font-bold text-white">
                  {PROJECT_INFO.department}
                </p>
                <p className="text-[13px] text-[#C6E5D2] mt-0.5">
                  Maharaja Institute of Technology Thandavapura
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div
      className="relative overflow-hidden select-none bg-[#F8F7F2]"
      style={{ width: SLIDE_W, height: SLIDE_H }}
      aria-label={`Slide ${slideNumber}: ${SLIDES_META[slideNumber - 1]?.title}`}
    >
      {renderContent()}
    </div>
  );
};

interface ScaledSlideFrameProps {
  slideNumber: number;
  className?: string;
  fitParent?: boolean;
}

export const ScaledSlideFrame: React.FC<ScaledSlideFrameProps> = ({
  slideNumber,
  className = '',
  fitParent = false,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const s = Math.min(rect.width / SLIDE_W, rect.height / SLIDE_H);
        setScale(s);
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (fitParent) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full h-full flex items-center justify-center overflow-hidden ${className}`}
      >
        <div
          className="relative rounded-lg overflow-hidden shadow-2xl shrink-0"
          style={{
            width: SLIDE_W * scale,
            height: SLIDE_H * scale,
          }}
        >
          <div
            className="origin-top-left"
            style={{
              width: SLIDE_W,
              height: SLIDE_H,
              transform: `scale(${scale})`,
            }}
          >
            <SlideCanvas slideNumber={slideNumber} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full aspect-video overflow-hidden ${className}`}
    >
      <div
        className="absolute top-1/2 left-1/2 origin-center"
        style={{
          width: SLIDE_W,
          height: SLIDE_H,
          transform: `translate(-50%, -50%) scale(${scale})`,
        }}
      >
        <SlideCanvas slideNumber={slideNumber} />
      </div>
    </div>
  );
};
