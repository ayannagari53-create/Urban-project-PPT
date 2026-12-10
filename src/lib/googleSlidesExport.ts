import {
  ENVIRONMENTAL_BENEFITS,
  EXPECTED_OUTCOMES,
  FUTURE_SCOPE_ITEMS,
  IMPLEMENTATION_STEPS,
  LIMITATIONS_ITEMS,
  LITERATURE_SURVEY_AREAS,
  NEED_IMPORTANCE_ITEMS,
  PROBLEM_STATEMENTS,
  PROJECT_INFO,
  PROJECT_OBJECTIVES,
  SLIDES_META,
} from '../data/slidesData';

interface RgbColor {
  red: number;
  green: number;
  blue: number;
}

const hexToRgb = (hex: string): RgbColor => {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) / 255;
  const g = parseInt(clean.slice(2, 4), 16) / 255;
  const b = parseInt(clean.slice(4, 6), 16) / 255;
  return { red: r, green: g, blue: b };
};

const COLORS = {
  forest: hexToRgb('#143627'),
  emerald: hexToRgb('#1B6B46'),
  leaf: hexToRgb('#4D9E5B'),
  ivory: hexToRgb('#F8F7F2'),
  white: hexToRgb('#FFFFFF'),
  charcoal: hexToRgb('#1E2623'),
  muted: hexToRgb('#505E57'),
  mintTint: hexToRgb('#A8DFBA'),
  softMintBg: hexToRgb('#E8F3EC'),
  cardBorder: hexToRgb('#D3DFD8'),
};

interface SlideTextItem {
  idSuffix: string;
  text: string;
  x: number;
  y: number;
  w: number;
  h: number;
  fontSize: number;
  bold?: boolean;
  fontFamily?: 'Montserrat' | 'Poppins';
  color?: RgbColor;
  bgColor?: RgbColor;
  borderColor?: RgbColor;
  align?: 'START' | 'CENTER' | 'END';
  shapeType?: 'TEXT_BOX' | 'RECTANGLE' | 'ROUND_RECTANGLE';
}

const buildShapeRequests = (slideId: string, idx: number, item: SlideTextItem): any[] => {
  const objectId = `${slideId}_${item.idSuffix}_${idx}`;
  const reqs: any[] = [
    {
      createShape: {
        objectId,
        shapeType: item.shapeType || 'TEXT_BOX',
        elementProperties: {
          pageObjectId: slideId,
          size: {
            width: { magnitude: item.w, unit: 'PT' },
            height: { magnitude: item.h, unit: 'PT' },
          },
          transform: {
            scaleX: 1,
            scaleY: 1,
            translateX: item.x,
            translateY: item.y,
            unit: 'PT',
          },
        },
      },
    },
  ];

  if (item.bgColor || item.borderColor) {
    const shapeProperties: any = {};
    const fields: string[] = [];
    if (item.bgColor) {
      shapeProperties.shapeBackgroundFill = {
        solidFill: { color: { rgbColor: item.bgColor }, alpha: 1 },
      };
      fields.push('shapeBackgroundFill.solidFill');
    }
    if (item.borderColor) {
      shapeProperties.outline = {
        outlineFill: { solidFill: { color: { rgbColor: item.borderColor } } },
        weight: { magnitude: 1, unit: 'PT' },
      };
      fields.push('outline');
    } else if (item.bgColor) {
      shapeProperties.outline = { propertyState: 'NOT_RENDERED' };
      fields.push('outline');
    }
    reqs.push({
      updateShapeProperties: {
        objectId,
        shapeProperties,
        fields: fields.join(','),
      },
    });
  }

  if (item.text) {
    reqs.push({
      insertText: {
        objectId,
        insertionIndex: 0,
        text: item.text,
      },
    });
    reqs.push({
      updateTextStyle: {
        objectId,
        textRange: { type: 'ALL' },
        style: {
          fontFamily: item.fontFamily || 'Poppins',
          fontSize: { magnitude: item.fontSize, unit: 'PT' },
          bold: Boolean(item.bold),
          foregroundColor: {
            opaqueColor: { rgbColor: item.color || COLORS.charcoal },
          },
        },
        fields: 'fontFamily,fontSize,bold,foregroundColor',
      },
    });
    if (item.align) {
      reqs.push({
        updateParagraphStyle: {
          objectId,
          textRange: { type: 'ALL' },
          style: { alignment: item.align },
          fields: 'alignment',
        },
      });
    }
  }

  return reqs;
};

