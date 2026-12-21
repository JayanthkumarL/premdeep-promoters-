export const homeContent = {
  metaTitle: 'Home | Premdeep Promoters',
  metaDescription:
    'Quiet architecture, natural stone, and measured planning for how Bengaluru lives and works.',

  hero: {
    eyebrowDesktop: 'BENGALURU · BUILDERS & DEVELOPERS',
    eyebrowMobile: 'BENGALURU',
    heading: 'Spaces built to last.',
    subtitle:
      'Quiet architecture, natural stone, and measured planning for how Bengaluru lives and works.',
    primaryCta: 'View Our Projects',
    secondaryCta: 'Book a Site Visit',
    scrollCue: 'SCROLL TO EXPLORE',
    slides: [
      {
        id: 'farmhouse',
        alt: 'Farm house pavilion and landscaped garden in Bengaluru.',
        width: 1152,
        height: 864,
        objectPosition: 'object-center',
        sources: {
          fallback: '/images/hero/farmhouse.png',
        },
      },
      {
        id: 'narsapura-layout',
        alt: 'Tree-lined plots and paved access road at Narsapura Layout.',
        width: 1247,
        height: 832,
        objectPosition: 'object-center',
        sources: {
          fallback: '/images/hero/narsapura-layout.png',
        },
      },
    ],
  },

  statement:
    'Premdeep Promoters is a Bengaluru practice shaping private farm house estates, boutique commercial buildings, and well-drained layouts with restraint and permanence.',

  featuredSection: {
    eyebrow: 'SELECTED WORK',
    viewAllLabel: 'View all projects',
    viewAllTo: '/layouts',
    cards: [
      {
        number: '02',
        category: 'COMMERCIAL',
        title: 'Sai Arcade',
        descriptor: 'Boutique office and retail floors with clear street presence.',
        to: '/projects/sai-arcade',
        colSpanClass: 'col-span-1 lg:col-span-5',
        sizes: '(min-width: 1024px) 42vw, 50vw',
        image: {
          src: '/images/whatsapp-image-2026-12-09-at-1-43-41-pm-65fcdb.jpg',
          alt: 'Boutique office and retail floors with clear street presence.',
          width: 1066,
          height: 1600,
          imgClassName: 'object-[38%_8%] scale-[1.48] origin-top',
        },
      },
      {
        number: '01',
        category: 'FARM HOUSES',
        title: 'Farm House Development',
        descriptor: 'A 5-acre estate with private weekend retreats framed by native gardens and open verandas.',
        to: '/projects/farm-house-development',
        colSpanClass: 'col-span-1 lg:col-span-7',
        sizes: '(min-width: 1024px) 58vw, 50vw',
        image: {
          src: '/images/whatsapp-image-2026-12-09-at-1-36-28-pm-7915a0.jpg',
          alt: 'Private weekend retreats framed by native gardens and open verandas.',
          width: 960,
          height: 1280,
        },
      },
      {
        number: '03',
        category: 'LAYOUTS',
        title: 'Layouts',
        descriptor: 'Residential layouts planned for access, drainage, and established greenery.',
        to: '/layouts',
        colSpanClass: 'col-span-2 lg:col-span-12',
        sizes: '(min-width: 1024px) 100vw, 100vw',
        image: {
          src: '/images/narsapura_entrance.jpg',
          srcSet:
            '/images/narsapura_entrance-800w.jpg 800w, /images/narsapura_entrance-1280w.jpg 1280w, /images/narsapura_entrance.jpg 1920w',
          alt: 'Main gated entrance and avenue approach at Narsapura Layout.',
          width: 1920,
          height: 1282,
        },
      },
    ],
  },

  fullBleedBreak: {
    eyebrow: 'MEASURED PLANNING',
    heading: 'Every parcel is planned around light, drainage, and the trees that outlast us.',
    image: {
      src: '/images/whatsapp-image-2026-12-09-at-1-36-36-pm-a92c75.jpg',
      alt: 'Landscaped garden path bordered by mature trees and natural stone edging.',
      width: 1280,
      height: 960,
    },
  },

  principles: {
    eyebrow: 'OUR PRINCIPLES',
    heading: 'HOW WE WORK',
    items: [
      {
        number: '01',
        iconKey: 'document',
        title: 'Clear documentation',
        body: 'Transparent land titles, statutory approvals, and straightforward paperwork shared openly from your first visit.',
      },
      {
        number: '02',
        iconKey: 'planning',
        title: 'Thoughtful planning',
        body: 'Generous road widths, underground utilities, and natural site contours respected on every parcel.',
      },
      {
        number: '03',
        iconKey: 'care',
        title: 'Built with care',
        body: 'Durable local stone, native avenue planting, and quiet detailing that ages gracefully over decades.',
      },
    ],
  },

  office: {
    eyebrow: 'OUR OFFICE · BENGALURU',
    heading: 'A place to begin a conversation.',
    description:
      'Visit Premdeep Promoters to explore our developments, talk through your plans, and get clear guidance on what comes next.',
    gallery: [
      {
        src: '/images/office/premdeep-office-entrance.jpg',
        alt: 'The entrance to the Premdeep Promoters office.',
        width: 1280,
        height: 960,
        caption: 'A welcoming entrance',
        gridClass: 'col-span-2 lg:col-span-7 lg:row-span-2',
        frameClass: 'h-[320px] sm:h-[420px] lg:h-[500px]',
      },
      {
        src: '/images/office/premdeep-office-sign.jpg',
        alt: 'Premdeep Promoters sign beside the office entrance.',
        width: 1280,
        height: 960,
        caption: 'The Premdeep identity',
        gridClass: 'col-span-1 lg:col-span-5',
        frameClass: 'h-[170px] sm:h-[240px] lg:h-[226px]',
      },
      {
        src: '/images/whatsapp-image-2026-12-09-at-5-37-27-pm-5b5d79.jpg',
        alt: 'A closer view of the Premdeep Promoters office entrance.',
        width: 960,
        height: 1280,
        caption: 'A closer look',
        gridClass: 'col-span-1 lg:col-span-5',
        frameClass: 'h-[170px] sm:h-[240px] lg:h-[226px]',
      },
    ],
  },
}
