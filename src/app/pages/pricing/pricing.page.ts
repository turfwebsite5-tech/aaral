import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PRICING_FAQS, PRICING_PLANS } from '../../data/clinic.data';
import { CtaBannerComponent } from '../../shared/cta-banner.component';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';

@Component({
  selector: 'app-pricing-page',
  standalone: true,
  imports: [RouterLink, IconComponent, CtaBannerComponent, RevealDirective],
  template: `
    <section class="page-hero">
      <div class="container-x" appReveal>
        <p class="eyebrow">FEES</p>
        <h1 class="page-h1 font-serif">
          Clear fees, <em class="italic-clay">no</em> surprises.
        </h1>
        <p class="page-lead">
          Simple, transparent consultation fees. If you are unsure which option suits you, call us and we will explain.
        </p>
      </div>
    </section>

    <section class="plans-section">
      <div class="container-x">
        <div class="plans-grid">
          @for (plan of plans; track plan.id; let i = $index) {
            <article
              class="plan-card"
              [class.plan-card--featured]="plan.featured"
              appReveal
              [delay]="i * 70"
            >
              <div>
                <div class="plan-top-row">
                  <h2 class="plan-name font-serif">{{ plan.name }}</h2>
                  @if (plan.badge) {
                    <span class="plan-badge font-mono">{{ plan.badge }}</span>
                  }
                </div>

                <p class="plan-duration font-mono">{{ plan.duration }}</p>

                <div class="plan-price-row">
                  <span class="plan-price font-serif">{{ plan.price }}</span>
                  <span class="plan-cadence">{{ plan.cadence }}</span>
                </div>

                <ul class="plan-inclusions">
                  @for (inc of plan.inclusions; track inc) {
                    <li class="plan-inclusion">
                      <span class="plan-check">
                        <app-icon name="check" [size]="15" />
                      </span>
                      <span>{{ inc }}</span>
                    </li>
                  }
                </ul>
              </div>

              <a
                class="plan-btn"
                [class.plan-btn--featured]="plan.featured"
                routerLink="/booking"
                [queryParams]="{ concern: plan.name }"
              >
                <span>Book this</span>
                <app-icon name="arrow-right" [size]="15" />
              </a>
            </article>
          }
        </div>
      </div>
    </section>

    <section class="faq-section">
      <div class="container-x faq-grid">
        <div class="faq-left" appReveal>
          <p class="eyebrow">QUESTIONS</p>
          <h2 class="faq-h2 font-serif">Good to know</h2>
        </div>

        <div class="faq-list" appReveal [delay]="90">
          @for (faq of faqs; track faq.question; let i = $index) {
            <div class="faq-item">
              <button
                type="button"
                class="faq-trigger"
                [attr.aria-expanded]="openFaq() === i"
                (click)="toggleFaq(i)"
              >
                <span class="faq-question font-serif">{{ faq.question }}</span>
                <span class="faq-chevron" [class.faq-chevron--open]="openFaq() === i">
                  <app-icon name="chevron-down" [size]="18" />
                </span>
              </button>

              @if (openFaq() === i) {
                <div class="faq-answer">
                  <p>{{ faq.answer }}</p>
                </div>
              }
            </div>
          }
        </div>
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

    .plans-section {
      padding-bottom: 5.5rem;
    }

    .plans-grid {
      display: grid;
      gap: 1.25rem;
      grid-template-columns: 1fr;
    }

    @media (min-width: 1024px) {
      .plans-grid {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    .plan-card {
      background-color: #ffffff;
      border: 1px solid var(--line);
      border-radius: 1.5rem;
      padding: 2rem;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 2rem;
    }

    .plan-card--featured {
      background-color: var(--forest-deep);
      border-color: var(--forest-deep);
      color: var(--bone);
    }

    .plan-top-row {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .plan-duration {
      margin: 0.55rem 0 0;
      font-size: 12px;
      color: var(--mute);
    }

    .plan-card--featured .plan-duration {
      color: rgba(250, 247, 242, 0.72);
    }

    .plan-badge {
      border-radius: 9999px;
      background-color: var(--clay);
      color: var(--bone);
      padding: 0.3rem 0.7rem;
      font-size: 10px;
      letter-spacing: 0.12em;
      font-weight: 500;
      white-space: nowrap;
      flex-shrink: 0;
    }

    .plan-name {
      margin: 0;
      font-size: 2rem;
      line-height: 1.08;
      color: var(--forest-deep);
    }

    .plan-card--featured .plan-name {
      color: var(--bone);
    }

    .plan-price-row {
      margin-top: 1.25rem;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid var(--line);
      display: flex;
      align-items: baseline;
      gap: 0.5rem;
    }

    .plan-card--featured .plan-price-row {
      border-bottom-color: rgba(250, 247, 242, 0.16);
    }

    .plan-price {
      font-size: 2.35rem;
      line-height: 1;
      color: var(--forest-deep);
    }

    .plan-card--featured .plan-price {
      color: var(--bone);
    }

    .plan-cadence {
      font-size: 0.875rem;
      color: var(--mute);
    }

    .plan-card--featured .plan-cadence {
      color: rgba(250, 247, 242, 0.72);
    }

    .plan-inclusions {
      list-style: none;
      margin: 1.25rem 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }

    .plan-inclusion {
      display: flex;
      align-items: flex-start;
      gap: 0.6rem;
      font-size: 0.875rem;
      line-height: 1.45;
      color: var(--ink);
    }

    .plan-card--featured .plan-inclusion {
      color: rgba(250, 247, 242, 0.9);
    }

    .plan-check {
      color: var(--clay);
      margin-top: 0.15rem;
      display: inline-flex;
    }

    .plan-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      border-radius: 9999px;
      border: 1px solid rgba(91, 42, 142, 0.32);
      background-color: transparent;
      color: var(--forest-deep);
      padding: 0.85rem 1.25rem;
      font-size: 0.875rem;
      font-weight: 600;
      transition: background-color 0.25s ease, color 0.25s ease, transform 0.25s ease;
    }

    .plan-btn:hover {
      background-color: var(--forest-deep);
      border-color: var(--forest-deep);
      color: var(--bone);
      transform: translateY(-2px);
    }

    .plan-btn--featured {
      background-color: var(--bone);
      border-color: var(--bone);
      color: var(--forest-deep);
    }

    .plan-btn--featured:hover {
      background-color: #ffffff;
      border-color: #ffffff;
      color: var(--forest-deep);
    }

    /* FAQ */
    .faq-section {
      padding-bottom: 5.5rem;
    }

    @media (min-width: 1024px) {
      .faq-section {
        padding-bottom: 7rem;
      }
    }

    .faq-grid {
      display: grid;
      gap: 2.5rem;
      align-items: start;
    }

    @media (min-width: 1024px) {
      .faq-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
      }

      .faq-left {
        grid-column: span 4 / span 4;
      }

      .faq-list {
        grid-column: span 8 / span 8;
      }
    }

    .faq-h2 {
      margin: 0.85rem 0 0;
      font-size: 2.75rem;
      line-height: 1;
      color: var(--forest-deep);
    }

    @media (min-width: 640px) {
      .faq-h2 {
        font-size: 3.5rem;
      }
    }

    .faq-list {
      border-bottom: 1px solid var(--line);
    }

    .faq-item {
      border-top: 1px solid var(--line);
    }

    .faq-trigger {
      width: 100%;
      background: transparent;
      border: none;
      padding-block: 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
      text-align: left;
      color: var(--forest-deep);
    }

    .faq-question {
      font-size: 1.65rem;
      line-height: 1.2;
    }

    .faq-chevron {
      color: var(--mute);
      transition: transform 0.25s ease;
      display: inline-flex;
    }

    .faq-chevron--open {
      transform: rotate(180deg);
      color: var(--clay);
    }

    .faq-answer {
      padding-bottom: 1.5rem;
      color: var(--mute);
      font-size: 0.9375rem;
      line-height: 1.65;
    }

    .faq-answer p {
      margin: 0;
      max-width: 40rem;
    }
  `,
})
export class PricingPage {
  readonly plans = PRICING_PLANS;
  readonly faqs = PRICING_FAQS;
  readonly openFaq = signal<number | null>(0);

  toggleFaq(index: number): void {
    this.openFaq.update((curr) => (curr === index ? null : index));
  }
}