const addStandardHeaderFooter = (
  slideId: string,
  slideNum: number,
  kicker: string,
  title: string,
  subtitle: string
): any[] => {
  const items: SlideTextItem[] = [
    {
      idSuffix: 'kicker',
      text: kicker.toUpperCase(),
      x: 36,
      y: 18,
      w: 440,
      h: 16,
      fontSize: 8.5,
      bold: true,
      fontFamily: 'Montserrat',
      color: COLORS.emerald,
    },
    {
      idSuffix: 'title',
      text: title,
      x: 36,
      y: 33,
      w: 480,
      h: 28,
      fontSize: 20,
      bold: true,
      fontFamily: 'Montserrat',
      color: COLORS.forest,
    },
    {
      idSuffix: 'sub',
      text: subtitle,
      x: 36,
      y: 62,
      w: 520,
      h: 18,
      fontSize: 9.5,
      color: COLORS.muted,
    },
    {
      idSuffix: 'inst',
      text: 'URBAN GREENING PROJECTS\nMIT Thandavapura · Mechanical Engg.',
      x: 510,
      y: 26,
      w: 174,
      h: 34,
      fontSize: 8,
      color: COLORS.muted,
      align: 'END',
    },
    {
      idSuffix: 'rule',
      text: '',
      x: 36,
      y: 83,
      w: 648,
      h: 1,
      fontSize: 6,
      bgColor: COLORS.cardBorder,
      shapeType: 'RECTANGLE',
    },
    {
      idSuffix: 'footer_left',
      text: `Societal Project Presentation · Academic Year ${PROJECT_INFO.academicYear}`,
      x: 36,
      y: 382,
      w: 420,
      h: 16,
      fontSize: 8,
      color: COLORS.muted,
    },
    {
      idSuffix: 'footer_num',
      text: `${String(slideNum).padStart(2, '0')} / 15`,
      x: 600,
      y: 382,
      w: 84,
      h: 16,
      fontSize: 8.5,
      bold: true,
      color: COLORS.forest,
      align: 'END',
    },
  ];
  return items.flatMap((it, i) => buildShapeRequests(slideId, i, it));
};

