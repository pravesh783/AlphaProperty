import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import StudioAssessmentForm from '@/components/StudioAssessmentForm';
import ContactFormCard from '@/components/ContactFormCard';
import InteractiveDialogs from '@/components/InteractiveDialogs';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Alpha Grand Luxury Suites | Alpha 2, Greater Noida',
  description:
    'Explore a 594 sq. ft. pre-leased suite investment at Alpha Grand, Alpha 2, Greater Noida with Country Inn Premier hospitality collaboration, ₹99 Lakhs* onwards, ₹10 Lakhs* booking, and ₹70,000* stated monthly rental.',
  alternates: { canonical: '/property/alpha-grand-studio-apartment' }
};

const SUITE_FEATURES = [
  { title: 'Existing Lease Arrangement', desc: 'Explore the available lease documentation and commercial conditions.' },
  { title: '₹70,000* Stated Monthly Rental', desc: 'Rental amount is subject to the executed lease terms and tenure.' },
  { title: 'Hospitality Collaboration', desc: 'Country Inn Premier collaboration as presented for the suite floors.' },
  { title: '594 Sq. Ft. Super Area', desc: 'Efficiently planned luxury suite configuration above the podium.' },
  { title: 'Alpha 2 Prime Location', desc: 'Located in Greater Noida near Pari Chowk & Aqua Line Metro.' },
  { title: '₹10 Lakhs* Booking Amount', desc: 'Start booking with an initial ₹10 Lakhs* subject to payment schedule.' }
];

const PAYMENT_MILESTONES = [
  { step: 'As per the project payment schedule', pct: '50%' },
  { step: 'Upon completion of top-floor construction', pct: '25%' },
  { step: 'At possession', pct: '25%' }
];

const SUITE_FAQS = [
  {
    q: 'What is the starting price of Alpha Grand luxury suites?',
    a: 'Suite units start from ₹99 Lakhs* onwards, depending on floor and configuration. Request the latest unit-wise price sheet from our team.'
  },
  {
    q: 'What is the booking amount?',
    a: 'The initial booking amount shared is ₹10 Lakhs*, subject to applicable booking terms.'
  },
  {
    q: 'What is the stated monthly rental income?',
    a: 'The stated monthly rental income is ₹70,000*, subject to the terms and conditions of the lease agreement with Country Inn Premier.'
  },
  {
    q: 'What is the suite size and payment structure?',
    a: 'The suite has a super area of 594 Sq. Ft. with a 50% (project schedule) | 25% (top-floor completion) | 25% (at possession) payment plan.'
  },
  {
    q: 'What is the UP RERA number for Alpha Grand?',
    a: `Alpha Grand is registered under UP RERA as ${SITE.reraNumber}, verifiable on up-rera.in.`
  }
];

