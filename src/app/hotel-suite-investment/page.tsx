import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import StudioAssessmentForm from '@/components/StudioAssessmentForm';
import ContactFormCard from '@/components/ContactFormCard';
import InteractiveDialogs from '@/components/InteractiveDialogs';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    absolute: 'Hotel Suite Investment in India | Alpha 2 Greater Noida | Property Haven'
  },
  description:
    'Explore hotel suite investment in India with Alpha Grand, Greater Noida. Discover hotel room investment, hospitality real estate and pre-leased property opportunities. Request details from PropertyHaven.',
  alternates: { canonical: '/hotel-suite-investment' },
  openGraph: {
    title: 'Hotel Suite Investment in India | Alpha 2 Greater Noida | Property Haven',
    description:
      'Explore hotel suite investment in India with Alpha Grand, Greater Noida. Discover hotel room investment, hospitality real estate and pre-leased property opportunities. Request details from PropertyHaven.',
    url: `${SITE.url}/hotel-suite-investment/`,
    images: [
      {
        url: '/images/country-inn-hotel-hero-1400w.webp',
        width: 1400,
        height: 788,
        alt: 'Hotel Country Inn Suites & Alpha Grand Hospitality Investment, Alpha 2 Greater Noida'
      }
    ]
  }
};

const HIGHLIGHTS = [
  { label: 'Location', value: 'Alpha 2, Greater Noida, Uttar Pradesh' },
  { label: 'Property Type', value: 'Premium Commercial Studio' },
  { label: 'Unit Size', value: '594 Sq. Ft. Super Area' },
  { label: 'Investment Model', value: 'Pre-Leased Property, subject to lease documentation' },
  { label: 'Hospitality Collaboration', value: 'Country Inn Premier, subject to verification of applicable agreements' }
];

const EVALUATION_CONSIDERATIONS = [
  {
    title: 'Hospitality Management Structure',
    desc: 'Assess the hotel operator agreement, hospitality management responsibilities, and service standards.'
  },
  {
    title: 'Rental & Income Arrangement',
    desc: 'Review lease duration, rental commencement, escalation terms, income distribution, and management charges.'
  },
  {
    title: 'Commercial Location & Demand',
    desc: 'Evaluate business travel demand, nearby commercial hubs, competing hospitality supply, and accessibility.'
  },
  {
    title: 'Legal Ownership & Exit Terms',
    desc: 'Verify legal ownership documentation, operating performance factors, personal-use clauses, and resale conditions.'
  }
];

const PAYMENT_MILESTONES = [
  { step: 'As per the project payment schedule', pct: '50%' },
  { step: 'Upon completion of top-floor construction', pct: '25%' },
  { step: 'At possession', pct: '25%' }
];

const COMPARISON_ITEMS = [
  {
    factor: 'Operating & Lease Structure',
    hotelSuite: 'Operates under hotel management or commercial lease agreements with a hospitality operator.',
    servicedApt: 'May follow varied residential/commercial usage, operator rental-pool, or flexible lease structures.'
  },
  {
    factor: 'Management & Maintenance',
    hotelSuite: 'Managed around hospitality standards with defined operator responsibilities and charges.',
    servicedApt: 'Maintenance, furnishing, and management responsibilities vary by operator or owner association.'
  },
  {
    factor: 'Personal Use & Resale Conditions',
    hotelSuite: 'Usage and resale are governed by the specific hotel lease and ownership contract.',
    servicedApt: 'Personal-stay flexibility, rental distribution, and exit rules depend on project agreements.'
  }
];

