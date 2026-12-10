export interface HeroSlide {
  id: string;
  projectName: string;
  eyebrow: string;
  headlineTop: string;
  headlineAccent: string;
  subtitle: string;
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  badges: string[];
  ctaLabel: string;
  targetUrl: string;
  specs: Array<{ label: string; value: string }>;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'commercial-retail',
    projectName: 'Alpha Grand Commercial',
    eyebrow: 'ALPHA GRAND COMMERCIAL | ALPHA 2, GREATER NOIDA',
    headlineTop: 'High-Street Retail &',
    headlineAccent: 'Commercial Spaces',
    subtitle:
      'High-street retail shops on the lower ground, ground and upper retail floors, plus a dedicated fourth-floor food court & banquet in Alpha 2, Greater Noida.',
    desktopImage: '/images/hero-desktop-1920w.webp',
    mobileImage: '/images/hero-mobile-1024w.webp',
    imageAlt: 'Alpha Grand Commercial retail shops and food court in Alpha 2, Greater Noida',
    badges: ['Retail Shops & Anchor Stores', 'Dedicated Food Court', 'UPRERA Registered'],
    ctaLabel: 'Explore Retail Shops',
    targetUrl: '/#retail-shops',
    specs: [
      { label: 'Property Type', value: 'Commercial Retail & F&B' },
      { label: 'Location', value: 'Alpha II, Greater Noida' },
      { label: 'Status', value: 'Under Development' },
      { label: 'UP RERA No.', value: 'UPRERAPRJ420809/06/2026' }
    ]
  },
  {
    id: 'alpha-grand-studio',
    projectName: 'Alpha Grand Studio Apartments',
    eyebrow: 'ALPHA GRAND STUDIO | ALPHA 2, GREATER NOIDA',
    headlineTop: 'Find Your Ideal',
    headlineAccent: 'Studio Space',
    subtitle:
      'Explore a 594 sq. ft. pre-leased studio investment featuring a hospitality collaboration with Country Inn Premier and ₹70,000* stated monthly rental.',
    desktopImage: '/images/studio-interior-1400w.webp',
    mobileImage: '/images/studio-interior-1400w.webp',
    imageAlt: 'Alpha Grand Studio Apartments 594 sq. ft. luxury studio interior in Alpha 2, Greater Noida',
    badges: ['594 Sq. Ft. Super Area', '₹99 Lakhs* Onwards', 'Booking ₹10 Lakhs*'],
    ctaLabel: 'Explore Studio Page',
    targetUrl: '/property/alpha-grand-studio-apartment',
    specs: [
      { label: 'Super Area', value: '594 Sq. Ft.' },
      { label: 'Starting Price', value: '₹99 Lakhs* Onwards' },
      { label: 'Booking Amount', value: '₹10 Lakhs*' },
      { label: 'Stated Rental', value: '₹70,000* / Month' }
    ]
  },
  {
    id: 'patliputra-signature-park',
    projectName: 'Patliputra Signature Park',
    eyebrow: 'PATLIPUTRA SIGNATURE PARK | YAMUNA EXPRESSWAY',
    headlineTop: 'Studio Apartments Near',
    headlineAccent: 'Jewar Airport',
    subtitle:
      'Mixed-use development along Yamuna Expressway near Noida International Airport & Film City — studio apartments, 1 & 2 BHK residences, business suites & retail.',
    desktopImage: '/images/patliputra-banner-1920w.webp',
    mobileImage: '/images/patliputra-banner-1280w.webp',
    imageAlt: 'Patliputra Signature Park studio apartments on Yamuna Expressway near Jewar Airport',
    badges: ['₹9,990/sq. ft.* BSP', '50 | 25 | 25* Plan', 'UPRERA Registered'],
    ctaLabel: 'Explore Patliputra Page',
    targetUrl: '/property/patliputra-signature-park',
    specs: [
      { label: 'Starting BSP', value: '₹9,990 / Sq. Ft.*' },
      { label: 'Payment Plan', value: '50 | 25 | 25*' },
      { label: 'Configurations', value: 'Studio, 1 & 2 BHK, Retail' },
      { label: 'UP RERA No.', value: 'UPRERAPRJ422327/10/2024' }
    ]
  }
];
