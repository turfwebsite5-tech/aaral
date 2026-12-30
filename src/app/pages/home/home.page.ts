import { Component, HostListener, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  CLINIC_INFO,
  CONCERN_AREAS,
  CONSULTATION_IMAGE,
  HERO_IMAGE,
  HOME_STATS,
  TESTIMONIALS,
  VISIT_STEPS,
} from '../../data/clinic.data';
import { CtaBannerComponent } from '../../shared/cta-banner.component';
import { IconComponent } from '../../shared/icon.component';
import { MarqueeStripComponent } from '../../shared/marquee-strip.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [
    RouterLink,
    IconComponent,
    MarqueeStripComponent,
    CtaBannerComponent,
    RevealDirective,
  ],
  template: `
    <!-- 1. HERO -->
    <section class="hero-section">
      <div class="container-x hero-grid">
        <div class="hero-left">
          <p class="hero-tamil" lang="ta">{{ clinic.brandTamil }}</p>

          <div class="hero-eyebrow-row">
            <span class="eyebrow">AARAL CLINIC · HOMOEOPATHY</span>
            <span class="hero-eyebrow-line" aria-hidden="true"></span>
            <span class="hero-eyebrow-tag font-mono">Little ones, pregnancies &amp; golden years</span>
          </div>

          <h1 class="hero-h1 font-serif">
            Medicine{{ ' ' }}<br class="hero-br" />that <em class="italic-clay">listens</em>{{ ' ' }}<br class="hero-br" />before it acts.
          </h1>

          <p class="hero-lead">
            Unhurried, personalised homeopathic consultations for long-standing and everyday health concerns. Call us, or request an appointment and we'll ring you back.
          </p>

          <div class="hero-cta-row">
            <a class="btn-primary hero-cta-btn" [href]="clinic.phoneHref">
              <app-icon name="phone" [size]="16" />
              <span>Call {{ clinic.phoneDisplay }}</span>
            </a>
            <a class="btn-ghost hero-cta-btn" routerLink="/booking">
              <span>Request an appointment</span>
              <app-icon name="arrow-right" [size]="16" />
            </a>
          </div>
        </div>

        <div class="hero-right">
          <div class="hero-visual-wrap">
            <div class="hero-arch-frame">
              <img
                class="hero-img"
                [src]="heroImage"
                alt="Amber glass homeopathic syrup and dropper bottle"
                [style.transform]="'translateY(' + parallaxY() + 'px) scale(1.05)'"
              />
            </div>

            <a
              class="rotating-badge"
              [href]="clinic.phoneHref"
              aria-label="Aaral Clinic Call to book"
            >
              <svg class="rotating-badge-svg animate-spin-slow" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path
                    id="heroBadgeCircle"
                    d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text class="rotating-badge-text font-mono" textLength="262">
                  <textPath href="#heroBadgeCircle" startOffset="0%">
                    AARAL CLINIC · CALL TO BOOK ·
                  </textPath>
                </text>
              </svg>
              <span class="rotating-badge-center">
                <app-icon name="phone" [size]="22" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. PRINCIPLES MARQUEE -->
    <app-marquee-strip theme="light" />

    <!-- 3. STATS STRIP -->
    <section class="stats-section">
      <div class="container-x" appReveal>
        <div class="stats-grid">
          @for (stat of stats; track stat.label; let last = $last) {
            <div class="stat-item" [class.stat-item--bordered]="!last">
              <p class="stat-value font-serif">{{ stat.value }}</p>
              <p class="stat-label">{{ stat.label }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 4. BENTO GRID: WHAT WE HELP WITH -->
    <section class="bento-section">
      <div class="container-x">
        <div class="bento-header" appReveal>
          <div class="bento-header-left">
            <p class="eyebrow">WHAT WE HELP WITH</p>
            <h2 class="section-h2 font-serif">
              Care shaped around <em class="italic-clay">you</em>, not a diagnosis.
            </h2>
          </div>
          <p class="bento-header-desc">
            Each consultation looks at the whole person. Tap any area to request an appointment about it.
          </p>
        </div>

        <div class="bento-grid">
          @for (area of bentoAreas; track area.id; let i = $index) {
            <a
              class="bento-card"
              [class.bento-card--hero]="i === 0"
              [class.bento-card--wide]="i === 1 || i === 2"
              [class.bento-card--third]="i >= 3"
              [class.bento-card--photo]="area.variant === 'photo'"
              [class.bento-card--sage]="area.variant === 'sage'"
              [class.bento-card--stone]="area.variant === 'stone'"
              routerLink="/booking"
              [queryParams]="{ concern: area.title }"
              appReveal
              [delay]="i * 60"
            >
              @if (area.variant === 'photo' && area.image) {
                <img class="bento-img" [src]="area.image" [alt]="area.title" loading="lazy" />
                <div class="bento-scrim" aria-hidden="true"></div>
              }

              <div class="bento-top-row">
                @if (area.variant !== 'photo') {
                  <span class="bento-num font-mono">{{ area.num }}</span>
                } @else {
                  <span></span>
                }
                <span
                  class="bento-arrow"
                  [class.bento-arrow--light]="area.variant === 'photo'"
                  [class.bento-arrow--dark]="area.variant !== 'photo'"
                >
                  <app-icon name="arrow-up-right" [size]="18" />
                </span>
              </div>

              <div class="bento-bottom">
                <h3
                  class="bento-title font-serif"
                  [class.bento-title--hero]="i === 0"
                >
                  {{ area.title }}
                </h3>
                <p class="bento-desc">{{ area.description }}</p>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- 5. HOW A VISIT WORKS (DARK FOREST) -->
    <section class="visit-section">
      <div class="container-x visit-grid">
        <div class="visit-left" appReveal>
          <p class="eyebrow eyebrow--light">HOW A VISIT WORKS</p>
          <h2 class="visit-h2 font-serif">
            Four calm steps, <em class="italic-clay-light">no rush.</em>
          </h2>
          <div class="visit-photo-frame">
            <img
              class="visit-photo"
              [src]="consultationImage"
              alt="Practitioner in consultation with a patient"
              loading="lazy"
            />
          </div>
        </div>

        <div class="visit-steps">
          @for (step of visitSteps; track step.num; let i = $index) {
            <div class="visit-step" appReveal [delay]="i * 75">
              <span class="visit-step-num font-serif">{{ step.num }}</span>
              <div class="visit-step-body">
                <h3 class="visit-step-title font-serif">{{ step.title }}</h3>
                <p class="visit-step-desc">{{ step.description }}</p>
              </div>
            </div>
          }
        </div>
      </div>
    </section>

    <!-- 6. PATIENT VOICES -->
    <section class="voices-section">
      <div class="container-x voices-grid">
        <div class="voices-left" appReveal>
          <p class="eyebrow">PATIENT VOICES</p>
          <h2 class="section-h2 font-serif">Kind words from our patients</h2>
          <a class="btn-ghost voices-more-btn" routerLink="/testimonials">
            <span>Read more stories</span>
          </a>
        </div>

        <div class="voices-cards">
          @for (item of homeTestimonials; track item.id; let i = $index) {
            <article class="voice-card" appReveal [delay]="i * 90">
              <span class="voice-quote-icon">
                <app-icon name="quote" [size]="26" />
              </span>
              <p class="voice-quote font-serif">{{ item.quote }}</p>
              <p class="voice-author">{{ item.author }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <!-- 8. APPOINTMENTS CTA BANNER -->
    <app-cta-banner />
  `,
  styles: `
    /* Hero */
    .hero-section {
      padding-top: 2.5rem;
      padding-bottom: 4.5rem;
    }

    @media (min-width: 1024px) {
      .hero-section {
        padding-top: 3.5rem;
        padding-bottom: 6rem;
      }
    }

    .hero-grid {
      display: grid;
      gap: 3rem;
      align-items: center;
    }

    @media (min-width: 1024px) {
      .hero-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3.5rem;
      }

      .hero-left {
        grid-column: span 7 / span 7;
      }

      .hero-right {
        grid-column: span 5 / span 5;
      }
    }

    .hero-tamil {
      margin: 0 0 0.75rem;
      font-family: var(--font-tamil);
      font-size: 0.95rem;
      font-weight: 600;
      color: var(--forest-deep);
      letter-spacing: 0.01em;
    }

    .hero-eyebrow-row {
      display: flex;
      align-items: center;
      gap: 0.9rem;
      flex-wrap: wrap;
    }

    .hero-eyebrow-line {
      height: 1px;
      width: 2.5rem;
      background-color: var(--input-line);
    }

    .hero-eyebrow-tag {
      font-size: 0.75rem;
      color: var(--mute);
    }

    .hero-h1 {
      margin: 1.5rem 0 0;
      font-size: 3rem;
      line-height: 0.98;
      letter-spacing: -0.028em;
      color: var(--forest-deep);
    }

    @media (min-width: 640px) {
      .hero-h1 {
        font-size: 4rem;
      }
    }

    .hero-br {
      display: none;
    }

    @media (min-width: 1024px) {
      .hero-h1 {
        font-size: 5.4rem;
      }

      .hero-br {
        display: initial;
      }
    }

    .hero-lead {
      margin: 1.75rem 0 0;
      max-width: 34rem;
      font-size: 1.0625rem;
      line-height: 1.65;
      color: var(--mute);
    }

    .hero-cta-row {
      margin-top: 2.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    @media (min-width: 640px) {
      .hero-cta-row {
        flex-direction: row;
        align-items: center;
      }
    }

    .hero-cta-btn {
      padding: 1rem 1.75rem;
    }

    .hero-pill-wrap {
      margin-top: 1.15rem;
    }

    .hero-visual-wrap {
      position: relative;
      margin-inline: auto;
      width: 100%;
      max-width: 28rem;
    }

    @media (min-width: 1024px) {
      .hero-visual-wrap {
        max-width: none;
      }
    }

    .hero-arch-frame {
      position: relative;
      aspect-ratio: 4 / 5;
      overflow: hidden;
      border-top-left-radius: 9999px;
      border-top-right-radius: 9999px;
      border-bottom-left-radius: 2rem;
      border-bottom-right-radius: 2rem;
      background-color: var(--forest-deep);
      box-shadow: 0 40px 80px -30px rgba(91, 42, 142, 0.5);
    }

    .hero-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 118%;
      object-fit: cover;
      will-change: transform;
    }

    .rotating-badge {
      position: absolute;
      left: -1rem;
      bottom: -1rem;
      width: 8.75rem;
      height: 8.75rem;
      border-radius: 9999px;
      background-color: var(--clay);
      color: var(--bone);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 18px 40px -14px rgba(61, 25, 100, 0.48);
      transition: transform 0.3s ease;
    }

    @media (min-width: 640px) {
      .rotating-badge {
        left: -1.75rem;
        bottom: -1.25rem;
        width: 9.25rem;
        height: 9.25rem;
      }
    }

    .rotating-badge:hover {
      transform: scale(1.04);
    }

    .rotating-badge-svg {
      width: 100%;
      height: 100%;
    }

    .rotating-badge-text {
      fill: var(--bone);
      font-size: 8.8px;
      letter-spacing: 0.14em;
      font-weight: 500;
    }

    .rotating-badge-center {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--bone);
    }

    /* Stats */
    .stats-section {
      padding-block: 3.5rem;
      border-bottom: 1px solid var(--line);
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 2rem;
    }

    @media (min-width: 1024px) {
      .stats-grid {
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0;
      }
    }

    .stat-item {
      padding-inline: 0.25rem;
    }

    @media (min-width: 1024px) {
      .stat-item {
        padding-inline: 2rem;
      }

      .stat-item:first-child {
        padding-left: 0;
      }

      .stat-item--bordered {
        border-right: 1px solid var(--line);
      }
    }

    .stat-value {
      margin: 0;
      font-size: 1.875rem;
      line-height: 1.1;
      color: var(--forest-deep);
    }

    @media (min-width: 640px) {
      .stat-value {
        font-size: 2.25rem;
      }
    }

    .stat-label {
      margin: 0.5rem 0 0;
      font-size: 0.875rem;
      color: var(--mute);
    }

    .stats-pill-wrap {
      margin-top: 1.75rem;
    }

    /* Section Heading Shared */
    .section-h2 {
      margin: 0.85rem 0 0;
      font-size: 2.75rem;
      line-height: 1;
      letter-spacing: -0.02em;
      color: var(--forest-deep);
    }

    @media (min-width: 640px) {
      .section-h2 {
        font-size: 3.75rem;
      }
    }

    /* Bento Section */
    .bento-section {
      padding-block: 5.5rem;
    }

    @media (min-width: 1024px) {
      .bento-section {
        padding-block: 7.5rem;
      }
    }

    .bento-header {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin-bottom: 3rem;
    }

    @media (min-width: 1024px) {
      .bento-header {
        flex-direction: row;
        align-items: flex-end;
        justify-content: space-between;
      }

      .bento-header-left {
        max-width: 40rem;
      }
    }

    .bento-header-desc {
      margin: 0;
      max-width: 24rem;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: var(--mute);
    }

    .bento-grid {
      display: grid;
      grid-auto-rows: 280px;
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    @media (min-width: 640px) {
      .bento-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (min-width: 1024px) {
      .bento-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 1.25rem;
      }

      .bento-card--hero {
        grid-column: span 7 / span 7;
        grid-row: span 2 / span 2;
      }

      .bento-card--wide {
        grid-column: span 5 / span 5;
      }

      .bento-card--third {
        grid-column: span 4 / span 4;
      }
    }

    @media (min-width: 640px) and (max-width: 1023px) {
      .bento-card--hero,
      .bento-card:last-child {
        grid-column: span 2 / span 2;
      }
    }

    .bento-card {
      position: relative;
      display: flex;
      height: 100%;
      flex-direction: column;
      overflow: hidden;
      border-radius: 1.75rem;
      padding: 1.75rem;
      transition: transform 0.5s ease;
    }

    .bento-card:hover {
      transform: translateY(-4px);
    }

    .bento-card--photo {
      background-color: var(--forest-deep);
      color: var(--bone);
    }

    .bento-card--sage {
      background-color: var(--sage-soft);
      color: var(--forest-deep);
    }

    .bento-card--stone {
      background-color: var(--stone2);
      color: var(--forest-deep);
    }

    .bento-img {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 1.2s ease-out;
    }

    .bento-card:hover .bento-img {
      transform: scale(1.05);
    }

    .bento-scrim {
      position: absolute;
      inset: 0;
      background: linear-gradient(
        to top,
        rgba(46, 18, 77, 0.9) 0%,
        rgba(61, 25, 100, 0.3) 55%,
        transparent 100%
      );
    }

    .bento-top-row {
      position: relative;
      z-index: 1;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .bento-num {
      font-size: 0.75rem;
      color: var(--forest);
    }

    .bento-arrow {
      width: 2.75rem;
      height: 2.75rem;
      border-radius: 9999px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.3s ease;
    }

    .bento-card:hover .bento-arrow {
      transform: scale(1.06);
    }

    .bento-arrow--light {
      background-color: var(--bone);
      color: var(--forest-deep);
    }

    .bento-arrow--dark {
      background-color: var(--forest-deep);
      color: var(--bone);
    }

    .bento-bottom {
      position: relative;
      z-index: 1;
      margin-top: auto;
    }

    .bento-title {
      margin: 0;
      font-size: 1.875rem;
      line-height: 1;
    }

    .bento-title--hero {
      font-size: 3rem;
    }

    @media (min-width: 1024px) {
      .bento-title--hero {
        font-size: 3.75rem;
      }
    }

    .bento-desc {
      margin: 0.75rem 0 0;
      max-width: 28rem;
      font-size: 0.875rem;
      line-height: 1.6;
    }

    .bento-card--photo .bento-desc {
      color: #f5f5f4;
    }

    .bento-card--sage .bento-desc,
    .bento-card--stone .bento-desc {
      color: var(--mute);
    }

    /* How a visit works */
    .visit-section {
      background-color: var(--forest-deep);
      color: var(--bone);
      padding-block: 5.5rem;
    }

    @media (min-width: 1024px) {
      .visit-section {
        padding-block: 7.5rem;
      }
    }

    .visit-grid {
      display: grid;
      gap: 3.5rem;
      align-items: start;
    }

    @media (min-width: 1024px) {
      .visit-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 4rem;
      }

      .visit-left {
        grid-column: span 5 / span 5;
        position: sticky;
        top: 7rem;
      }

      .visit-steps {
        grid-column: span 7 / span 7;
      }
    }

    .visit-h2 {
      margin: 1rem 0 0;
      font-size: 2.75rem;
      line-height: 1;
      color: var(--bone);
    }

    @media (min-width: 640px) {
      .visit-h2 {
        font-size: 3.75rem;
      }
    }

    .visit-photo-frame {
      margin-top: 2rem;
      aspect-ratio: 4 / 3;
      overflow: hidden;
      border-radius: 1.5rem;
      background-color: var(--forest-ink);
    }

    .visit-photo {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .visit-steps {
      display: flex;
      flex-direction: column;
    }

    .visit-step {
      display: grid;
      grid-template-columns: 3.5rem 1fr;
      gap: 1.25rem;
      padding-block: 2rem;
      border-top: 1px solid rgba(251, 249, 253, 0.18);
    }

    .visit-step:last-child {
      border-bottom: 1px solid rgba(251, 249, 253, 0.18);
    }

    .visit-step-num {
      font-size: 2.25rem;
      font-style: italic;
      line-height: 1;
      color: var(--clay-light);
    }

    .visit-step-title {
      margin: 0;
      font-size: 2rem;
      line-height: 1.1;
      color: var(--bone);
    }

    .visit-step-desc {
      margin: 0.65rem 0 0;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: rgba(251, 249, 253, 0.8);
    }

    /* Patient Voices */
    .voices-section {
      padding-block: 5.5rem;
    }

    @media (min-width: 1024px) {
      .voices-section {
        padding-block: 7.5rem;
      }
    }

    .voices-grid {
      display: grid;
      gap: 2.5rem;
      align-items: start;
    }

    @media (min-width: 1024px) {
      .voices-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
      }

      .voices-left {
        grid-column: span 4 / span 4;
      }

      .voices-cards {
        grid-column: span 8 / span 8;
      }
    }

    .voices-pill-wrap {
      margin-top: 1.25rem;
    }

    .voices-more-btn {
      margin-top: 1.75rem;
    }

    .voices-cards {
      display: grid;
      gap: 1.25rem;
    }

    @media (min-width: 640px) {
      .voices-cards {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .voice-card {
      background-color: var(--stone2);
      border-radius: 1.5rem;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .voice-quote-icon {
      color: var(--clay);
      display: inline-flex;
      margin-bottom: 1.25rem;
    }

    .voice-quote {
      margin: 0;
      font-size: 1.5rem;
      line-height: 1.35;
      color: var(--forest-deep);
    }

    .voice-author {
      margin: 1.75rem 0 0;
      font-size: 0.875rem;
      color: var(--mute);
    }
  `,
})
export class HomePage {
  readonly clinic = CLINIC_INFO;
  readonly heroImage = HERO_IMAGE;
  readonly consultationImage = CONSULTATION_IMAGE;
  readonly stats = HOME_STATS;
  readonly bentoAreas = CONCERN_AREAS.slice(0, 6);
  readonly visitSteps = VISIT_STEPS;
  readonly homeTestimonials = TESTIMONIALS.filter((t) => t.featuredOnHome);

  readonly parallaxY = signal(0);

  @HostListener('window:scroll')
  onScroll(): void {
    const offset = Math.min(window.scrollY * 0.12, 48);
    this.parallaxY.set(-offset);
  }
}
