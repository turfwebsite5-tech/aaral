import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CONCERN_AREAS } from '../../data/clinic.data';
import { CtaBannerComponent } from '../../shared/cta-banner.component';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [RouterLink, IconComponent, CtaBannerComponent, RevealDirective],
  template: `
    <section class="page-hero">
      <div class="container-x" appReveal>
        <p class="eyebrow">SERVICES</p>
        <h1 class="page-h1 font-serif">
          Treatments for the <em class="italic-clay">whole</em> person.
        </h1>
        <p class="page-lead">
          We see children, expectant mothers and elders for a wide range of acute and long-standing concerns. Below are the areas patients most often ask us about.
        </p>
      </div>
    </section>

    <section class="services-list-section">
      <div class="container-x">
        <div class="services-rows">
          @for (area of areas; track area.id; let i = $index) {
            <a
              class="service-row"
              routerLink="/booking"
              [queryParams]="{ concern: area.title }"
              [attr.aria-label]="'Book for ' + area.title"
              appReveal
              [delay]="i * 50"
            >
              <span class="service-num font-mono">{{ area.num }}</span>

              <h2 class="service-title font-serif">{{ area.title }}</h2>

              <p class="service-desc">{{ area.description }}</p>

              <div class="service-right">
                @if (area.image) {
                  <div class="service-thumb">
                    <img [src]="area.image" [alt]="area.title" loading="lazy" />
                  </div>
                }
                <span class="service-arrow" aria-hidden="true">
                  <app-icon name="arrow-right" [size]="17" />
                </span>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <section class="modes-section">
      <div class="container-x" appReveal>
        <div class="modes-grid">
          <div class="mode-card">
            <p class="eyebrow">IN-CLINIC</p>
            <h2 class="mode-title font-serif">In-clinic</h2>
            <p class="mode-desc">
              Face-to-face consultations at the clinic, with remedies dispensed on the day.
            </p>
          </div>

          <div class="mode-card">
            <p class="eyebrow">ONLINE VIDEO</p>
            <h2 class="mode-title font-serif">Online video</h2>
            <p class="mode-desc">
              Consult from home by video call. Remedies can be couriered directly to your doorstep.
            </p>
          </div>
        </div>

        <p class="modes-note">
          Homeopathy is a complementary therapy. Please keep seeing your doctor for diagnosis and urgent care.
        </p>
      </div>
    </section>

    <app-cta-banner />
  `,
  styles: `
    .page-hero {
      padding-top: 3rem;
      padding-bottom: 3rem;
    }

    @media (min-width: 1024px) {
      .page-hero {
        padding-top: 4.5rem;
        padding-bottom: 4rem;
      }
    }

    .page-h1 {
      margin: 1rem 0 0;
      max-width: 50rem;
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

    .services-list-section {
      padding-bottom: 5rem;
    }

    .services-rows {
      border-bottom: 1px solid var(--line);
    }

    .service-row {
      display: grid;
      grid-template-columns: 2.5rem 1fr;
      gap: 0.85rem 1.5rem;
      align-items: center;
      padding-block: 1.75rem;
      border-top: 1px solid var(--line);
      transition: background-color 0.25s ease;
    }

    @media (min-width: 1024px) {
      .service-row {
        grid-template-columns: 3.5rem 18rem 1fr auto;
        gap: 2rem;
        padding-block: 2rem;
      }
    }

    .service-num {
      font-size: 0.8125rem;
      color: var(--mute);
    }

    .service-title {
      margin: 0;
      font-size: 2rem;
      line-height: 1.08;
      color: var(--forest-deep);
      transition: color 0.25s ease;
    }

    @media (min-width: 640px) {
      .service-title {
        font-size: 2.35rem;
      }
    }

    .service-row:hover .service-title {
      color: var(--clay);
    }

    .service-desc {
      margin: 0;
      grid-column: 2 / -1;
      font-size: 0.9375rem;
      line-height: 1.6;
      color: var(--mute);
      max-width: 32rem;
    }

    @media (min-width: 1024px) {
      .service-desc {
        grid-column: auto;
      }
    }

    .service-right {
      grid-column: 2 / -1;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 1rem;
    }

    @media (min-width: 1024px) {
      .service-right {
        grid-column: auto;
      }
    }

    .service-thumb {
      width: 5.25rem;
      height: 3.1rem;
      border-radius: 9999px;
      overflow: hidden;
      background-color: var(--stone2);
      flex-shrink: 0;
    }

    .service-thumb img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.6s ease;
    }

    .service-row:hover .service-thumb img {
      transform: scale(1.08);
    }

    .service-arrow {
      width: 2.75rem;
      height: 2.75rem;
      border-radius: 9999px;
      background-color: var(--forest-deep);
      color: var(--bone);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.25s ease, transform 0.25s ease;
      flex-shrink: 0;
    }

    .service-row:hover .service-arrow {
      background-color: var(--clay);
      transform: translateX(3px);
    }

    /* Modes */
    .modes-section {
      padding-bottom: 5rem;
    }

    .modes-grid {
      display: grid;
      gap: 1.25rem;
    }

    @media (min-width: 768px) {
      .modes-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .mode-card {
      background-color: var(--stone2);
      border-radius: 1.5rem;
      padding: 2rem;
    }

    .mode-title {
      margin: 0.75rem 0 0;
      font-size: 2rem;
      color: var(--forest-deep);
    }

    .mode-desc {
      margin: 0.65rem 0 0;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: var(--mute);
    }

    .modes-note {
      margin: 1.25rem 0 0;
      font-size: 0.875rem;
      color: var(--mute);
    }
  `,
})
export class ServicesPage {
  readonly areas = CONCERN_AREAS;
}
