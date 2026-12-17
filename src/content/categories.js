export const categoriesContent = {

  commercial: {
    slug: 'commercial',
    title: 'Commercial',
    // Concise editorial intro matching brief tone (marked for client review)
    intro:
      'Boutique office and retail addresses designed with clear street presence and enduring stone.',
    metaTitle: 'Commercial | Premdeep Promoters',
    metaDescription:
      'Boutique office and retail addresses designed with clear street presence and enduring stone.',
    backLabel: 'HOME',
    backTo: '/',
    breadcrumbs: [{ label: 'HOME', to: '/' }, { label: 'COMMERCIAL' }],
    featuredProject: {
      eyebrow: '01 · FEATURED BUILDING',
      title: 'Sai Arcade',
      summary: 'Boutique office and retail floors with clear street presence.',
      to: '/projects/sai-arcade',
      image: {
        src: '/images/whatsapp-image-2026-12-09-at-4-52-51-pm-9310fc.jpg',
        alt: 'Glazed corner elevation and tree-shaded forecourt.',
        width: 1200,
        height: 1600,
      },
    },
    facts: [
      { label: 'TYPE', value: 'Commercial Building' },
      { label: 'LOCATION', value: 'No:56 Sai Arcade 4th Floor, Marathalli Outer Ring Road, Opp Intel, Beside ibis hotel, Devarabisanahalli, Bengaluru - 560103' },
      { label: 'DEVELOPER', value: 'Premdeep Promoters' },
      { label: 'STATUS', value: 'Completed' },
    ],
    moreFromPremdeep: [
      { number: '01', label: 'Farm House Estates', to: '/farm-houses' },
      { number: '03', label: 'Plotted Layouts', to: '/layouts' },
    ],
  },

  'farm-houses': {
    slug: 'farm-houses',
    title: 'Farm Houses',
    // Concise editorial intro matching brief tone (marked for client review)
    intro:
      'Private weekend estates shaped around native trees, natural stone, and unhurried outdoor living.',
    metaTitle: 'Farm Houses | Premdeep Promoters',
    metaDescription:
      'Private weekend estates shaped around native trees, natural stone, and unhurried outdoor living.',
    backLabel: 'HOME',
    backTo: '/',
    breadcrumbs: [{ label: 'HOME', to: '/' }, { label: 'FARM HOUSES' }],
    featuredProject: {
      eyebrow: '01 · FEATURED ESTATE',
      title: 'Farm House Development',
      summary: 'Private weekend retreats framed by native gardens and open verandas.',
      to: '/projects/farm-house-development',
      image: {
        src: '/images/whatsapp-image-2026-12-09-at-1-36-22-pm-4cd1ce.jpg',
        alt: 'Shaded farm house lawn and stone-edged garden pavilion in Bengaluru.',
        width: 1280,
        height: 960,
      },
    },
    facts: [
      { label: 'TYPE', value: 'Farm House Estate' },
      { label: 'LOCATION', value: 'Bengaluru' },
      { label: 'DEVELOPER', value: 'Premdeep Promoters' },
      { label: 'STATUS', value: 'Completed' },
    ],
    siteStudies: {
      eyebrow: 'SITE STUDIES',
      heading: 'Grounds & Pavilions',
      items: [
        {
          src: '/images/whatsapp-image-2026-12-09-at-1-36-22-pm-383ecf.jpg',
          alt: 'Open lawn and mature canopy framing the farm house grounds.',
          width: 1280,
          height: 960,
        },
        {
          src: '/images/whatsapp-image-2026-12-09-at-1-36-23-pm-433d4e.jpg',
          alt: 'Timber and stone veranda opening onto native planting.',
          width: 1280,
          height: 960,
        },
      ],
    },
    moreFromPremdeep: [
      { number: '02', label: 'Commercial Buildings', to: '/commercial' },
      { number: '03', label: 'Plotted Layouts', to: '/layouts' },
    ],
  },

  layouts: {
    slug: 'layouts',
    title: 'Layouts',
    // Concise editorial intro matching brief tone (marked for client review)
    intro:
      'Well-drained plotted residential enclaves planned around avenue trees, wide streets, and quiet setbacks.',
    metaTitle: 'Layouts | Premdeep Promoters',
    metaDescription:
      'Well-drained plotted residential enclaves planned around avenue trees, wide streets, and quiet setbacks.',
    backLabel: 'HOME',
    backTo: '/',
    breadcrumbs: [{ label: 'HOME', to: '/' }, { label: 'LAYOUTS' }],
    projectsGrid: [
      {
        eyebrow: '01 · WHITEFIELD, BENGALURU',
        title: 'Sathya Sai Baba Layout',
        summary: 'Established residential neighbourhood with tree-lined streets.',
        to: '/projects/sathya-sai-baba-layout',
        image: {
          src: '/images/whatsapp-image-2026-12-09-at-1-40-52-pm-a28761.jpg',
          alt: 'Tree-canopied internal avenue in Whitefield.',
          width: 960,
          height: 1280,
        },
      },
      {
        eyebrow: '02 · HOODI, BENGALURU',
        title: 'Prashanthinikethana Layout',
        summary: 'Calm residential avenues in Hoodi with mature foliage and generous setbacks.',
        to: '/projects/prashanthinikethana-layout',
        image: {
          src: '/images/whatsapp-image-2026-12-09-at-2-49-49-pm-e50439.jpg',
          alt: 'Calm residential avenues with mature foliage and generous setbacks in Hoodi.',
          width: 960,
          height: 1280,
        },
      },
      {
        eyebrow: '03 · NARSAPURA, KARNATAKA',
        title: 'Narsapura Layout',
        summary: 'Gated plotted enclave with paved avenues, fenced parks, and site infrastructure.',
        to: '/projects/narsapura-layout',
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
}