export default function AlphaGrandSuitePage() {
  return (
    <>
      <Navbar currentProject="Alpha Grand Suites" />

      <main>
        {/* Dedicated Suite Hero + Suite-Only 3-Step Form (NO dropdown) */}
        <header className="hero-showcase" id="home">
          <div className="hero-slides">
            <div className="hero-slide is-active">
              <picture>
                <source media="(max-width: 768px)" srcSet="/images/alpha-suite-hero-1024w.webp" />
                <img
                  src="/images/alpha-suite-hero-1400w.webp"
                  alt="Alpha Grand 594 sq. ft. luxury suites by VDM and Flamingo in Alpha 2, Greater Noida"
                  fetchPriority="high"
                  decoding="async"
                />
              </picture>
              <div className="hero-backdrop-gradient" aria-hidden="true" />
            </div>
          </div>

          <div className="wrap hero-foreground">
            <div className="hero-left">
              <div className="hero-eyebrow-pill mono">ALPHA GRAND SUITES · ALPHA 2, GREATER NOIDA</div>
              <h1 className="hero-title">
                Premium Pre-Leased <span>Suites</span>
              </h1>
              <p className="hero-subtitle">
                A hospitality-led 594 sq. ft. suite investment opportunity in Greater Noida featuring a collaboration
                with Country Inn Premier and stated monthly rental of ₹70,000* (subject to lease terms).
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
                <a href="#payment-plan" className="btn btn-primary">
                  View Payment Plan &rarr;
                </a>
                <a href={SITE.phoneHref} className="btn btn-hero-outline">
                  Call {SITE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="hero-right">
              <StudioAssessmentForm
                fixedProject="Alpha Grand Suites"
                formTitle="Find Your Ideal Suite"
                formSubtitle="594 Sq. Ft. Pre-Leased Suite — Tell us your preferences"
                submitLabel="Get My Suite Details"
                requestedDocument="Alpha Grand Suites — Lease & Price Details"
              />
            </div>
          </div>
        </header>

        {/* Investment at a Glance */}
        <section id="overview" style={{ background: '#ffffff' }}>
          <div className="wrap">
            <div className="about-grid">
              <div className="about-copy">
                <div className="eyebrow dark">Investment at a Glance</div>
                <h2>Alpha Grand Suites, Alpha 2 – Greater Noida</h2>
                <p>
                  Alpha Grand offers premium suite spaces in Alpha 2, Greater Noida, with a hospitality collaboration
                  featuring Country Inn Premier. The suite opportunity is positioned for buyers exploring a pre-leased
                  property with an existing rental arrangement.
                </p>
                <p>
                  The stated monthly rental income is ₹70,000*. Prospective buyers should review the lease agreement,
                  rental commencement, tenure, escalation, deductions and other applicable conditions before making an
                  investment decision.
                </p>
                <dl className="fp-project-specs" style={{ marginTop: 20 }}>
                  <div className="fp-spec-cell"><dt>Configuration</dt><dd>Premium Suite (Pre-Leased)</dd></div>
                  <div className="fp-spec-cell"><dt>Suite Super Area</dt><dd>594 Sq. Ft.</dd></div>
                  <div className="fp-spec-cell"><dt>Starting Price</dt><dd>₹99 Lakhs* Onwards</dd></div>
                  <div className="fp-spec-cell"><dt>Booking Amount</dt><dd>₹10 Lakhs*</dd></div>
                  <div className="fp-spec-cell"><dt>Stated Monthly Rental</dt><dd>₹70,000*</dd></div>
                  <div className="fp-spec-cell"><dt>Hospitality Partner</dt><dd>Country Inn Premier</dd></div>
                </dl>
              </div>

              <div className="about-media">
                <button
                  type="button"
                  className="media-zoom-btn"
                  data-full="/images/alpha-suite-overview-1024w.webp"
                  data-alt="Alpha Grand by VDM and Flamingo in Alpha 2, Greater Noida"
                >
                  <Image
                    src="/images/alpha-suite-overview-1024w.webp"
                    alt="Alpha Grand by VDM and Flamingo in Alpha 2, Greater Noida"
                    width={1024}
                    height={870}
                    sizes="(max-width: 860px) 100vw, 48vw"
                    loading="lazy"
                  />
                  <span className="zoom-badge mono" aria-hidden="true">Click to Zoom</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section id="invest">
          <div className="wrap">
            <div className="head-row">
              <h2>Why Consider a Pre-Leased Suite?</h2>
              <p className="head-note">Review the suite features and verify all commercial lease terms before proceeding.</p>
            </div>
            <div className="invest-grid">
              {SUITE_FEATURES.map((f, idx) => (
                <div className="invest-item" key={f.title}>
                  <span className="num">0{idx + 1}</span>
                  <h3>{f.title}</h3>
                  <p>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Payment Plan */}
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
                data-project="Alpha Grand Suites"
                data-download-type="Alpha Grand Suites — Official Payment Schedule"
              >
                Request Official Payment Schedule
              </button>
            </div>
          </div>
        </section>

        {/* Location & Map */}
        <section className="ph-connect" id="location">
          <div className="wrap">
            <div className="ac-row">
              <div>
                <h2>Alpha Grand · Alpha 2 Location Map</h2>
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
                <h3>Strategic Travel Times</h3>
                <ul>
                  <li><span>Pari Chowk</span><span>Approx. 2 Mins</span></li>
                  <li><span>Pari Chowk Metro Station</span><span>Approx. 3 Mins</span></li>
                  <li><span>India Expo Centre</span><span>Approx. 3 Mins</span></li>
                  <li><span>Jewar International Airport</span><span>Approx. 30 Mins</span></li>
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
                <h3>Other Property</h3>
                <div className="fp-project-card" style={{ boxShadow: 'none' }}>
                  <div className="fp-project-body">
                    <div className="fp-project-loc mono">Yamuna Expressway</div>
                    <h3>Patliputra Signature Park</h3>
                    <p>Studio apartments, 1 &amp; 2 BHK near Jewar International Airport at ₹9,990/sq. ft.*</p>
                    <Link href="/property/patliputra-signature-park" className="btn btn-primary">
                      View Patliputra Signature Park &rarr;
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Suite-Only Contact Form */}
        <section className="cta-section" id="contacts">
          <div className="wrap">
            <div className="cta-grid">
              <div className="cta-copy">
                <div className="eyebrow">Alpha Grand Suites</div>
                <h2>Request Suite Pricing &amp; Lease Details</h2>
                <p>
                  Connect with our team for current availability, complete cost sheets, and Country Inn Premier lease
                  documentation.
                </p>
                <div className="rera-box">
                  <span className="mono">UP RERA Registration</span>
                  <strong>{SITE.reraNumber}</strong>
                </div>
              </div>

              <ContactFormCard
                fixedProject="Alpha Grand Suites"
                subtitle="Alpha Grand Suites | 594 Sq. Ft. Pre-Leased Suite"
                submitLabel="Request Suite Details & Lease Info"
                requestedDocument="Alpha Grand Suites — Price List & Lease Details"
              />
            </div>
          </div>
        </section>

        {/* Suite FAQs */}
        <section id="faq">
          <div className="wrap">
            <div className="head-row">
              <h2>Luxury Suite FAQs.</h2>
            </div>
            <div className="faq-list">
              {SUITE_FAQS.map((item, idx) => (
                <details key={item.q} name="suite-faq" open={idx === 0}>
                  <summary>
                    <span>{item.q}</span>
                    <span className="plus" aria-hidden="true">+</span>
                  </summary>
                  <div className="faq-a"><p>{item.a}</p></div>
                </details>
              ))}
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
        defaultProject="Alpha Grand Suites"
        defaultSubtitle="594 Sq. Ft. Pre-Leased Suite — Alpha 2, Greater Noida."
      />
    </>
  );
}