export default function HotelSuiteInvestmentPage() {
  return (
    <>
      <Navbar currentProject="Alpha Grand Suites (Hotel Suite Investment)" />

      <main>
        {/* Hero Section + Alpha Grand 3-Step Assessment Form */}
        <header className="hero-showcase" id="home">
          <div className="hero-slides">
            <div className="hero-slide is-active">
              <picture>
                <source media="(max-width: 768px)" srcSet="/images/country-inn-hotel-hero-1024w.webp" />
                <img
                  src="/images/country-inn-hotel-hero-1400w.webp"
                  alt="Hotel Country Inn Suites & Alpha Grand Hospitality Investment in Alpha 2, Greater Noida"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <div className="hero-backdrop-gradient" aria-hidden="true" />
            </div>
          </div>

          <div className="wrap hero-foreground">
            <div className="hero-left">
              <div className="hero-eyebrow-pill mono">ALPHA GRAND SUITES · COUNTRY INN PREMIER COLLABORATION</div>
              <h1 className="hero-title">
                Explore Hotel Room &amp; <span>Suite Investment Opportunities in India</span>
              </h1>
              <p className="hero-subtitle">
                Looking for hotel investment in India or an opportunity to invest in hotel rooms? PropertyHaven
                introduces Alpha Grand Suites, Greater Noida, a hospitality-linked commercial property opportunity for
                investors exploring hotel suite investment, pre-leased properties and hospitality real estate.
              </p>

              <div className="hero-feature-pills">
                <span className="hero-feature-pill"><span className="pill-dot" />594 Sq. Ft. Super Area</span>
                <span className="hero-feature-pill"><span className="pill-dot" />Country Inn Premier</span>
                <span className="hero-feature-pill"><span className="pill-dot" />RERA: {SITE.reraNumber}</span>
              </div>

              <div className="hero-mini-specs">
                <div className="hero-mini-spec"><small>Starting Price</small><strong>₹99 Lakhs* Onwards</strong></div>
                <div className="hero-mini-spec"><small>Booking Amount</small><strong>₹10 Lakhs*</strong></div>
                <div className="hero-mini-spec"><small>Stated Monthly Rental</small><strong>₹70,000* / Month</strong></div>
                <div className="hero-mini-spec"><small>Payment Plan</small><strong>50 | 25 | 25*</strong></div>
              </div>

              <div className="hero-cta-row">
                <a href="#overview" className="btn btn-primary">
                  Get Project Details &rarr;
                </a>
                <a href={SITE.phoneHref} className="btn btn-hero-outline">
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="hero-right">
              <StudioAssessmentForm
                fixedProject="Alpha Grand Suites (Hotel Suite Investment)"
                formTitle="Hotel Suite Investment Enquiry"
                formSubtitle="594 Sq. Ft. Pre-Leased Hospitality Suite — Alpha 2, Greater Noida"
                submitLabel="Get Project Details"
                requestedDocument="Hotel Suite Investment — Project Details & Investment Brochure"
              />
            </div>
          </div>
        </header>

        {/* Overview & Country Inn Hotel Showcase */}
        <section id="overview" style={{ background: '#ffffff' }}>
          <div className="wrap">
            <div className="about-grid">
              <div className="about-copy">
                <div className="eyebrow dark">Alpha Grand, Greater Noida</div>
                <h2>Hotel Suite Investment at Alpha Grand, Greater Noida</h2>
                <p>
                  Located in Alpha 2, Greater Noida, Alpha Grand offers premium studio spaces with a hospitality
                  collaboration featuring Country Inn Premier. Explore an investment model that combines commercial
                  property ownership with hotel-oriented operations, subject to the project&apos;s applicable ownership
                  and lease terms.
                </p>
                <p>
                  Whether you are exploring hotel property investment, branded hotel investment or serviced apartment
                  investment, understanding the property&apos;s income model, management structure and long-term
                  potential is essential.
                </p>
                <p>
                  Alpha Grand presents an opportunity to explore hotel room investment in Greater Noida through premium
                  studio units designed around hospitality and commercial use.
                </p>

                <dl className="fp-project-specs" style={{ marginTop: 20 }}>
                  {HIGHLIGHTS.map((item) => (
                    <div className="fp-spec-cell" key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </div>
                  ))}
                  <div className="fp-spec-cell">
                    <dt>Starting Price</dt>
                    <dd>₹99 Lakhs* Onwards</dd>
                  </div>
                </dl>

                <p style={{ fontSize: 13.5, marginTop: 14 }}>
                  For investors searching for hotel property for sale or hotel investment opportunities in Noida, Alpha
                  Grand offers a property option worth exploring. Request the latest project details, pricing,
                  availability and applicable lease conditions from PropertyHaven.
                </p>
              </div>

              <div className="about-media">
                <button
                  type="button"
                  className="media-zoom-btn"
                  data-full="/images/country-inn-hotel-overview-1200w.webp"
                  data-alt="Country Inn Hospitality Collaboration — Hotel Suite Investment in Greater Noida"
                >
                  <Image
                    src="/images/country-inn-hotel-overview-1200w.webp"
                    alt="Country Inn hotel exterior & hospitality suite collaboration in Greater Noida"
                    width={1200}
                    height={900}
                    sizes="(max-width: 860px) 100vw, 48vw"
                    loading="lazy"
                  />
                  <span className="zoom-badge mono" aria-hidden="true">Click to Zoom</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Why Explore Hotel Property Investment? */}
        <section id="invest">
          <div className="wrap">
            <div className="head-row">
              <div>
                <div className="eyebrow dark">Hospitality Real Estate</div>
                <h2>Why Explore Hotel Property Investment?</h2>
              </div>
              <p className="head-note">
                Hotel property investment offers an alternative to conventional residential rental real estate. Depending
                on the ownership and operating structure, investors may acquire a hotel suite or hospitality-oriented
                unit that is leased to or managed by a hotel operator.
              </p>
            </div>

            <div className="invest-grid">
              {EVALUATION_CONSIDERATIONS.map((item, idx) => (
                <div className="invest-item" key={item.title}>
                  <span className="num">0{idx + 1}</span>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: 28,
                padding: '18px 22px',
                background: '#ffffff',
                border: '1px solid var(--ivory-200)',
                borderLeft: '3px solid var(--copper-500)',
                borderRadius: 6
              }}
            >
              <p style={{ fontSize: 14, color: 'var(--ink-700)', marginBottom: 8 }}>
                Potential considerations include hospitality management, rental arrangements, commercial location and
                long-term property value. However, income and returns depend on contractual terms, operating performance,
                occupancy, expenses and market conditions.
              </p>
              <p style={{ fontSize: 14, color: 'var(--ink-700)' }}>
                Investors should carefully assess the property&apos;s legal ownership, hotel operator agreement,
                management charges, lease duration, income distribution and resale conditions before making an
                investment decision.
              </p>
            </div>
          </div>
        </section>

        {/* Payment Plan (Same as Alpha Grand) */}
        <section id="payment-plan" className="section-dark">
          <div className="wrap">
            <div className="head-row">
              <h2>Attractive Payment Plan (50 | 25 | 25)</h2>
              <p className="head-note">
                Start your booking with an initial amount of ₹10 Lakhs*, subject to the applicable booking terms.
              </p>
            </div>
            <div className="pricing-table-wrap" style={{ maxWidth: 760, margin: '0 auto' }}>
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th scope="col">Payment Milestone</th>
                    <th scope="col">Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {PAYMENT_MILESTONES.map((m) => (
                    <tr key={m.step}>
                      <td data-label="Milestone"><strong>{m.step}</strong></td>
                      <td data-label="Payment"><strong>{m.pct}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="section-cta-center">
              <button
                type="button"
                className="btn btn-primary popup-trigger"
                data-project="Alpha Grand Suites (Hotel Suite Investment)"
                data-download-type="Request Investment Brochure"
              >
                Request Investment Brochure
              </button>
            </div>
          </div>
        </section>

        {/* Hotel Investment in Noida & Greater Noida + Map */}
        <section className="ph-connect" id="location">
          <div className="wrap">
            <div className="head-row" style={{ marginBottom: 28 }}>
              <div>
                <div className="eyebrow dark">Delhi NCR Corridor</div>
                <h2>Hotel Investment in Noida &amp; Greater Noida</h2>
              </div>
              <p className="head-note">
                Greater Noida is an emerging commercial and urban market within the Delhi NCR region. Its business
                districts, educational institutions, residential developments and connectivity make it a location worth
                evaluating for hospitality and commercial real estate investment.
              </p>
            </div>

            <div className="ac-row">
              <div>
                <h3>Alpha Grand · Alpha 2 Location Map</h3>
                <button
                  type="button"
                  className="ac-map media-zoom-btn"
                  style={{ width: '100%', height: 240 }}
                  data-full="/images/alpha-grand-location-map-1400w.webp"
                  data-alt="Alpha Grand Sector Alpha 2 Greater Noida location map"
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
                <h3>Strategic Connectivity</h3>
                <ul>
                  <li><span>Pari Chowk</span><span>Approx. 2 Mins</span></li>
                  <li><span>Pari Chowk Metro Station</span><span>Approx. 3 Mins</span></li>
                  <li><span>India Expo Centre</span><span>Approx. 3 Mins</span></li>
                  <li><span>Jewar International Airport</span><span>Approx. 30 Mins</span></li>
                </ul>
                <p style={{ fontSize: 13, color: '#4A4234', marginTop: 12 }}>
                  For investors considering hotel investment in Noida, important factors include business travel demand,
                  nearby commercial activity, competing hospitality supply, accessibility and the project&apos;s
                  operating model. Alpha Grand, located in Alpha 2, Greater Noida, provides an opportunity to explore a
                  hospitality-linked studio investment in this market.
                </p>
              </div>

              <div>
                <h3>Explore Alpha Grand Suites</h3>
                <div className="fp-project-card" style={{ boxShadow: 'none' }}>
                  <div className="fp-project-body">
                    <div className="fp-project-loc mono">Alpha 2, Greater Noida</div>
                    <h3>Alpha Grand Suites</h3>
                    <p>594 sq. ft. hospitality-led luxury suite with Country Inn Premier collaboration &amp; ₹99 Lakhs* onwards.</p>
                    <Link href="/property/alpha-grand-studio-apartment" className="btn btn-primary">
                      View Alpha Grand Suites &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hotel Suite Investment vs Serviced Apartment Investment */}
        <section id="comparison" style={{ background: '#ffffff' }}>
          <div className="wrap">
            <div className="head-row">
              <div>
                <div className="eyebrow dark">Investor Guide</div>
                <h2>Hotel Suite Investment vs Serviced Apartment Investment</h2>
              </div>
              <p className="head-note">
                Hotel suite investment and serviced apartment investment can involve different ownership and operating
                arrangements. Hotel suites may operate under hotel management or lease agreements, while serviced
                apartments may offer different usage, rental and management structures.
              </p>
            </div>

            <div className="pricing-table-wrap">
              <table className="pricing-table">
                <thead>
                  <tr>
                    <th scope="col">Evaluation Parameter</th>
                    <th scope="col">Hotel Suite Investment</th>
                    <th scope="col">Serviced Apartment Investment</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ITEMS.map((row) => (
                    <tr key={row.factor}>
                      <td data-label="Parameter"><strong>{row.factor}</strong></td>
                      <td data-label="Hotel Suite">{row.hotelSuite}</td>
                      <td data-label="Serviced Apartment">{row.servicedApt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p style={{ marginTop: 18, fontSize: 14, color: 'var(--ink-700)' }}>
              Before investing, compare the legal ownership, income model, expenses, operator responsibilities,
              personal-use restrictions and resale conditions.
            </p>
          </div>
        </section>

        {/* Final CTA & Enquiry Form */}
        <section className="cta-section" id="contacts">
          <div className="wrap">
            <div className="cta-grid">
              <div className="cta-copy">
                <div className="eyebrow">Alpha Grand Suites · PropertyHaven</div>
                <h2>Explore Hotel Investment Opportunities with PropertyHaven</h2>
                <p>
                  Searching for hotel suite investment in India, hotel room investment opportunities, branded hotel
                  investment or serviced apartments for sale? Connect with PropertyHaven to explore Alpha Grand Suites,
                  Greater Noida, and request current pricing, project specifications, lease details and investment
                  information.
                </p>

                <div className="hero-cta-row" style={{ marginTop: 22 }}>
                  <button
                    type="button"
                    className="btn btn-primary popup-trigger"
                    data-project="Alpha Grand Suites (Hotel Suite Investment)"
                    data-download-type="Get Project Details"
                  >
                    Get Project Details
                  </button>
                  <button
                    type="button"
                    className="btn btn-hero-outline popup-trigger"
                    data-project="Alpha Grand Suites (Hotel Suite Investment)"
                    data-download-type="Request Investment Brochure"
                  >
                    Request Investment Brochure
                  </button>
                  <button
                    type="button"
                    className="btn btn-hero-outline popup-trigger"
                    data-project="Alpha Grand Suites (Hotel Suite Investment)"
                    data-download-type="Book a Site Visit"
                  >
                    Book a Site Visit
                  </button>
                </div>

                <div className="rera-box">
                  <span className="mono">UP RERA Registration</span>
                  <strong>{SITE.reraNumber}</strong>
                </div>
              </div>

              <ContactFormCard
                fixedProject="Alpha Grand Suites (Hotel Suite Investment)"
                subtitle="Hotel Suite Investment | Alpha Grand Suites, Alpha 2, Greater Noida"
                submitLabel="Get Project Details"
                requestedDocument="Hotel Suite Investment — Project Details & Investment Brochure"
              />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <div className="foot-legal">
            <p>
              <strong>Project RERA Registration No.: {SITE.reraNumber}.</strong> Verify project registration on{' '}
              <a href={SITE.reraUrl} target="_blank" rel="noopener noreferrer">up-rera.in</a>.
            </p>
            <p>
              All investment information is subject to verification of project documents and applicable contractual terms.
              Rental income and returns are not guaranteed. Property investment involves financial and market risks.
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
              <Link href="/hotel-suite-investment">Hotel Suite Investment</Link>
              <Link href="/property/patliputra-signature-park">Patliputra Signature Park</Link>
            </div>
          </div>
          <div className="foot-bottom">
            <span>&copy; 2026 Alpha Grand · propertyhaven.in</span>
            <div className="foot-bottom-links">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms-and-condition">Terms &amp; Conditions</Link>
              <Link href="/disclaimer">Disclaimer</Link>
            </div>
          </div>
        </div>
      </footer>

      <InteractiveDialogs
        defaultProject="Alpha Grand Suites (Hotel Suite Investment)"
        defaultSubtitle="Hotel Suite Investment at Alpha Grand, Alpha 2, Greater Noida."
      />
    </>
  );
}
