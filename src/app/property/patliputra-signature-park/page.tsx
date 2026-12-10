import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import StudioAssessmentForm, { PATLIPUTRA_BUDGET_OPTIONS } from '@/components/StudioAssessmentForm';
import ContactFormCard from '@/components/ContactFormCard';
import InteractiveDialogs from '@/components/InteractiveDialogs';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Patliputra Signature Park | Studio Apartments on Yamuna Expressway near Jewar Airport',
  description:
    'Explore studio apartments, 1 & 2 BHK residences, business suites, and retail spaces at Patliputra Signature Park on Yamuna Expressway near Noida International Airport (Jewar) & Film City. UP RERA: UPRERAPRJ422327/10/2024.',
  alternates: { canonical: '/property/patliputra-signature-park' }
};

const PATLIPUTRA_AMENITIES = [
  { title: 'CCTV Surveillance', desc: 'Comprehensive round-the-clock camera coverage across common areas.' },
  { title: '3-Tier Security', desc: 'Controlled entry gates, lobby verification, and tower access security.' },
  { title: '24×7 Power Backup', desc: 'Continuous power backup for residences, studio suites, and retail.' },
  { title: 'Open Gym & Yoga Deck', desc: 'Dedicated outdoor fitness zone, yoga deck, and meditation garden.' },
  { title: 'Swimming Pool', desc: 'Resort-style swimming pool and leisure deck for residents.' },
  { title: 'Landscaped Garden & Parking', desc: 'Green landscaped central belt alongside ample resident & visitor parking.' }
];

const CONNECTIVITY = [
  ['Metro Station', '2 mins'],
  ['Pari Chowk', '2 mins'],
  ['Gautam Buddha University', '4 mins'],
  ['FNG Corridor', '5 mins'],
  ['Buddh International Circuit', '5 mins'],
  ['Noida International Airport (Jewar)', '10 mins'],
  ['Noida Film City', '15 mins'],
  ['DND Flyway', '18 mins']
];

const MEGA_PROJECTS = [
  'Patanjali Food Park',
  'Logistics Hub',
  'F1 Race Course (Buddh Circuit)',
  'International Film City',
  'YEIDA Cyberpark',
  'Semiconductor & Electronics Hub',
  'Delhi–Varanasi Bullet Train Corridor',
  'Defence & Transport Corridor'
];

