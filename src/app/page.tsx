import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ContactFormCard from '@/components/ContactFormCard';
import InteractiveDialogs from '@/components/InteractiveDialogs';
import { SITE } from '@/lib/site';

const AMENITIES = [
  {
    title: 'Swimming Pool',
    desc: 'A dedicated pool deck for customers and visitors to unwind.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M2 17c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0" />
        <path d="M2 21c1.5 1.5 3 1.5 4.5 0s3-1.5 4.5 0 3 1.5 4.5 0 3-1.5 4.5 0" />
        <path d="M6 13V5a2 2 0 012-2h8a2 2 0 012 2v8" />
      </svg>
    )
  },
  {
    title: 'Gymnasium',
    desc: 'A fully equipped fitness floor for occupants and their teams.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M6.5 6.5l11 11M4 9l-2 2 2 2M20 15l2-2-2-2M9 4l-2-2-2 2M15 20l2 2 2-2" />
        <rect x="8" y="8" width="8" height="8" rx="1" />
      </svg>
    )
  },
  {
    title: 'Landscaped Sky Terraces',
    desc: 'Planted, stepped terraces between the retail base and office floors.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2C9 5 7 8.5 7 12a5 5 0 0010 0c0-3.5-2-7-5-10z" />
        <path d="M12 22v-8" />
      </svg>
    )
  },
  {
    title: '24×7 Security & CCTV',
    desc: 'Round-the-clock surveillance and access management on-site.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 2l7 4v6c0 5-3.5 8-7 10-3.5-2-7-5-7-10V6l7-4z" />
      </svg>
    )
  },
  {
    title: 'Car-Lift Assisted Parking',
    desc: 'Dedicated car lifts and parking for retail visitors, customers and staff.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="3" y="10" width="18" height="9" rx="1" />
        <path d="M6 10V7a3 3 0 013-3h6a3 3 0 013 3v3" />
        <circle cx="7.5" cy="16" r="1" />
        <circle cx="16.5" cy="16" r="1" />
      </svg>
    )
  },
  {
    title: 'Power Backup',
    desc: 'Uninterrupted supply for retail, F&B and office operations.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
      </svg>
    )
  },
  {
    title: 'High-Speed Elevators',
    desc: 'Multiple passenger and service lifts, split across retail and office cores.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="7" y="2" width="10" height="20" rx="1" />
        <path d="M11 7h2M11 11h2M11 15h2" />
      </svg>
    )
  },
  {
    title: 'Central Atrium & Daylight',
    desc: 'A full-height atrium brings natural light into the retail floors.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
      </svg>
    )
  },
  {
    title: 'Double-Height Frontage',
    desc: 'Glazed, high-visibility shopfronts along the retail base.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 21V9l9-6 9 6v12" />
        <path d="M9 21v-8h6v8" />
      </svg>
    )
  },
  {
    title: 'Dedicated Food Court Floor',
    desc: 'A full level set aside for F&B, separate from the shopping floors.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M3 3v18M3 3l4 2v9l-4 2M21 3v18M21 3l-4 2v9l4 2M11 3v18M11 3l2 2v9l-2 2" />
      </svg>
    )
  },
  {
    title: 'Wide Corridors & Balconies',
    desc: '2.1m-wide internal corridors and 1.8–2.1m balconies on the retail floors.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="2" y="4" width="20" height="16" rx="1" />
        <path d="M2 12h20M8 4v16M16 4v16" />
      </svg>
    )
  },
  {
    title: 'Wing-Wise Lift Lobbies',
    desc: 'Each wing gets its own washrooms and lift lobby, not shared corridors.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <rect x="5" y="2" width="14" height="20" rx="1" />
        <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
      </svg>
    )
  }
];

const FLOOR_PLANS = [
  {
    src: '/images/floor-lgf.svg',
    width: 700,
    height: 550,
    title: 'Lower Ground Floor',
    alt: 'Alpha Grand lower ground floor plan',
    desc: 'Three anchor stores (Store-01, -02, -03) plus 21 retail shop units arranged around a central atrium, with four passenger lifts and two car lifts.'
  },
  {
    src: '/images/floor-gf.svg',
    width: 700,
    height: 550,
    title: 'Ground Floor',
    alt: 'Alpha Grand ground floor plan',
    desc: 'Around 33 shop units split across two mirrored wings, framing a central atrium and escalator core, with courtyard entries at both ends of the plot.'
  },
  {
    src: '/images/floor-typical.svg',
    width: 700,
    height: 550,
    title: 'First to Third Floor (Typical)',
    alt: 'Alpha Grand first to third floor typical plan',
    desc: '36 retail and showroom units repeated across three levels, each wing with its own washrooms and lift lobby, opening onto wide balconies.'
  },
  {
    src: '/images/floor-4f.svg',
    width: 750,
    height: 550,
    title: 'Fourth Floor',
    alt: 'Alpha Grand fourth floor food court and banquet plan',
    desc: "Two large hall spaces earmarked for restaurant and banquet use — the building's dedicated food court and events floor."
  }
];

