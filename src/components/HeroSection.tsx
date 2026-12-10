'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { HERO_SLIDES } from '@/lib/projects';
import StudioAssessmentForm, { RETAIL_PURPOSES } from './StudioAssessmentForm';

export default function HeroSection() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (paused || prefersReduced) return;

    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);

    return () => window.clearInterval(id);
  }, [paused]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handleBannerClick = () => {
    if (currentSlide.id === 'commercial-retail') {
      const target = document.getElementById('retail-shops');
      target?.scrollIntoView({ behavior: 'smooth' });
      window.dispatchEvent(
        new CustomEvent('ph:open-enquiry', {
          detail: {
            requestedDocument: 'Alpha Grand Commercial — Retail Shops Price List',
            projectName: 'Alpha Grand Commercial (Retail Shops)'
          }
        })
      );
      return;
    }
    router.push(`${currentSlide.targetUrl}?enquire=1`);
  };

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <header
      className="hero-showcase"
      id="home"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Background 3-Slide Moving Banner Images (5s interval) — clickable to redirect to that project page */}
      <div
        className="hero-slides hero-slides-clickable"
        aria-live="off"
        onClick={handleBannerClick}
        role="button"
        tabIndex={0}
        aria-label={`Open ${currentSlide.projectName} details and enquiry form`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleBannerClick();
          }
        }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              className={`hero-slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <picture>
                <source media="(max-width: 768px)" srcSet={slide.mobileImage} />
                <img
                  src={slide.desktopImage}
                  alt={slide.imageAlt}
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                />
              </picture>
              <div className="hero-backdrop-gradient" aria-hidden="true" />
            </div>
          );
        })}
      </div>

      {/* Foreground Split: Left Banner Details + Right Commercial/Retail 3-Step Form */}
      <div className="wrap hero-foreground">
        <div className="hero-left">
          <div className="hero-eyebrow-pill mono">{currentSlide.eyebrow}</div>
          <h1 className="hero-title">
            {currentSlide.headlineTop} <span>{currentSlide.headlineAccent}</span>
          </h1>
          <p className="hero-subtitle">{currentSlide.subtitle}</p>

          <div className="hero-feature-pills">
            {currentSlide.badges.map((badge) => (
              <span key={badge} className="hero-feature-pill">
                <span className="pill-dot" aria-hidden="true" />
                {badge}
              </span>
            ))}
          </div>

          <div className="hero-mini-specs">
            {currentSlide.specs.map((spec) => (
              <div key={spec.label} className="hero-mini-spec">
                <small>{spec.label}</small>
                <strong>{spec.value}</strong>
              </div>
            ))}
          </div>

          <div className="hero-cta-row">
            {currentSlide.targetUrl.startsWith('/property/') ? (
              <Link href={`${currentSlide.targetUrl}?enquire=1`} className="btn btn-primary">
                {currentSlide.ctaLabel} &rarr;
              </Link>
            ) : (
              <a href="#retail-shops" className="btn btn-primary">
                {currentSlide.ctaLabel} &rarr;
              </a>
            )}
            <button
              type="button"
              className="btn btn-hero-outline"
              onClick={handleBannerClick}
            >
              Get Details &amp; Price List
            </button>
          </div>

          <div className="hero-carousel-controls" aria-label="Featured property banners">
            <button
              type="button"
              className="carousel-arrow"
              onClick={goPrev}
              aria-label="Previous property banner"
            >
              &larr;
            </button>
            <div className="carousel-tabs" role="tablist" aria-label="Choose featured property">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  className={`carousel-tab${idx === activeIndex ? ' active' : ''}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <span className="tab-num">0{idx + 1}</span>
                  <span className="tab-name">{slide.projectName}</span>
                </button>
              ))}
            </div>
            <button
              type="button"
              className="carousel-arrow"
              onClick={goNext}
              aria-label="Next property banner"
            >
              &rarr;
            </button>
          </div>
        </div>

        <div className="hero-right">
          {/* Homepage form is strictly Commercial / Retail only — NO project dropdown */}
          <StudioAssessmentForm
            fixedProject="Alpha Grand Commercial (Retail Shops)"
            formTitle="Commercial & Retail Enquiry"
            formSubtitle="Find retail shops & food court spaces at Alpha Grand"
            purposeOptions={RETAIL_PURPOSES}
            submitLabel="Get Retail Price List"
            requestedDocument="Alpha Grand Commercial — Retail Shops Price List"
          />
        </div>
      </div>
    </header>
  );
}
