import { Component, computed, signal } from '@angular/core';
import { TESTIMONIALS } from '../../data/clinic.data';
import { CtaBannerComponent } from '../../shared/cta-banner.component';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

const VOICE_CATEGORIES = [
  'All',
  'Skin',
  'Child Health',
  'Allergies',
  'Stress & Sleep',
  'Digestive',
  "Women's Health",
] as const;
type VoiceCategory = (typeof VOICE_CATEGORIES)[number];

@Component({
  selector: 'app-testimonials-page',
  standalone: true,
  imports: [IconComponent, CtaBannerComponent, RevealDirective],
  template: `
    <section class="page-hero">
      <div class="container-x" appReveal>
        <p class="eyebrow">PATIENT VOICES</p>
        <h1 class="page-h1 font-serif">
          In their <em class="italic-clay">own</em> words.
        </h1>
        <p class="page-lead">
          Experiences shared by patients. Individual responses to treatment vary.
        </p>
      </div>
    </section>

    <section class="voices-page-section">
      <div class="container-x">
        <div class="filter-pills" role="tablist" aria-label="Filter testimonials by area">
          @for (cat of categories; track cat) {
            <button
              type="button"
              role="tab"
              class="filter-pill"
              [class.filter-pill--active]="activeCategory() === cat"
              [attr.aria-selected]="activeCategory() === cat"
              (click)="activeCategory.set(cat)"
            >
              {{ cat }}
            </button>
          }
        </div>

        <div class="testimonials-grid">
          @for (item of filteredTestimonials(); track item.id) {
            <article class="testimonial-card">
              <span class="testimonial-quote-icon">
                <app-icon name="quote" [size]="26" />
              </span>
              <p class="testimonial-quote font-serif">{{ item.quote }}</p>
              <p class="testimonial-author">{{ item.author }}</p>
            </article>
          }
        </div>
      </div>
    </section>

    <app-cta-banner heading="Your story could start with one call." />
  `,
  styles: `
    .page-hero {
      padding-top: 3rem;
      padding-bottom: 2.5rem;
    }

    @media (min-width: 1024px) {
      .page-hero {
        padding-top: 4.5rem;
        padding-bottom: 3rem;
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

    .pill-spacer {
      margin-top: 1.15rem;
    }

    .voices-page-section {
      padding-bottom: 5.5rem;
    }

    .filter-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-bottom: 2.5rem;
    }

    .filter-pill {
      border-radius: 9999px;
      border: 1px solid var(--line);
      background-color: transparent;
      color: var(--forest-deep);
      padding: 0.55rem 1.15rem;
      font-size: 0.875rem;
      font-weight: 500;
      transition: background-color 0.25s ease, color 0.25s ease, border-color 0.25s ease;
    }

    .filter-pill:hover {
      background-color: var(--stone2);
    }

    .filter-pill--active {
      background-color: var(--forest-deep);
      border-color: var(--forest-deep);
      color: var(--bone);
    }

    .filter-pill--active:hover {
      background-color: var(--forest-deep);
    }

    .testimonials-grid {
      display: grid;
      gap: 1.25rem;
    }

    @media (min-width: 768px) {
      .testimonials-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (min-width: 1024px) {
      .testimonials-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .testimonial-card {
      background-color: var(--stone2);
      border-radius: 1.5rem;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .testimonial-quote-icon {
      color: var(--clay);
      display: inline-flex;
      margin-bottom: 1.25rem;
    }

    .testimonial-quote {
      margin: 0;
      font-size: 1.45rem;
      line-height: 1.38;
      color: var(--forest-deep);
    }

    .testimonial-author {
      margin: 1.75rem 0 0;
      font-size: 0.875rem;
      color: var(--mute);
    }
  `,
})
export class TestimonialsPage {
  readonly categories = VOICE_CATEGORIES;
  readonly activeCategory = signal<VoiceCategory>('All');

  readonly filteredTestimonials = computed(() => {
    const cat = this.activeCategory();
    if (cat === 'All') {
      return TESTIMONIALS;
    }
    return TESTIMONIALS.filter((t) => t.category === cat);
  });
}