export default function PatliputraSignatureParkPage() {
  return (
    <>
      <Navbar currentProject="Patliputra Signature Park" />

      <main>
        {/* Dedicated Patliputra Hero + Patliputra-Only 3-Step Form (NO dropdown) */}
        <header className="hero-showcase" id="home">
          <div className="hero-slides">
            <div className="hero-slide is-active">
              <img
                src="/images/patliputra-banner-1920w.webp"
                alt="Patliputra Signature Park studio apartments on Yamuna Expressway near Jewar Airport"
                fetchPriority="high"
                decoding="async"
              />
              <div className="hero-backdrop-gradient" aria-hidden="true" />
            </div>
          </div>

          <div className="wrap hero-foreground">
            <div className="hero-left">
              <div className="hero-eyebrow-pill mono">PATLIPUTRA SIGNATURE PARK · YAMUNA EXPRESSWAY</div>
              <h1 className="hero-title">
                Studio Apartments Near <span>Jewar Airport</span>
              </h1>
              <p className="hero-subtitle">
                Thoughtfully designed mixed-use development along the Yamuna Expressway bringing together studio
                apartments, 1 &amp; 2 BHK residences, business suites, offices, and retail near Noida International
                Airport &amp; International Film City.
              </p>

              <div className="hero-feature-pills">
                <span className="hero-feature-pill"><span className="pill-dot" />₹9,990 / Sq. Ft.* BSP</span>
                <span className="hero-feature-pill"><span className="pill-dot" />50 | 25 | 25* Payment Plan</span>
                <span className="hero-feature-pill"><span className="pill-dot" />UPRERA Registered</span>
              </div>

              <div className="hero-mini-specs">
                <div className="hero-mini-spec"><small>Starting Price</small><strong>₹9,990 / Sq. Ft.*</strong></div>
                <div className="hero-mini-spec"><small>Payment Plan</small><strong>50 | 25 | 25*</strong></div>
                <div className="hero-mini-spec"><small>Property Type</small><strong>Studio, 1 &amp; 2 BHK</strong></div>
                <div className="hero-mini-spec"><small>UP RERA No.</small><strong>{SITE.patliputraRera}</strong></div>
              </div>

              <div className="hero-cta-row">
                <a href="#overview" className="btn btn-primary">
                  Explore Patliputra &rarr;
                </a>
                <a href={SITE.phoneHref} className="btn btn-hero-outline">
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="hero-right">
              <StudioAssessmentForm
                fixedProject="Patliputra Signature Park"
                formTitle="Patliputra Signature Park Enquiry"
                formSubtitle="Yamuna Expressway Studios & 1/2 BHK — Tell us your preferences"
                budgetOptions={PATLIPUTRA_BUDGET_OPTIONS}
                submitLabel="Get Patliputra Price List"
                requestedDocument="Patliputra Signature Park — Brochure & Price List"
              />
            </div>
          </div>
        </header>

        {/* Overview */}
        <section id="overview" style={{ background: '#ffffff' }}>
          <div className="wrap">
            <div className="about-grid">
              <div className="about-copy">
                <div className="eyebrow dark">Yamuna Expressway · Near Jewar Airport</div>
                <h2>Patliputra Signature Park</h2>
                <p>
                  Set alongside a green belt on the Yamuna Expressway, Patliputra Signature Park offers a connected
                  urban lifestyle with rapid access to Noida International Airport (Jewar), the upcoming International
                  Film City, and major YEIDA business and institutional hubs.
                </p>
                <p>
                  Designed for modern homebuyers, professionals, and investors, the development blends studio
                  apartments and 1 &amp; 2 BHK residences with business suites, offices, and high-street retail.
                </p>
                <p style={{ fontSize: 12.5, color: 'var(--ink-700)', opacity: 0.8 }}>
                  *Note: Starting price ₹9,990/sq. ft. is BSP only; PLC, EDC/IDC, FFC, IFMS, car parking, club
                  membership, lease rent, power backup &amp; taxes are extra as applicable.
                </p>
              </div>

              <div className="about-media">
                <button
                  type="button"
                  className="media-zoom-btn"
                  data-full="/images/patliputra-banner-1920w.webp"
                  data-alt="Patliputra Signature Park architectural view on Yamuna Expressway"
                >
                  <Image
                    src="/images/patliputra-banner-1280w.webp"
                    alt="Patliputra Signature Park architectural view"
                    width={1280}
                    height={720}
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
        <section id="amenities">
          <div className="wrap">
            <div className="head-row">
              <h2>Amenities That Elevate Your Lifestyle</h2>
              <p className="head-note">Planned lifestyle, wellness, security, and convenience features across the development.</p>
            </div>
            <div className="invest-grid">
              {PATLIPUTRA_AMENITIES.map((item, idx) => (
                <div className="invest-item" key={item.title}>
                  <span className="num">0{idx + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Connectivity & Mega Projects */}
        <section className="ph-connect" id="location">
          <div className="wrap">
            <div className="ac-row">
              <div className="ac-list">
                <h2>Connectivity Highlights</h2>
                <ul>
                  {CONNECTIVITY.map(([place, time]) => (
                    <li key={place}>
                      <span>{place}</span>
                      <span>{time}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3>Mega Projects Nearby (YEIDA Corridor)</h3>
                <div className="ac-grid">
                  {MEGA_PROJECTS.map((proj) => (
                    <div className="ac-card" key={proj}>
                      <div className="ac-icon" aria-hidden="true">✦</div>
                      <div><strong>{proj}</strong><small>Yamuna Expressway Belt</small></div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3>Also Explore</h3>
                <div className="fp-project-card" style={{ boxShadow: 'none' }}>
                  <div className="fp-project-body">
                    <div className="fp-project-loc mono">Alpha 2, Greater Noida</div>
                    <h3>Alpha Grand Suites</h3>
                    <p>594 sq. ft. pre-leased suite with Country Inn Premier collaboration &amp; ₹70,000* stated monthly rent.</p>
                    <Link href="/property/alpha-grand-studio-apartment" className="btn btn-primary">
                      View Alpha Grand Suites &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Patliputra-Only Contact Form */}
        <section className="cta-section" id="contacts">
          <div className="wrap">
            <div className="cta-grid">
              <div className="cta-copy">
                <div className="eyebrow">Patliputra Signature Park</div>
                <h2>Interested in Patliputra Signature Park?</h2>
                <p>
                  Submit your details to receive the latest price list, 50|25|25* payment plan brochure, and schedule a
                  personalised site visit.
                </p>
                <div className="rera-box">
                  <span className="mono">UP RERA Registration</span>
                  <strong>{SITE.patliputraRera}</strong>
                </div>
              </div>

              <ContactFormCard
                fixedProject="Patliputra Signature Park"
                subtitle="Patliputra Signature Park | Yamuna Expressway near Jewar Airport"
                submitLabel="Request Patliputra Brochure & Price List"
                requestedDocument="Patliputra Signature Park — Brochure & Price List"
              />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-legal">
            <p>
              <strong>Patliputra Signature Park UP RERA No.: {SITE.patliputraRera}.</strong> Verify registration details on{' '}
              <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer">up-rera.in</a>.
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
            <div className="foot-bottom-links">
              <Link href="/">Commercial Home</Link>
              <Link href="/property/alpha-grand-studio-apartment">Alpha Grand Suites</Link>
            </div>
          </div>
          <div className="foot-bottom">
            <span>&copy; 2026 Property Haven · propertyhaven.in</span>
            <div className="foot-bottom-links">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms-and-condition">Terms &amp; Conditions</Link>
              <Link href="/disclaimer">Disclaimer</Link>
            </div>
          </div>
        </div>
      </footer>

      <InteractiveDialogs
        defaultProject="Patliputra Signature Park"
        defaultSubtitle="Studio Apartments on Yamuna Expressway near Jewar Airport."
      />
    </>
  );
}
