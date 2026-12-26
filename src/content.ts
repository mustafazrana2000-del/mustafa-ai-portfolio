export const LINKS = {
  linkedin: 'https://www.linkedin.com/in/mustafa-rana',
  email: 'mailto:mustafazrana22@gmail.com',
  dentalHub: 'https://hsdlabs-drafts.vercel.app',
  dentalPorcelain: 'https://hsdlabs-drafts.vercel.app/porcelain',
  dentalEditorial: 'https://hsdlabs-drafts.vercel.app/editorial',
  patisserie: 'https://tame-emoji-951307.framer.app',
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
  patisserie: '/previews/patisserie-preview.webp',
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