const PRICING_ROWS = [
  {
    floor: 'Lower Ground',
    sub: 'Store-01 to -03 + shops L-01 to L-21',
    format: 'Anchor Stores & Retail Shops',
    doc: 'Lower Ground Retail Price List'
  },
  {
    floor: 'Ground Floor',
    sub: 'Shops G-01 to G-33',
    format: 'High-Street Retail',
    doc: 'Ground Floor Retail Price List'
  },
  {
    floor: 'First–Third Floor',
    sub: '36 units per floor',
    format: 'Retail & Showroom Space',
    doc: 'Showroom Retail Price List'
  },
  {
    floor: 'Fourth Floor',
    sub: 'Two banquet-style halls',
    format: 'Food Court, Restaurant & Banquet',
    doc: 'Food Court & Banquet Price List'
  }
];

const INVEST_POINTS = [
  {
    num: '01',
    title: 'Established, not unproven',
    body: "Alpha 2 is one of Greater Noida's older commercial belts near Pari Chowk — not a fresh, untested location — with existing retail, offices and social infrastructure already around it."
  },
  {
    num: '02',
    title: 'Multi-expressway access',
    body: 'Direct links to the Noida–Greater Noida Expressway, Yamuna Expressway, Eastern Peripheral Expressway and NH-24 connect the sector to Noida, Delhi, Ghaziabad and Faridabad.'
  },
  {
    num: '03',
    title: 'Jewar airport corridor',
    body: 'The under-construction Noida International Airport at Jewar sits along the same growth corridor — infrastructure that analysts commonly cite as a demand driver for nearby commercial real estate.'
  },
  {
    num: '04',
    title: 'Three formats, one address',
    body: 'Retail, food court and Luxury Suites under a single roof are designed to draw different kinds of footfall through the day, rather than depending on one single use.'
  },
  {
    num: '05',
    title: 'RERA-registered project',
    body: 'Registration under UP RERA (No. UPRERAPRJ420809/06/2026) means the project sits within the disclosure, escrow and grievance framework mandated by the RERA Act — verifiable independently online.'
  },
  {
    num: '06',
    title: 'Active commercial cluster',
    body: 'Alpha 2 has seen several other branded commercial launches in recent years, reflecting continued developer and investor interest in the immediate micro-market.'
  }
];

