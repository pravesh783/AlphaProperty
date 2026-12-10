'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { SITE } from '@/lib/site';

interface NavbarProps {
  currentProject?: string;
}

export default function Navbar({ currentProject = 'Alpha Grand Commercial (Retail Shops)' }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openEnquiry = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.dispatchEvent(
      new CustomEvent('ph:open-enquiry', {
        detail: {
          requestedDocument: `${currentProject} — Price List & Floor Plans`,
          projectName: currentProject
        }
      })
    );
  };

  return (
    <nav
      className={`nav${scrolled ? ' scrolled' : ''}${menuOpen ? ' open' : ''}`}
      id="siteNav"
      aria-label="Primary navigation"
    >
      <div className="wrap">
        <Link href="/" className="brand">
          <div className="logo-wrapper">
            <img src="/images/brand-logo.webp" alt="Alpha Grand Logo" width={160} height={63} decoding="async" />
          </div>
        </Link>

        <div className="nav-links">
          <Link href="/">Commercial</Link>
          <Link href="/property/alpha-grand-studio-apartment">Alpha Grand Studio</Link>
          <Link href="/property/patliputra-signature-park">Patliputra Signature Park</Link>
          <a href="#amenities">Amenities</a>
          <a href="#location">Location</a>
          <a href="#faq">FAQs</a>
          <a href="#contacts">Contact Us</a>
        </div>

        <div className="nav-cta">
          <a href={SITE.phoneHref} className="btn btn-nav-call">
            Call Now
          </a>
          <a href="#contacts" className="btn btn-primary nav-enquire-btn" onClick={openEnquiry}>
            Enquire Now
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="navMobilePanel"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>

        <div className="nav-mobile-panel" id="navMobilePanel">
          <Link href="/" onClick={() => setMenuOpen(false)}>Home (Commercial &amp; Retail)</Link>
          <Link href="/property/alpha-grand-studio-apartment" onClick={() => setMenuOpen(false)}>Alpha Grand Studio Apartments</Link>
          <Link href="/property/patliputra-signature-park" onClick={() => setMenuOpen(false)}>Patliputra Signature Park</Link>
          <a href="#amenities" onClick={() => setMenuOpen(false)}>Amenities</a>
          <a href="#location" onClick={() => setMenuOpen(false)}>Location</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQs</a>
          <a href="#contacts" onClick={() => setMenuOpen(false)}>Contact Us</a>
        </div>
      </div>
    </nav>
  );
}