const generateAllSlideRequests = (slideIds: string[]): any[] => {
  const reqs: any[] = [];

  slideIds.forEach((slideId, idx) => {
    const slideNum = idx + 1;
    const isDarkHero = slideNum === 1 || slideNum === 15;

    reqs.push({
      updatePageProperties: {
        objectId: slideId,
        pageProperties: {
          pageBackgroundFill: {
            solidFill: {
              color: { rgbColor: isDarkHero ? COLORS.forest : COLORS.ivory },
            },
          },
        },
        fields: 'pageBackgroundFill.solidFill.color',
      },
    });

    if (slideNum === 1) {
      const items: SlideTextItem[] = [
        {
          idSuffix: 'vtu',
          text: `SUBMITTED TO: ${PROJECT_INFO.university}\n${PROJECT_INFO.degree} · ${PROJECT_INFO.department}`,
          x: 36,
          y: 22,
          w: 380,
          h: 42,
          fontSize: 9.5,
          color: COLORS.mintTint,
        },
        {
          idSuffix: 'college',
          text: `${PROJECT_INFO.college}\nAcademic Year ${PROJECT_INFO.academicYear}`,
          x: 416,
          y: 22,
          w: 268,
          h: 42,
          fontSize: 9.5,
          bold: true,
          color: COLORS.white,
          align: 'END',
        },
        {
          idSuffix: 'sub',
          text: PROJECT_INFO.subtitle.toUpperCase(),
          x: 36,
          y: 102,
          w: 648,
          h: 20,
          fontSize: 10.5,
          bold: true,
          fontFamily: 'Montserrat',
          color: COLORS.mintTint,
        },
        {
          idSuffix: 'main_title',
          text: PROJECT_INFO.title,
          x: 36,
          y: 126,
          w: 648,
          h: 54,
          fontSize: 34,
          bold: true,
          fontFamily: 'Montserrat',
          color: COLORS.white,
        },
        {
          idSuffix: 'accent_bar',
          text: '',
          x: 36,
          y: 184,
          w: 84,
          h: 4,
          fontSize: 6,
          bgColor: COLORS.leaf,
          shapeType: 'RECTANGLE',
        },
        {
          idSuffix: 'lead',
          text: 'Integrating urban vegetation, roadside plantations, rooftop gardens, and vertical living systems to foster cooler, cleaner, and resilient cities.',
          x: 36,
          y: 198,
          w: 580,
          h: 44,
          fontSize: 11,
          color: COLORS.ivory,
        },
        {
          idSuffix: 'guide_box',
          text: `PROJECT GUIDE\n${PROJECT_INFO.guide.name}\n${PROJECT_INFO.guide.designation}\n${PROJECT_INFO.guide.department}`,
          x: 36,
          y: 278,
          w: 220,
          h: 96,
          fontSize: 9.5,
          color: COLORS.white,
          bgColor: COLORS.emerald,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'team_box',
          text:
            'SUBMITTED BY\n' +
            PROJECT_INFO.team.map((m, i) => `${i + 1}. ${m.name} — ${m.usn}`).join('\n'),
          x: 270,
          y: 278,
          w: 414,
          h: 96,
          fontSize: 10,
          color: COLORS.white,
          bgColor: COLORS.emerald,
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 2) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          2,
          '01 · Introduction',
          'Introduction to Urban Greening',
          'Systematic integration of living vegetation into built-up environments to counter rapid urbanization.'
        )
      );
      const items: SlideTextItem[] = [
        {
          idSuffix: 'why',
          text: 'Why Urban Greening Matters\nRapid urbanization replaces permeable soil and native trees with concrete and asphalt, elevating city heat and air pollution. Urban greening restores ecological balance across built surfaces.',
          x: 36,
          y: 98,
          w: 310,
          h: 95,
          fontSize: 10,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'pillars',
          text:
            'Core Urban Greening Elements\n' +
            [
              '• Increasing greenery in urban environments',
              '• Tree plantations and urban public parks',
              '• Rooftop gardens on terraces',
              '• Vertical gardens on building facades',
              '• Roadside plantations along corridors',
              '• Sustainable use of unused urban spaces',
            ].join('\n'),
          x: 36,
          y: 204,
          w: 310,
          h: 162,
          fontSize: 10,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'before',
          text: 'BEFORE: CONCRETE ENVIRONMENT\n\n• Heat-retaining concrete & asphalt\n• Minimal shade or tree canopy\n• Higher particulate & exhaust exposure\n• Underutilized barren rooftops',
          x: 362,
          y: 98,
          w: 155,
          h: 268,
          fontSize: 9.5,
          color: COLORS.charcoal,
          bgColor: hexToRgb('#EAE7DF'),
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'after',
          text: 'AFTER: URBAN GREENING\n\n• Tree-lined shaded boulevards\n• Rooftop & vertical green walls\n• Cooler ambient microclimate\n• Productive, biodiverse public spaces',
          x: 529,
          y: 98,
          w: 155,
          h: 268,
          fontSize: 9.5,
          color: COLORS.white,
          bgColor: COLORS.forest,
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 3) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          3,
          '02 · Rationale',
          'Need and Importance',
          'Six primary environmental and civic pressures driving urban greening initiatives.'
        )
      );
      const cards: SlideTextItem[] = NEED_IMPORTANCE_ITEMS.map((item, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return {
          idSuffix: `need_${i}`,
          text: `${item.num}  ${item.title}\n\n${item.desc}`,
          x: 36 + col * 220,
          y: 100 + row * 136,
          w: 208,
          h: 124,
          fontSize: 10,
          bold: false,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        };
      });
      reqs.push(...cards.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 4) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          4,
          '03 · Ecology',
          'Environmental Benefits',
          'How urban trees and vegetation actively restore atmospheric, thermal, soil, and water health.'
        )
      );
      const items: SlideTextItem[] = ENVIRONMENTAL_BENEFITS.map((b, i) => {
        const col = i < 3 ? 0 : 1;
        const row = i % 3;
        return {
          idSuffix: `ben_${i}`,
          text: `${b.num} · ${b.title}\n${b.desc}`,
          x: col === 0 ? 36 : 458,
          y: 100 + row * 90,
          w: 226,
          h: 80,
          fontSize: 9.5,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        };
      });
      items.push({
        idSuffix: 'center_tree',
        text: 'URBAN TREE & CANOPY ECOSYSTEM\n\n• Intercepts particulate dust\n• Sequesters atmospheric CO₂\n• Shades & cools via evapotranspiration\n• Binds soil & aids rainwater infiltration\n• Shelters birds & pollinators',
        x: 274,
        y: 100,
        w: 172,
        h: 260,
        fontSize: 9.5,
        color: COLORS.white,
        bgColor: COLORS.forest,
        shapeType: 'ROUND_RECTANGLE',
      });
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 5) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          5,
          '04 · Community & Wellness',
          'Social and Health Benefits',
          'Accessible urban green spaces strengthen physical vitality, mental calm, and community life.'
        )
      );
      const items: SlideTextItem[] = [
        {
          idSuffix: 'phys',
          text: 'PHYSICAL & MENTAL WELL-BEING\n\n• Better Recreational Spaces: Safe outdoor venues for leisure\n• Walking & Exercise Opportunities: Green trails for active routines\n• Mental Well-Being: Restorative calm in dense cities\n• Stress Reduction: Contact with greenery reduces daily fatigue',
          x: 36,
          y: 102,
          w: 316,
          h: 260,
          fontSize: 10,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'civic',
          text: 'CIVIC INTERACTION & COMFORT\n\n• Community Interaction: Shared spaces unite neighborhoods\n• Environmental Awareness: Everyday contact inspires ecological care\n• Comfortable Shaded Public Spaces: Tree canopies shelter outdoor life',
          x: 368,
          y: 102,
          w: 316,
          h: 260,
          fontSize: 10,
          color: COLORS.white,
          bgColor: COLORS.forest,
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 6) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          6,
          '05 · Review of Study Themes',
          'Literature Survey',
          'Five foundational research areas synthesized from the societal project report.'
        )
      );
      const items: SlideTextItem[] = LITERATURE_SURVEY_AREAS.map((item, i) => {
        if (i < 3) {
          return {
            idSuffix: `lit_${i}`,
            text: `AREA ${item.num}\n${item.area}\n\n${item.finding}`,
            x: 36 + i * 220,
            y: 100,
            w: 208,
            h: 132,
            fontSize: 9.5,
            color: COLORS.charcoal,
            bgColor: COLORS.white,
            borderColor: COLORS.cardBorder,
            shapeType: 'ROUND_RECTANGLE',
          };
        }
        return {
          idSuffix: `lit_${i}`,
          text: `AREA ${item.num} · ${item.area}\n${item.finding}`,
          x: 36 + (i - 3) * 330,
          y: 244,
          w: 318,
          h: 122,
          fontSize: 9.5,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        };
      });
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 7) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          7,
          '06 · Problem Identification',
          'Problem Statement',
          'Critical environmental challenges observed across rapidly expanding urban settlements.'
        )
      );
      const items: SlideTextItem[] = [
        {
          idSuffix: 'diag',
          text: 'RAPID URBANIZATION IMPACT\n\n• Unshaded asphalt and concrete roofs trap heat\n• Traffic emissions accumulate without vegetative sinks\n• Concrete walls and vacant strips remain underutilized\n• Native wildlife loses nesting and foraging cover',
          x: 36,
          y: 100,
          w: 256,
          h: 266,
          fontSize: 10,
          color: COLORS.white,
          bgColor: COLORS.forest,
          shapeType: 'ROUND_RECTANGLE',
        },
        ...PROBLEM_STATEMENTS.map((p, i) => ({
          idSuffix: `prob_${i}`,
          text: `${p.num}. ${p.title} — ${p.desc}`,
          x: 308,
          y: 100 + i * 54,
          w: 376,
          h: 46,
          fontSize: 9.5,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE' as const,
        })),
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 8) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          8,
          '07 · Project Goals',
          'Objectives of the Project',
          'Five core ecological and societal goals guiding the Urban Greening Projects study.'
        )
      );
      const items: SlideTextItem[] = PROJECT_OBJECTIVES.map((obj, i) => ({
        idSuffix: `obj_${i}`,
        text: `OBJ ${obj.num}\n\n${obj.title}\n\n${obj.desc}`,
        x: 36 + i * 131,
        y: 102,
        w: 122,
        h: 262,
        fontSize: 9.5,
        color: COLORS.charcoal,
        bgColor: COLORS.white,
        borderColor: COLORS.cardBorder,
        shapeType: 'ROUND_RECTANGLE',
      }));
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 9) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          9,
          '08 · Greening Techniques',
          'Urban Greening Methods',
          'Complementary vegetative techniques adaptable to roadsides, rooftops, walls, parks, and containers.'
        )
      );
      const methods = [
        {
          code: 'METHOD A · ROADSIDE PLANTATION',
          desc: 'Planting suitable trees along roads, medians, and public spaces.',
          x: 36,
          y: 100,
          w: 316,
          h: 82,
          dark: false,
        },
        {
          code: 'METHOD D · URBAN PARKS & GARDENS',
          desc: 'Developing green public spaces for recreation and environmental improvement.',
          x: 36,
          y: 192,
          w: 316,
          h: 82,
          dark: false,
        },
        {
          code: 'METHOD E · CONTAINER GARDENING',
          desc: 'Using modular containers to grow plants where open land is limited.',
          x: 36,
          y: 284,
          w: 316,
          h: 82,
          dark: false,
        },
        {
          code: 'METHOD B · ROOFTOP GARDENING',
          desc: 'Utilizing building rooftops and terraces for growing shrubs, herbs, and grasses.',
          x: 368,
          y: 100,
          w: 316,
          h: 126,
          dark: false,
        },
        {
          code: 'METHOD C · VERTICAL GARDENING',
          desc: 'Growing plants on specially designed modular vertical structures and exterior walls.',
          x: 368,
          y: 238,
          w: 316,
          h: 128,
          dark: true,
        },
      ];
      const items: SlideTextItem[] = methods.map((m, i) => ({
        idSuffix: `meth_${i}`,
        text: `${m.code}\n\n${m.desc}`,
        x: m.x,
        y: m.y,
        w: m.w,
        h: m.h,
        fontSize: 10,
        color: m.dark ? COLORS.white : COLORS.charcoal,
        bgColor: m.dark ? COLORS.forest : COLORS.white,
        borderColor: m.dark ? undefined : COLORS.cardBorder,
        shapeType: 'ROUND_RECTANGLE',
      }));
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 10) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          10,
          '09 · Proposed Methodology',
          'Sustainable Implementation Approach',
          'Proposed seven-stage planning workflow (not a completed experimental deployment).'
        )
      );
      const items: SlideTextItem[] = [
        ...IMPLEMENTATION_STEPS.map((st, i) => ({
          idSuffix: `step_${i}`,
          text: `${st.step}\n${st.title}\n\n${st.detail}`,
          x: 36 + i * 93,
          y: 104,
          w: 87,
          h: 126,
          fontSize: 8.5,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE' as const,
        })),
        {
          idSuffix: 'considerations',
          text: 'KEY ENGINEERING & ECOLOGICAL CONSIDERATIONS\n• Site & Soil Assessment: Identify suitable spaces and evaluate local soil and climate\n• Native Species Selection: Prioritize resilient regional plants\n• Rainwater Harvesting & Drip Irrigation: Conserve water efficiently\n• Regular Maintenance & Community Participation: Pruning, monitoring, and local care',
          x: 36,
          y: 244,
          w: 648,
          h: 122,
          fontSize: 9.5,
          color: COLORS.white,
          bgColor: COLORS.forest,
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 11) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          11,
          '10 · Expected Outcomes',
          'Possible Project Outcomes',
          'Projected qualitative improvements described in the project report (no fabricated metrics).'
        )
      );
      const items: SlideTextItem[] = [
        {
          idSuffix: 'outcomes',
          text:
            'EXPECTED OUTCOMES\n\n' +
            EXPECTED_OUTCOMES.map((o, i) => `0${i + 1}. ${o}`).join('\n'),
          x: 36,
          y: 100,
          w: 400,
          h: 266,
          fontSize: 9.5,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'compare',
          text: 'EXPECTED LANDSCAPE TRANSFORMATION\n\nUngreened Baseline:\n• Exposed concrete & glare\n• Limited wildlife shelter\n\nExpected Outcome:\n• Cooler shaded corridors\n• Improved bird & pollinator habitats\n• Sustainable community stewardship',
          x: 452,
          y: 100,
          w: 232,
          h: 266,
          fontSize: 9.5,
          color: COLORS.white,
          bgColor: COLORS.forest,
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 12) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          12,
          '11 · Constraints Analysis',
          'Limitations and Challenges',
          'Six practical constraints documented in the report affecting deployment and maintenance.'
        )
      );
      const items: SlideTextItem[] = LIMITATIONS_ITEMS.map((item, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        return {
          idSuffix: `lim_${i}`,
          text: `CHALLENGE ${item.num}\n${item.title}\n\n${item.desc}`,
          x: 36 + col * 220,
          y: 100 + row * 136,
          w: 208,
          h: 124,
          fontSize: 9.5,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        };
      });
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 13) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          13,
          '12 · Future Directions',
          'Sustainability and Future Scope',
          'Potential pathways for expanding and sustaining urban greening over time.'
        )
      );
      const items: SlideTextItem[] = [
        {
          idSuffix: 'infra',
          text: 'FUTURE GREEN INFRASTRUCTURE MODEL\n\n• Rooftop & Vertical Gardens across buildings\n• Rainwater Harvesting cisterns feeding drip lines\n• Green Campuses & Civic Institutions\n• Community-Led Plantation Stewardship',
          x: 36,
          y: 100,
          w: 248,
          h: 266,
          fontSize: 10,
          color: COLORS.white,
          bgColor: COLORS.forest,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'list',
          text: FUTURE_SCOPE_ITEMS.map(
            (f, i) => `0${i + 1}. ${f.title} — ${f.desc}`
          ).join('\n\n'),
          x: 300,
          y: 100,
          w: 384,
          h: 266,
          fontSize: 9,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else if (slideNum === 14) {
      reqs.push(
        ...addStandardHeaderFooter(
          slideId,
          14,
          '13 · Project Synthesis',
          'Conclusion',
          'Urban greening is an effective approach to improving environmental quality and creating sustainable cities.'
        )
      );
      const items: SlideTextItem[] = [
        {
          idSuffix: 'summary',
          text: 'SUMMARY OF FINDINGS\n\nUrban greening transforms neglected roadsides, rooftops, walls, and open spaces into resilient living ecosystems that improve environmental quality and everyday human life.\n\n“Greener Cities, Healthier Lives, Sustainable Future.”',
          x: 36,
          y: 102,
          w: 312,
          h: 260,
          fontSize: 10.5,
          color: COLORS.charcoal,
          bgColor: COLORS.white,
          borderColor: COLORS.cardBorder,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'highlights',
          text: 'KEY PILLARS HIGHLIGHTED\n\n• Increased vegetation cover\n• Cleaner urban surroundings\n• Natural microclimate cooling\n• Biodiversity protection\n• Efficient use of available spaces\n• Sustainable resource management\n• Active public participation',
          x: 364,
          y: 102,
          w: 320,
          h: 260,
          fontSize: 10.5,
          color: COLORS.white,
          bgColor: COLORS.forest,
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    } else {
      // Slide 15: THANK YOU
      const items: SlideTextItem[] = [
        {
          idSuffix: 'top',
          text: PROJECT_INFO.title,
          x: 36,
          y: 26,
          w: 440,
          h: 20,
          fontSize: 10,
          bold: true,
          fontFamily: 'Montserrat',
          color: COLORS.mintTint,
        },
        {
          idSuffix: 'ty',
          text: 'THANK YOU',
          x: 36,
          y: 106,
          w: 648,
          h: 64,
          fontSize: 44,
          bold: true,
          fontFamily: 'Montserrat',
          color: COLORS.white,
        },
        {
          idSuffix: 'bar',
          text: '',
          x: 36,
          y: 176,
          w: 92,
          h: 4,
          fontSize: 6,
          bgColor: COLORS.leaf,
          shapeType: 'RECTANGLE',
        },
        {
          idSuffix: 'sub',
          text: '“Let’s Build a Greener and More Sustainable Future Together.”',
          x: 36,
          y: 194,
          w: 648,
          h: 34,
          fontSize: 16,
          fontFamily: 'Montserrat',
          color: COLORS.ivory,
        },
        {
          idSuffix: 'team',
          text: 'TEAM MEMBERS\nAbdulsamad  |  Harsha C Nayaka  |  Sagar C  |  Sohil B Desai',
          x: 36,
          y: 292,
          w: 390,
          h: 72,
          fontSize: 10.5,
          color: COLORS.white,
          bgColor: COLORS.emerald,
          shapeType: 'ROUND_RECTANGLE',
        },
        {
          idSuffix: 'inst',
          text: `${PROJECT_INFO.department}\nMaharaja Institute of Technology Thandavapura`,
          x: 440,
          y: 292,
          w: 244,
          h: 72,
          fontSize: 10,
          color: COLORS.white,
          bgColor: COLORS.emerald,
          align: 'END',
          shapeType: 'ROUND_RECTANGLE',
        },
      ];
      reqs.push(...items.flatMap((it, i) => buildShapeRequests(slideId, i, it)));
    }
  });

  return reqs;
};

const attachSpeakerNotes = async (accessToken: string, presentationId: string) => {
  const getRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${presentationId}`,
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!getRes.ok) return;
  const pres = await getRes.json();
  const noteReqs: any[] = [];

  (pres.slides || []).forEach((slide: any, idx: number) => {
    const notesObjId = slide?.slideProperties?.notesPage?.notesProperties?.speakerNotesObjectId;
    const notes = SLIDES_META[idx]?.speakerNotes;
    if (notesObjId && notes) {
      noteReqs.push({
        insertText: {
          objectId: notesObjId,
          insertionIndex: 0,
          text: notes,
        },
      });
    }
  });

  if (noteReqs.length > 0) {
    await fetch(
      `https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ requests: noteReqs }),
      }
    );
  }
};

