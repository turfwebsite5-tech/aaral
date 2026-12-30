import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC_INFO } from '../data/clinic.data';
import { IconComponent } from './icon.component';
import { RevealDirective } from './reveal.directive';

@Component({
  selector: 'app-cta-banner',
  standalone: true,
  imports: [RouterLink, IconComponent, RevealDirective],
  template: `
    <section class="cta-wrap">
      <div class="container-x">
        <div class="cta-card" appReveal>
          <svg
            class="cta-watermark"
            viewBox="0 0 200 200"
            aria-hidden="true"
          >
            <g fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M 100 24 L 115 33 L 64 62 L 64 68 L 93 85 L 93 130 L 152 96 L 152 112 L 100 142 L 77 129 L 77 104 L 64 96 L 64 121 L 48 112 L 48 54 Z M 64 76 L 64 88 L 77 95 L 77 83 Z"
              />
              <path
                d="M 124 38 L 152 54 L 152 88 L 136 97 L 136 74 L 114 87 L 114 110 L 99 119 L 99 58 L 114 49 L 114 71 L 136 58 L 136 52 L 115 40 Z"
              />
            </g>
          </svg>

          <div class="cta-content">
            <p class="eyebrow eyebrow--light">{{ eyebrow() }}</p>
            <h2 class="cta-title font-serif">{{ heading() }}</h2>
            <p class="cta-subtitle">{{ subtitle() }}</p>
            <div class="cta-actions">
              <a class="btn-bone" [href]="clinic.phoneHref">
                <app-icon name="phone" [size]="16" />
                <span>Call {{ clinic.phoneDisplay }}</span>
              </a>
              <a class="btn-bone-ghost" routerLink="/booking">
                <span>Request an appointment</span>
                <app-icon name="arrow-right" [size]="16" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta-wrap {
      padding-bottom: 5rem;
    }

    @media (min-width: 1024px) {
      .cta-wrap {
        padding-bottom: 7rem;
      }
    }

    .cta-card {
      position: relative;
      overflow: hidden;
      border-radius: 2rem;
      background-color: var(--forest-deep);
      color: var(--bone);
      padding: 3rem 1.75rem;
    }

    @media (min-width: 640px) {
      .cta-card {
        padding: 4.5rem 3.5rem;
      }
    }

    @media (min-width: 1024px) {
      .cta-card {
        padding: 5.5rem 5rem;
      }
    }

    .cta-watermark {
      position: absolute;
      right: -2rem;
      top: 50%;
      transform: translateY(-50%);
      width: 22rem;
      height: 22rem;
      color: rgba(251, 249, 253, 0.06);
      pointer-events: none;
    }

    .cta-content {
      position: relative;
      z-index: 1;
      max-width: 48rem;
    }

    .cta-title {
      margin: 1rem 0 0;
      font-size: 2.5rem;
      line-height: 1.02;
      color: var(--bone);
      letter-spacing: -0.02em;
    }

    @media (min-width: 640px) {
      .cta-title {
        font-size: 3.25rem;
      }
    }

    @media (min-width: 1024px) {
      .cta-title {
        font-size: 4.5rem;
      }
    }

    .cta-subtitle {
      margin: 1.25rem 0 0;
      max-width: 34rem;
      font-size: 1rem;
      line-height: 1.65;
      color: rgba(251, 249, 253, 0.82);
    }

    .cta-actions {
      margin-top: 2.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
      align-items: flex-start;
    }

    @media (min-width: 640px) {
      .cta-actions {
        flex-direction: row;
        align-items: center;
      }
    }
  `,
})
export class CtaBannerComponent {
  readonly eyebrow = input<string>('APPOINTMENTS');
  readonly heading = input<string>('Ready to be heard properly?');
  readonly subtitle = input<string>(
    'Call the clinic to book directly, or send a request and we will call you back to confirm a time.',
  );
  readonly clinic = CLINIC_INFO;
}
