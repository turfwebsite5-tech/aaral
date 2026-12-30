import { Component, input } from '@angular/core';
import { PRINCIPLES_MARQUEE } from '../data/clinic.data';

@Component({
  selector: 'app-marquee-strip',
  standalone: true,
  template: `
    <section
      class="marquee-strip"
      [class.marquee-strip--dark]="theme() === 'dark'"
      aria-label="Homeopathic principles"
    >
      <div class="marquee-track">
        @for (pass of [1, 2]; track pass) {
          <div class="marquee-group" [attr.aria-hidden]="pass === 2 ? 'true' : null">
            @for (phrase of phrases; track phrase) {
              <span class="marquee-phrase">{{ phrase }}</span>
              <span class="marquee-star" aria-hidden="true">*</span>
            }
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .marquee-strip {
      width: 100%;
      overflow: hidden;
      border-top: 1px solid var(--line);
      border-bottom: 1px solid var(--line);
      background-color: var(--bone);
      color: var(--forest-deep);
      padding-block: 1.75rem;
    }

    .marquee-strip--dark {
      border-color: rgba(251, 249, 253, 0.14);
      background-color: var(--forest-deep);
      color: var(--bone);
    }

    .marquee-strip--dark .marquee-star {
      color: var(--clay-light);
    }

    .marquee-track {
      display: flex;
      width: max-content;
      animation: marqueeScroll 34s linear infinite;
    }

    .marquee-strip:hover .marquee-track {
      animation-play-state: paused;
    }

    .marquee-group {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .marquee-phrase {
      font-family: var(--font-serif);
      font-style: italic;
      font-size: 2rem;
      line-height: 1.08;
      padding-inline: 1.5rem;
      white-space: nowrap;
    }

    .marquee-star {
      font-family: var(--font-serif);
      font-size: 1.75rem;
      color: var(--clay);
      line-height: 1;
      user-select: none;
    }

    @media (min-width: 640px) {
      .marquee-strip {
        padding-block: 2.25rem;
      }

      .marquee-phrase {
        font-size: 3.15rem;
        padding-inline: 2.5rem;
      }

      .marquee-star {
        font-size: 2.5rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .marquee-track {
        animation: none;
      }
    }
  `,
})
export class MarqueeStripComponent {
  readonly theme = input<'light' | 'dark'>('light');
  readonly phrases = PRINCIPLES_MARQUEE;
}