export interface CreatedPresentationResult {
  presentationId: string;
  title: string;
  url: string;
  slideCount: number;
}

export const createGoogleSlidesPresentation = async (
  accessToken: string
): Promise<CreatedPresentationResult> => {
  const createRes = await fetch('https://slides.googleapis.com/v1/presentations', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      title: 'Urban Greening Projects — Societal Project Presentation',
    }),
  });

  if (!createRes.ok) {
    const errBody = await createRes.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `Google Slides create failed (${createRes.status})`);
  }

  const created = await createRes.json();
  const presentationId: string = created.presentationId;
  const initialSlideId: string | undefined = created.slides?.[0]?.objectId;

  const newSlideIds = Array.from({ length: 15 }, (_, i) => `ug_slide_${i + 1}_${Date.now()}`);
  const requests: any[] = newSlideIds.map((id, idx) => ({
    createSlide: {
      objectId: id,
      insertionIndex: idx,
      slideLayoutReference: { predefinedLayout: 'BLANK' },
    },
  }));

  if (initialSlideId) {
    requests.push({ deleteObject: { objectId: initialSlideId } });
  }

  requests.push(...generateAllSlideRequests(newSlideIds));

  const batchRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!batchRes.ok) {
    const errBody = await batchRes.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `Google Slides update failed (${batchRes.status})`);
  }

  await attachSpeakerNotes(accessToken, presentationId);

  return {
    presentationId,
    title: created.title,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    slideCount: 15,
  };
};

