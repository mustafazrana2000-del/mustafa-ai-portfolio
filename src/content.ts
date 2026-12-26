export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/mustafa-rana',
  email: 'mailto:mustafazrana22@gmail.com',
  dentalHub: 'https://hsdlabs-drafts.vercel.app',
  dentalPorcelain: 'https://hsdlabs-drafts.vercel.app/porcelain',
  dentalEditorial: 'https://hsdlabs-drafts.vercel.app/editorial',
  gechoSite: 'https://www.hellogecho.com',
  gechoScenes: 'https://gecho-gecko-scenes.vercel.app',
  gechoOffice: 'https://gecho-office.vercel.app',
  gechoOfficeV2: 'https://gecho-office-v2-preview.vercel.app',
} as const

export const NAV = [
  { href: '#about', label: 'About' },
  { href: '#offers', label: 'Offers' },
  { href: '#work', label: 'Work' },
  { href: '#proof', label: 'Proof' },
  { href: '#contact', label: 'Contact' },
] as const

export const PREVIEWS = {
  gechoSite: '/previews/gecho-site.webp',
  gechoScenes: '/previews/gecho-scenes.webp',
  gechoOffice: '/previews/gecho-office.webp',
  dentalPorcelain: '/previews/dental-porcelain.webp',
  dentalEditorial: '/previews/dental-editorial.webp',
  mushafSanctuary: '/previews/mushaf-sanctuary.webp',
  mushafManuscript: '/previews/mushaf-manuscript.webp',
  mushafLivingInk: '/previews/mushaf-living-ink.webp',
  mushafRootTree: '/previews/mushaf-root-tree.webp',
  mushafShowcase: '/previews/mushaf-showcase.mp4',
} as const

export const GECHO_TABS = [
  {
    id: 'site',
    label: 'Product Site',
    image: PREVIEWS.gechoSite,
    alt: 'Gecho bilingual product site, live preview',
    frameUrl: 'hellogecho.com',
    href: LINKS.gechoSite,
    linkLabel: 'Open product site',
    highlight:
      'Bilingual EN and Québec French product site with scroll-driven motion, a custom 3D iPhone, and a live chat overlay.',
  },
  {
    id: 'scenes',
    label: 'Gecko Story Scenes',
    image: PREVIEWS.gechoScenes,
    alt: 'Gecho illustrated gecko story scenes, live preview',
    frameUrl: 'gecho-gecko-scenes.vercel.app',
    href: LINKS.gechoScenes,
    linkLabel: 'Open story scenes',
    highlight:
      'Illustrated gecko story scenes with 16:9 loops and bilingual overlays, tuned for smooth mobile scroll.',
  },
  {
    id: 'office',
    label: '3D Agent Office',
    image: PREVIEWS.gechoOffice,
    alt: 'Gecho interactive 3D agent office, live preview',
    frameUrl: 'gecho-office-v2-preview.vercel.app',
    href: LINKS.gechoOfficeV2,
    linkLabel: 'Open 3D office preview',
    highlight:
      'Interactive 3D agent office with live weather, day and night lighting, and agent-activity status.',
  },
] as const

export const DENTAL_DIRECTIONS = [
  {
    id: 'porcelain',
    label: 'Porcelain',
    image: PREVIEWS.dentalPorcelain,
    alt: 'BC Dental Laboratory porcelain direction, redesign preview',
    frameUrl: 'porcelain direction',
    href: LINKS.dentalPorcelain,
  },
  {
    id: 'editorial',
    label: 'Editorial',
    image: PREVIEWS.dentalEditorial,
    alt: 'BC Dental Laboratory editorial direction, redesign preview',
    frameUrl: 'editorial direction',
    href: LINKS.dentalEditorial,
  },
] as const

export const MUSHAF_TABS = [
  {
    id: 'sanctuary',
    label: 'Living Sanctuary',
    image: PREVIEWS.mushafSanctuary,
    alt: 'Illuminated Mushaf living sanctuary, day courtyard on iPhone',
    highlight:
      'Time-of-day courtyard backdrops shift with the local clock, from sunlit alabaster to lapis twilight.',
  },
  {
    id: 'manuscript',
    label: 'Museum Manuscript',
    image: PREVIEWS.mushafManuscript,
    alt: 'Illuminated Mushaf museum manuscript reading view of Al-Fatiha',
    highlight:
      'Museum manuscript reading view with illuminated calligraphy, English meaning, and word-level access to the Quranic root.',
  },
  {
    id: 'ink',
    label: 'Living Ink & Voice',
    image: PREVIEWS.mushafLivingInk,
    alt: 'Illuminated Mushaf living calligraphy ink tracing the letter Alif',
    highlight:
      'Animated gold and emerald calligraphy ink for letter tracing, plus a voice-reactive oil lamp that lights when pronunciation is clear.',
  },
  {
    id: 'tree',
    label: 'Quranic Root Tree',
    image: PREVIEWS.mushafRootTree,
    alt: 'Illuminated Mushaf interactive three-branch Quranic root tree',
    highlight:
      'Interactive 3-branch Quranic root tree, opened from a tapped word, with a 3D page turn between ayat.',
  },
  {
    id: 'showcase',
    label: '56s Showcase',
    image: PREVIEWS.mushafSanctuary,
    alt: 'Illuminated Mushaf 56-second iPhone showcase',
    highlight:
      'Full 56-second phone walkthrough, including the courtyard, living ink, voice lamp, root tree, and 3D page turn. Press play to watch.',
  },
] as const
