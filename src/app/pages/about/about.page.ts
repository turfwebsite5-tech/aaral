import { Component } from '@angular/core';
import { ABOUT_PRINCIPLES } from '../../data/clinic.data';
import { CtaBannerComponent } from '../../shared/cta-banner.component';
import { MarqueeStripComponent } from '../../shared/marquee-strip.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [MarqueeStripComponent, CtaBannerComponent, RevealDirective],
  template: `
    <section class="page-hero">
      <div class="container-x" appReveal>
        <p class="eyebrow">ABOUT AARAL CLINIC</p>
        <h1 class="page-h1 font-serif">
          A quiet room, a <em class="italic-clay">long</em> conversation.
        </h1>
        <p class="page-lead">
          Aaral Clinic was founded to offer homeopathic care that feels personal: time to talk, careful prescribing and steady follow-up for patients of every age.
        </p>
      </div>
    </section>

    <section class="practitioner-section">
      <div class="container-x practitioner-grid">
        <div class="practitioner-media" appReveal>
          <div class="practitioner-arch">
            <img
              class="practitioner-img"
              [src]="practitionerImage"
              alt="Dr. S. Abinaya, BHMS — Aaral Homoeopathy Clinic"
            />
          </div>
        </div>

        <div class="practitioner-bio" appReveal [delay]="100">
          <p class="eyebrow">YOUR PRACTITIONER</p>
          <h2 class="practitioner-name font-serif">Dr. S. Abinaya</h2>
          <p class="practitioner-cred">
            BHMS · Gov. Regn. No: 6408 · 7+ Years of Experience
          </p>

          <p class="bio-text">
            Dr. S. Abinaya is a BHMS graduate with over 7 years of experience in homoeopathic practice. She has a keen interest in personalised patient care, with special interests in women's and children's health, respiratory conditions, geriatric disorders and gastrointestinal disorders.
          </p>
          <p class="bio-text">
            Her approach emphasises individualised care, detailed case evaluation and exploring the underlying factors contributing to each patient's health concerns, rather than focusing solely on symptoms.
          </p>
        </div>
      </div>
    </section>

    <app-marquee-strip theme="dark" />

    <section class="principles-section">
      <div class="container-x">
        <div class="principles-header" appReveal>
          <p class="eyebrow">HOW WE WORK</p>
          <h2 class="principles-h2 font-serif">Principles we keep</h2>
        </div>

        <div class="principles-grid">
          @for (item of principles; track item.num; let i = $index) {
            <div class="principle-card" appReveal [delay]="i * 75">
              <span class="principle-num font-serif">{{ item.num }}</span>
              <h3 class="principle-title font-serif">{{ item.title }}</h3>
              <p class="principle-desc">{{ item.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <app-cta-banner heading="Start with a conversation." />
  `,
  styles: `
    .page-hero {
      padding-top: 3rem;
      padding-bottom: 3.5rem;
    }

    @media (min-width: 1024px) {
      .page-hero {
        padding-top: 4.5rem;
        padding-bottom: 4.5rem;
      }
    }

    .page-h1 {
      margin: 1rem 0 0;
      max-width: 48rem;
      font-size: 3.1rem;
      line-height: 0.98;
      letter-spacing: -0.025em;
      color: var(--forest-deep);
    }

    @media (min-width: 640px) {
      .page-h1 {
        font-size: 4.25rem;
      }
    }

    @media (min-width: 1024px) {
      .page-h1 {
        font-size: 5.5rem;
      }
    }

    .page-lead {
      margin: 1.5rem 0 0;
      max-width: 38rem;
      font-size: 1.0625rem;
      line-height: 1.65;
      color: var(--mute);
    }

    .practitioner-section {
      padding-bottom: 5.5rem;
    }

    .practitioner-grid {
      display: grid;
      gap: 3rem;
      align-items: center;
    }

    @media (min-width: 1024px) {
      .practitioner-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 4rem;
      }

      .practitioner-media {
        grid-column: span 5 / span 5;
      }

      .practitioner-bio {
        grid-column: span 7 / span 7;
      }
    }

    .practitioner-arch {
      aspect-ratio: 4 / 5;
      max-width: 26rem;
      overflow: hidden;
      border-top-left-radius: 9999px;
      border-top-right-radius: 9999px;
      border-bottom-left-radius: 1.75rem;
      border-bottom-right-radius: 1.75rem;
      background-color: var(--forest-deep);
      box-shadow: 0 32px 64px -28px rgba(91, 42, 142, 0.42);
    }

    .practitioner-img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      object-position: center top;
    }

    .pill-spacer {
      margin-top: 1rem;
    }

    .practitioner-name {
      margin: 0.85rem 0 0;
      font-size: 2.5rem;
      line-height: 1.05;
      color: var(--forest-deep);
    }

    @media (min-width: 640px) {
      .practitioner-name {
        font-size: 3.25rem;
      }
    }

    .practitioner-cred {
      margin: 0.65rem 0 0;
      font-size: 0.9375rem;
      color: var(--mute);
    }

    .bio-text {
      margin: 1.5rem 0 0;
      font-size: 1rem;
      line-height: 1.75;
      color: var(--ink);
      max-width: 38rem;
    }

    .principles-section {
      padding-block: 5.5rem;
    }

    @media (min-width: 1024px) {
      .principles-section {
        padding-block: 7rem;
      }
    }

    .principles-header {
      margin-bottom: 3rem;
    }

    .principles-h2 {
      margin: 0.85rem 0 0;
      font-size: 2.75rem;
      line-height: 1;
      color: var(--forest-deep);
    }

    @media (min-width: 640px) {
      .principles-h2 {
        font-size: 3.5rem;
      }
    }

    .principles-grid {
      display: grid;
      gap: 1.5rem;
    }

    @media (min-width: 640px) {
      .principles-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .principle-card {
      border-top: 1px solid var(--line);
      padding-top: 1.75rem;
      padding-bottom: 1rem;
    }

    .principle-num {
      display: block;
      font-size: 2rem;
      font-style: italic;
      color: var(--clay);
    }

    .principle-title {
      margin: 0.6rem 0 0;
      font-size: 2rem;
      line-height: 1.1;
      color: var(--forest-deep);
    }

    .principle-desc {
      margin: 0.75rem 0 0;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: var(--mute);
      max-width: 30rem;
    }
  `,
})
export class AboutPage {
  readonly practitionerImage = 'dr-abinaya.jpg';
  readonly principles = ABOUT_PRINCIPLES;
}