export const parsePresentationId = (input: string): string => {
  const trimmed = input.trim();
  const match = trimmed.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : trimmed;
};

export const inspectGoogleSlidesPresentation = async (
  accessToken: string,
  rawIdOrUrl: string
): Promise<{ presentationId: string; title: string; existingSlideCount: number; slideIds: string[] }> => {
  const presentationId = parsePresentationId(rawIdOrUrl);
  if (!presentationId) {
    throw new Error('Please enter a valid Google Slides Presentation ID or URL.');
  }

  const res = await fetch(`https://slides.googleapis.com/v1/presentations/${presentationId}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `Could not read presentation (${res.status})`);
  }
  const data = await res.json();
  const slides = data.slides || [];
  return {
    presentationId,
    title: data.title || 'Untitled Presentation',
    existingSlideCount: slides.length,
    slideIds: slides.map((s: any) => s.objectId),
  };
};

export const replaceExistingGoogleSlidesPresentation = async (
  accessToken: string,
  presentationId: string,
  oldSlideIds: string[],
  title: string
): Promise<CreatedPresentationResult> => {
  const stamp = Date.now();
  const newSlideIds = Array.from({ length: 15 }, (_, i) => `ug_sync_${i + 1}_${stamp}`);
  const requests: any[] = newSlideIds.map((id, idx) => ({
    createSlide: {
      objectId: id,
      insertionIndex: idx,
      slideLayoutReference: { predefinedLayout: 'BLANK' },
    },
  }));

  oldSlideIds.forEach((oldId) => {
    requests.push({ deleteObject: { objectId: oldId } });
  });

  requests.push(...generateAllSlideRequests(newSlideIds));

  const batchRes = await fetch(
    `https://slides.googleapis.com/v1/presentations/${presentationId}:batchUpdate`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!batchRes.ok) {
    const errBody = await batchRes.json().catch(() => ({}));
    throw new Error(errBody?.error?.message || `Failed to update presentation (${batchRes.status})`);
  }

  await attachSpeakerNotes(accessToken, presentationId);

  return {
    presentationId,
    title,
    url: `https://docs.google.com/presentation/d/${presentationId}/edit`,
    slideCount: 15,
  };
};