const FEATURED_DEVELOPMENTS = [
  {
    id: 'commercial-retail',
    badge: 'Commercial',
    title: 'Alpha Grand Commercial',
    location: 'Sector Alpha 2, Greater Noida',
    image: '/images/retail-storefront-1400w.webp',
    alt: 'Alpha Grand Commercial retail shops and food court in Alpha 2, Greater Noida',
    summary:
      'High-street retail shops, anchor stores, showrooms, and a dedicated food court floor designed for brands and businesses.',
    specs: [
      { label: 'Formats', value: 'Retail Shops & Food Court' },
      { label: 'Floors', value: 'LG, GF, 1st–4th Floor' },
      { label: 'Price', value: 'Price on Request' },
      { label: 'UP RERA No.', value: 'UPRERAPRJ420809/06/2026' }
    ],
    href: '/#retail-shops',
    ctaLabel: 'Enquire Commercial'
  },
  {
    id: 'alpha-grand-studio',
    badge: 'Pre-Leased Suite',
    title: 'Alpha Grand Suites',
    location: 'Alpha 2, Greater Noida',
    image: '/images/alpha-suite-overview-1024w.webp',
    alt: 'Alpha Grand Suites 594 sq. ft. hospitality suite investment by VDM and Flamingo',
    summary:
      '594 sq. ft. hospitality-led suite investment featuring Country Inn Premier collaboration and ₹70,000* stated monthly rental.',
    specs: [
      { label: 'Super Area', value: '594 Sq. Ft.' },
      { label: 'Starting Price', value: '₹99 Lakhs* Onwards' },
      { label: 'Booking Amount', value: '₹10 Lakhs*' },
      { label: 'Stated Rental', value: '₹70,000* / Month' }
    ],
    href: '/property/alpha-grand-studio-apartment',
    ctaLabel: 'Open Suites Page'
  },
  {
    id: 'patliputra-signature-park',
    badge: 'Near Jewar Airport',
    title: 'Patliputra Signature Park',
    location: 'Yamuna Expressway, Greater Noida',
    image: '/images/patliputra-banner-1920w.webp',
    alt: 'Patliputra Signature Park studio apartments on Yamuna Expressway near Jewar Airport',
    summary:
      'Integrated mixed-use development near Noida International Airport & Film City offering studio apartments, 1 & 2 BHK, business suites & retail.',
    specs: [
      { label: 'Starting BSP', value: '₹9,990 / Sq. Ft.*' },
      { label: 'Payment Plan', value: '50 | 25 | 25*' },
      { label: 'Configurations', value: 'Studio, 1 & 2 BHK, Retail' },
      { label: 'UP RERA No.', value: 'UPRERAPRJ422327/10/2024' }
    ],
    href: '/property/patliputra-signature-park',
    ctaLabel: 'Open Patliputra Page'
  }
];

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: SITE.name,
        url: `${SITE.url}/`,
        logo: `${SITE.url}/images/property-haven-logo.webp`,
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-8882131199',
          contactType: 'sales',
          areaServed: 'IN',
          availableLanguage: ['en', 'hi']
        }
      },
      {
        '@type': 'WebPage',
        name: 'Alpha Grand Greater Noida | Retail Shops & Commercial Spaces',
        url: `${SITE.url}/`,
        description:
          'Explore Alpha Grand Commercial in Alpha 2, Greater Noida featuring high-street retail shops, anchor stores, food court, plus dedicated pages for Alpha Grand Suites and Patliputra Signature Park.',
        inLanguage: 'en-IN',
        primaryImageOfPage: `${SITE.url}/images/og-banner.jpg`
      }
    ]
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Navbar currentProject="Alpha Grand Commercial (Retail Shops)" />

      <main>
        {/* 3-Slide Moving Banner (5s) + Commercial/Retail 3-Step Form */}
        <HeroSection />

        {/* Project Highlights Strip */}
        <section className="project-highlights" aria-label="Project highlights">
          <div className="highlights-title">Project Highlights</div>

          <div className="highlight-item">
            <span className="highlight-icon" aria-hidden="true">▣</span>
            <div>
              <small>Property Type</small>
              <strong>Commercial + Suites</strong>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon" aria-hidden="true">⌖</span>
            <div>
              <small>Location</small>
              <strong>Alpha II, Greater Noida</strong>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon" aria-hidden="true">▤</span>
            <div>
              <small>Project Name</small>
              <strong>Alpha Grand Commercial</strong>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon" aria-hidden="true">♙</span>
            <div>
              <small>Configuration</small>
              <strong>Retail Shops / Food Court</strong>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon" aria-hidden="true">▢</span>
            <div>
              <small>Project Status</small>
              <strong>Under Development</strong>
            </div>
          </div>

          <div className="highlight-item">
            <span className="highlight-icon" aria-hidden="true">✓</span>
            <div>
              <small>RERA</small>
              <strong>{SITE.reraNumber}</strong>
            </div>
          </div>
        </section>

        {/* Choose Your Ideal Space — Retail Shops (Commercial) + Studio Apartments Link */}
        <section id="retail-shops" className="ideal-space-section">
          <div className="ais-heading">
            <span>EXPLORE ALPHA GRAND</span>
            <h2>Choose Your Ideal Space</h2>
            <p className="ais-subnote">Find the right space for your business or lifestyle in Alpha 2, Greater Noida.</p>
          </div>

          <div className="ais-grid">
            <article className="ais-card">
              <button
                type="button"
                className="ais-image media-zoom-btn"
                data-full="/images/retail-storefront-1400w.webp"
                data-alt="Alpha Grand Commercial Retail Shops in Alpha 2, Greater Noida"
                aria-label="Enlarge Retail Shops image"
              >
                <Image
                  src="/images/retail-storefront-1400w.webp"
                  alt="Alpha Grand Retail Shops"
                  width={1400}
                  height={1050}
                  sizes="(max-width: 820px) 100vw, 24vw"
                  loading="lazy"
                />
                <span className="ais-badge-tag mono">COMMERCIAL</span>
              </button>
              <div className="ais-content">
                <div className="ais-kicker mono">FOR BUSINESS OWNERS &amp; BRANDS</div>
                <h3>RETAIL SHOPS</h3>
                <p>Well-planned retail spaces designed for brands, retailers and entrepreneurs.</p>
                <ul>
                  <li>Prime Alpha 2 location</li>
                  <li>Modern shop spaces</li>
                  <li>Visibility and frontage</li>
                  <li>Business-friendly environment</li>
                </ul>
                <div className="ais-buttons">
                  <button
                    type="button"
                    className="btn btn-dark popup-trigger"
                    data-project="Alpha Grand Commercial (Retail Shops)"
                    data-download-type="Retail Shops Price List & Floor Plan"
                  >
                    Enquire About Shops
                  </button>
                </div>
              </div>
            </article>

            <article className="ais-card">
              <button
                type="button"
                className="ais-image media-zoom-btn"
                data-full="/images/studio-interior-1400w.webp"
                data-alt="Alpha Grand Luxury Suites"
                aria-label="Enlarge Luxury Suites image"
              >
                <Image
                  src="/images/studio-interior-1400w.webp"
                  alt="Alpha Grand Luxury Suites"
                  width={1400}
                  height={1050}
                  sizes="(max-width: 820px) 100vw, 24vw"
                  loading="lazy"
                />
                <span className="ais-badge-tag mono">PREMIUM SUITES</span>
              </button>
              <div className="ais-content">
                <div className="ais-kicker mono">FOR PERSONAL USE &amp; INVESTMENT</div>
                <h3>LUXURY SUITES</h3>
                <p>Explore thoughtfully planned luxury suites with contemporary hospitality interiors.</p>
                <ul>
                  <li>Efficient 594 sq. ft. suite configuration</li>
                  <li>Contemporary hospitality interiors</li>
                  <li>Practical, high-yield layouts</li>
                  <li>Suitable for personal use or investment</li>
                </ul>
                <div className="ais-buttons">
                  <Link href="/property/alpha-grand-studio-apartment" className="btn btn-primary">
                    Explore Luxury Suites &rarr;
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Featured Properties (Direct Links to Page-Wise Experiences) */}
        <section id="featured-projects" className="featured-projects-section">
          <div className="wrap">
            <div className="head-row" style={{ marginBottom: 28 }}>
              <div>
                <div className="eyebrow dark">Page-Wise Offerings</div>
                <h2>Explore Our Commercial &amp; Suite Properties</h2>
              </div>
              <p className="head-note">
                Choose a property below to view complete specifications, payment plans, and its dedicated enquiry form.
              </p>
            </div>

            <div className="fp-showcase-grid">
              {FEATURED_DEVELOPMENTS.map((proj) => (
                <article key={proj.id} className="fp-project-card">
                  <button
                    type="button"
                    className="fp-project-media media-zoom-btn"
                    data-full={proj.image}
                    data-alt={proj.alt}
                    aria-label={`Enlarge ${proj.title} image`}
                  >
                    <Image
                      src={proj.image}
                      alt={proj.alt}
                      width={1280}
                      height={720}
                      sizes="(max-width: 900px) 100vw, 31vw"
                      loading="lazy"
                    />
                    <span className="fp-project-badge mono">{proj.badge}</span>
                  </button>

                  <div className="fp-project-body">
                    <div className="fp-project-loc mono">{proj.location}</div>
                    <h3>{proj.title}</h3>
                    <p>{proj.summary}</p>

                    <dl className="fp-project-specs">
                      {proj.specs.map((spec) => (
                        <div key={spec.label} className="fp-spec-cell">
                          <dt>{spec.label}</dt>
                          <dd>{spec.value}</dd>
                        </div>
                      ))}
                    </dl>

                    <div className="fp-project-actions">
                      {proj.href.startsWith('/property/') ? (
                        <Link href={proj.href} className="btn btn-primary">
                          {proj.ctaLabel} &rarr;
                        </Link>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-primary popup-trigger"
                          data-project="Alpha Grand Commercial (Retail Shops)"
                          data-download-type="Retail Shops Price List & Brochure"
                        >
                          {proj.ctaLabel}
                        </button>
                      )}
                      <a href={SITE.phoneHref} className="btn btn-outline-dark">
                        Call {SITE.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Project Overview */}
        <section id="overview">
          <div className="wrap">
            <div className="about-grid">
              <div className="about-copy">
                <div className="eyebrow dark">Alpha Grand Commercial</div>
                <h2>Project Overview.</h2>
                <p>
                  Alpha Grand is a commercial development taking shape on the Alpha 2 belt of Greater Noida, built around
                  three uses stacked on one plot: retail shops on the lower levels, a dedicated floor for food and
                  dining, and Luxury Suites on the floors above.
                </p>
                <p>
                  For retail brands, showrooms, and F&amp;B operators, the podium levels offer high-street visibility,
                  mirrored wings around a full-height daylight atrium, wide internal corridors, and wing-wise lift
                  lobbies.
                </p>
                <p>
                  Alpha 2 itself sits close to Pari Chowk, one of Greater Noida&apos;s better-known junctions, with the
                  Noida–Greater Noida Expressway and Yamuna Expressway both within easy reach — along the corridor
                  leading toward Noida International Airport at Jewar.
                </p>
              </div>
              <div className="about-media">
                <button
                  type="button"
                  className="media-zoom-btn"
                  data-full="/images/overview-elevation-1200w.webp"
                  data-alt="Alpha Grand angled architectural elevation view in Alpha 2, Greater Noida"
                  aria-label="Enlarge Alpha Grand architectural elevation"
                >
                  <Image
                    src="/images/overview-elevation-1200w.webp"
                    alt="Alpha Grand angled architectural elevation view"
                    width={1200}
                    height={1200}
                    sizes="(max-width: 860px) 100vw, 48vw"
                    loading="lazy"
                  />
                  <span className="zoom-badge mono" aria-hidden="true">Click to Zoom</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Amenities */}
        <section id="amenities" className="defer-render">
          <div className="wrap">
            <div className="head-row">
              <h2>Amenities.</h2>
              <p className="head-note">
                What&apos;s planned into the building itself — from the basics retail visitors expect to lifestyle
                features on the upper floors.
              </p>
            </div>
          </div>
          <div className="amenity-grid">
            {AMENITIES.map((item) => (
              <div className="amenity" key={item.title}>
                <div className="icon-badge" aria-hidden="true">
                  {item.icon}
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Floor Plans */}
        <section className="section-dark defer-render" id="floorplans">
          <div className="wrap">
            <div className="head-row">
              <h2>Commercial Floor Plans.</h2>
              <p className="head-note">
                Four of the tower&apos;s plans — from the anchor-store level to the dedicated dining floor.
              </p>
            </div>
            <div className="fp-grid">
              {FLOOR_PLANS.map((fp) => (
                <button key={fp.title} type="button" className="fp-item" data-full={fp.src} data-alt={fp.alt}>
                  <div className="fp-img-wrap">
                    <img src={fp.src} alt={fp.alt} width={fp.width} height={fp.height} loading="lazy" decoding="async" />
                  </div>
                  <div className="fp-cap">
                    <strong>{fp.title}</strong>
                    <span>{fp.desc}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="section-cta-center">
              <a
                href="#contacts"
                className="btn btn-primary popup-trigger"
                data-project="Alpha Grand Commercial (Retail Shops)"
                data-download-type="Commercial Floor Plans"
              >
                Get Floor Plan Details
              </a>
            </div>
          </div>
        </section>

        {/* Retail & Commercial Pricing (Only Retail/Commercial here — Studio has its own page!) */}
        <section id="pricing" className="defer-render">
          <div className="wrap">
            <div className="head-row">
              <h2>Retail &amp; Commercial Pricing.</h2>
              <p className="head-note">
                Explore the available retail, showroom, food court, and banquet formats. Contact our team for the latest
                prices and availability.
              </p>
            </div>

            <div className="pricing-grid">
              <div className="pricing-table-wrap">
                <table className="pricing-table">
                  <thead>
                    <tr>
                      <th scope="col">Floor</th>
                      <th scope="col">Format</th>
                      <th scope="col">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PRICING_ROWS.map((row) => (
                      <tr key={row.floor}>
                        <td data-label="Floor">
                          <strong>{row.floor}</strong>
                          <small>{row.sub}</small>
                        </td>
                        <td data-label="Format">{row.format}</td>
                        <td data-label="Price">
                          <a
                            href="#contacts"
                            className="btn btn-primary popup-trigger"
                            data-project="Alpha Grand Commercial (Retail Shops)"
                            data-download-type={row.doc}
                          >
                            Price on Request
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <aside className="full-form pricing-form-card">
                <h3>Get Commercial Downloads</h3>
                <p className="lead-sub">
                  Access the latest Alpha Grand retail information. Select a document below to receive it from our sales
                  team.
                </p>
                <div className="download-actions">
                  <a
                    href="#contacts"
                    className="btn btn-primary btn-block popup-trigger"
                    data-project="Alpha Grand Commercial (Retail Shops)"
                    data-download-type="Retail Price List"
                  >
                    Download Retail Price List
                  </a>
                  <a
                    href="#contacts"
                    className="btn btn-dark btn-block popup-trigger"
                    data-project="Alpha Grand Commercial (Retail Shops)"
                    data-download-type="Commercial Brochure"
                  >
                    Download Brochure
                  </a>
                  <a
                    href="#contacts"
                    className="btn btn-dark btn-block popup-trigger"
                    data-project="Alpha Grand Commercial (Retail Shops)"
                    data-download-type="Commercial Floor Plans"
                  >
                    Download Floor Plans
                  </a>
                </div>
                <p className="consent-line">
                  Looking for pre-leased suites? Visit our dedicated{' '}
                  <Link href="/property/alpha-grand-studio-apartment" style={{ textDecoration: 'underline', color: 'var(--copper-500)' }}>
                    Alpha Grand Suites
                  </Link>{' '}
                  or{' '}
                  <Link href="/property/patliputra-signature-park" style={{ textDecoration: 'underline', color: 'var(--copper-500)' }}>
                    Patliputra Signature Park
                  </Link>{' '}
                  page.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* Why Invest */}
        <section id="invest" className="defer-render">
          <div className="wrap">
            <div className="head-row">
              <h2>Why buyers are looking at Alpha 2.</h2>
              <p className="head-note">
                A summary of the location and project factors buyers typically weigh — for you to verify and judge
                independently.
              </p>
            </div>
            <div className="invest-grid">
              {INVEST_POINTS.map((pt) => (
                <div className="invest-item" key={pt.num}>
                  <span className="num">{pt.num}</span>
                  <h3>{pt.title}</h3>
                  <p>{pt.body}</p>
                </div>
              ))}
            </div>
            <p className="invest-disclaimer">
              These are general observations about the location and project format, not investment advice or a promise of
              returns. Real estate values, rental yields, and appreciation are subject to market conditions and are
              never guaranteed. Please conduct your own due diligence, verify all project documents on the UP RERA
              portal, and consult an independent financial advisor before making any investment decision.
            </p>
          </div>
        </section>

        {/* Location & Connectivity (with Alpha Grand Sector Alpha 2 Map) */}
        <section className="ph-connect defer-render" id="location" aria-label="Location and connectivity">
          <div className="wrap">
            <div className="ac-row">
              <div>
                <h2>A Location That Connects You</h2>
                <button
                  type="button"
                  className="ac-map media-zoom-btn"
                  style={{ width: '100%', height: 220 }}
                  data-full="/images/alpha-grand-location-map-1400w.webp"
                  data-alt="Alpha Grand Sector Alpha 2 Greater Noida location map"
                  aria-label="Enlarge Alpha Grand Sector Alpha 2 location map"
                >
                  <Image
                    src="/images/alpha-grand-location-map-960w.webp"
                    alt="Alpha Grand Sector Alpha 2 Greater Noida location map"
                    width={960}
                    height={627}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    loading="lazy"
                  />
                </button>
              </div>

              <div className="ac-list">
                <h3>Key Connectivity</h3>
                <ul>
                  <li><span>🚇 Alpha 1 Metro Station</span><span>Nearby</span></li>
                  <li><span>🚇 Pari Chowk Metro Station</span><span>Nearby</span></li>
                  <li><span>🚇 Delta 1 Metro Station</span><span>Nearby</span></li>
                  <li><span>🛣 Noida–Greater Noida Expressway</span><span>Accessible</span></li>
                  <li><span>🛣 Yamuna Expressway</span><span>Accessible</span></li>
                </ul>
                <a
                  className="ac-btn"
                  href="https://www.google.com/maps/search/?api=1&query=Alpha+Grand+Alpha+2+Greater+Noida"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Directions
                </a>
              </div>

              <div>
                <h3>Nearby Destinations</h3>
                <div className="ac-grid">
                  <div className="ac-card">
                    <div className="ac-icon" aria-hidden="true">🏢</div>
                    <div><strong>Business Hubs</strong><small>Alpha 2 Commercial Belt</small></div>
                  </div>
                  <div className="ac-card">
                    <div className="ac-icon" aria-hidden="true">🚘</div>
                    <div><strong>Transport</strong><small>Metro &amp; Road Connectivity</small></div>
                  </div>
                  <div className="ac-card">
                    <div className="ac-icon" aria-hidden="true">🛍️</div>
                    <div><strong>Shopping &amp; Retail</strong><small>Alpha 2 Main Market</small></div>
                  </div>
                  <div className="ac-card">
                    <div className="ac-icon" aria-hidden="true">🍽️</div>
                    <div><strong>Food &amp; Dining</strong><small>IThums Galleria</small></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="defer-render">
          <div className="wrap">
            <div className="head-row">
              <h2>Our Gallery.</h2>
              <p className="head-note">
                Alpha Grand&apos;s stepped-terrace facade and high-street retail promenade, previewed from multiple
                angles.
              </p>
            </div>
            <div className="gallery-grid">
              <button
                type="button"
                className="gallery-item g-main"
                data-full="/images/front-elevation-1150w.webp"
                data-alt="Alpha Grand front elevation, 3D render"
              >
                <Image
                  src="/images/front-elevation-1150w.webp"
                  alt="Alpha Grand front elevation, 3D render"
                  width={1150}
                  height={1379}
                  sizes="(max-width: 760px) 100vw, 52vw"
                  loading="lazy"
                />
                <div className="g-cap">01 — FRONT ELEVATION</div>
              </button>

              <button
                type="button"
                className="gallery-item"
                data-full="/images/rooftop-lounge-1400w.webp"
                data-alt="Alpha Grand rooftop lounge garden, 3D render"
              >
                <Image
                  src="/images/rooftop-lounge-1400w.webp"
                  alt="Alpha Grand rooftop lounge garden, 3D render"
                  width={1400}
                  height={933}
                  sizes="(max-width: 760px) 100vw, 38vw"
                  loading="lazy"
                />
                <div className="g-cap">02 — ROOFTOP LOUNGE &amp; GARDEN</div>
              </button>

              <button
                type="button"
                className="gallery-item"
                data-full="/images/commercial-facade-1400w.webp"
                data-alt="Alpha Grand commercial facade and retail floor elevation"
              >
                <Image
                  src="/images/commercial-facade-1400w.webp"
                  alt="Alpha Grand commercial facade and retail floor elevation"
                  width={1400}
                  height={1050}
                  sizes="(max-width: 760px) 100vw, 38vw"
                  loading="lazy"
                />
                <div className="g-cap">03 — COMMERCIAL FACADE &amp; RETAIL FLOORS</div>
              </button>
            </div>

            <div className="gallery-grid-secondary">
              <button
                type="button"
                className="gallery-item"
                data-full="/images/outdoor-plaza-1400w.webp"
                data-alt="Alpha Grand outdoor retail plaza"
              >
                <Image
                  src="/images/outdoor-plaza-1400w.webp"
                  alt="Alpha Grand outdoor retail plaza"
                  width={1400}
                  height={1050}
                  sizes="(max-width: 760px) 100vw, 31vw"
                  loading="lazy"
                />
                <div className="g-cap">04 — OUTDOOR RETAIL PLAZA</div>
              </button>

              <button
                type="button"
                className="gallery-item"
                data-full="/images/retail-storefront-1400w.webp"
                data-alt="Alpha Grand luxury retail storefront"
              >
                <Image
                  src="/images/retail-storefront-1400w.webp"
                  alt="Alpha Grand luxury retail storefront"
                  width={1400}
                  height={1050}
                  sizes="(max-width: 760px) 100vw, 31vw"
                  loading="lazy"
                />
                <div className="g-cap">05 — LUXURY RETAIL STOREFRONT</div>
              </button>

              <button
                type="button"
                className="gallery-item"
                data-full="/images/alpha-grand-location-map-1400w.webp"
                data-alt="Alpha Grand Sector Alpha 2 Location Map"
              >
                <Image
                  src="/images/alpha-grand-location-map-960w.webp"
                  alt="Alpha Grand Sector Alpha 2 Location Map"
                  width={960}
                  height={627}
                  sizes="(max-width: 760px) 100vw, 31vw"
                  loading="lazy"
                />
                <div className="g-cap">06 — ALPHA 2 LOCATION MAP</div>
              </button>
            </div>
          </div>
        </section>

        {/* Contact Us — Commercial / Retail Only */}
        <section className="cta-section defer-render" id="contacts">
          <div className="wrap">
            <div className="cta-grid">
              <div className="cta-copy">
                <div className="eyebrow">Contact Us</div>
                <h2>Get Commercial Details &amp; Pricing</h2>
                <p>
                  Fill in your details to receive the latest retail shop price list, floor plans, and project
                  information. Our team will contact you shortly to assist with your site visit.
                </p>
                <div className="rera-box">
                  <span className="mono">RERA Registration</span>
                  <strong>{SITE.reraNumber}</strong>
                </div>
              </div>

              <ContactFormCard
                fixedProject="Alpha Grand Commercial (Retail Shops)"
                subtitle="Alpha Grand Greater Noida | Retail Shops & Food Court"
                submitLabel="Request Retail Price List & Floor Plans"
                requestedDocument="Alpha Grand Commercial — Price List & Floor Plans"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="defer-render" aria-label="Frequently asked questions">
          <div className="wrap">
            <div className="head-row">
              <h2>Frequently asked questions.</h2>
            </div>
            <div className="faq-list">
              <details name="faq" open>
                <summary>
                  <span>What is Alpha Grand Commercial?</span>
                  <span className="plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-a">
                  <p>
                    Alpha Grand is a commercial development on the Alpha 2 belt of Greater Noida, planned with
                    high-street retail shops, anchor stores, and a dedicated food court and banquet floor, developed
                    under UP RERA registration ({SITE.reraNumber}).
                  </p>
                </div>
              </details>

              <details name="faq">
                <summary>
                  <span>Where can I view Alpha Grand Suites &amp; Patliputra Signature Park?</span>
                  <span className="plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-a">
                  <p>
                    Each property has its own dedicated page:{' '}
                    <Link href="/property/alpha-grand-studio-apartment" style={{ textDecoration: 'underline', color: 'var(--copper-500)' }}>
                      Alpha Grand Suites
                    </Link>{' '}
                    and{' '}
                    <Link href="/property/patliputra-signature-park" style={{ textDecoration: 'underline', color: 'var(--copper-500)' }}>
                      Patliputra Signature Park
                    </Link>
                    .
                  </p>
                </div>
              </details>

              <details name="faq">
                <summary>
                  <span>What is the RERA registration number?</span>
                  <span className="plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-a">
                  <p>
                    Alpha Grand is registered under UP RERA as <strong>{SITE.reraNumber}</strong>. You can
                    independently verify this registration on{' '}
                    <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', color: 'var(--copper-500)' }}>
                      up-rera.in
                    </a>
                    .
                  </p>
                </div>
              </details>

              <details name="faq">
                <summary>
                  <span>What retail formats are available?</span>
                  <span className="plus" aria-hidden="true">+</span>
                </summary>
                <div className="faq-a">
                  <p>
                    Anchor stores and shops on the lower ground floor, high-street retail on the ground floor,
                    showrooms on floors 1–3, and restaurant/banquet halls on the fourth floor.
                  </p>
                </div>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-legal">
            <p>
              <strong>Project RERA Registration No.: {SITE.reraNumber}.</strong> Verify project registration, sanctioned
              plans, and promoter details on the official UP RERA portal at{' '}
              <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer">
                up-rera.in
              </a>{' '}
              before making any payment or booking decision.
            </p>
            <p>
              This website is an authorised marketing/information page for Alpha Grand and partner suite offerings on
              propertyhaven.in. Images used are 3D architectural renders for representation only. Layouts,
              specifications, amenities, sizes, availability, and prices are indicative and subject to change without
              notice.
            </p>
          </div>

          <div className="footer-contact-social">
            <div className="footer-contact">
              <h3>Contact Us</h3>
              <a href={SITE.phoneHref} className="footer-phone">
                <span className="footer-phone-icon" aria-hidden="true">&#9742;</span>
                {SITE.phoneDisplay}
              </a>
            </div>

            <div className="footer-social">
              <h3>Properties</h3>
              <div className="foot-bottom-links">
                <Link href="/">Commercial</Link>
                <Link href="/property/alpha-grand-studio-apartment">Alpha Grand Suites</Link>
                <Link href="/hotel-suite-investment">Hotel Suite Investment</Link>
                <Link href="/property/patliputra-signature-park">Patliputra Signature Park</Link>
              </div>
            </div>
          </div>

          <div className="foot-bottom">
            <span>&copy; 2026 Alpha Grand · propertyhaven.in. All rights reserved.</span>
            <div className="foot-bottom-links">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms-and-condition">Terms &amp; Conditions</Link>
              <Link href="/disclaimer">Disclaimer</Link>
              <Link href="/admin">Leads Portal</Link>
            </div>
          </div>
        </div>
      </footer>

      <InteractiveDialogs
        defaultProject="Alpha Grand Commercial (Retail Shops)"
        defaultSubtitle="Commercial Retail Shops & Food Court — Sector Alpha 2, Greater Noida."
      />
    </>
  );
}
