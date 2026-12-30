import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CLINIC_INFO, NAV_ITEMS } from '../data/clinic.data';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, IconComponent],
  template: `
    <footer class="site-footer">
      <div class="container-x footer-grid">
        <div class="footer-col-brand">
          <a class="footer-brand-link" routerLink="/">
            <app-icon name="logo" [size]="42" />
            <span class="footer-brand-copy">
              <span class="footer-brand-name font-serif">{{ clinic.brandName }}</span>
              <span class="footer-brand-sub font-mono">{{ clinic.brandSub }}</span>
              <span class="footer-brand-tamil" lang="ta">{{ clinic.brandTamil }}</span>
            </span>
          </a>

          <p class="footer-tagline">
            Personalised homeopathic care for children, expectant mothers and elders. Homeopathy works alongside, not instead of, your regular medical care.
          </p>

          <a class="footer-phone" [href]="clinic.phoneHref">
            {{ clinic.phoneDisplay }}
          </a>
        </div>

        <div class="footer-col-explore">
          <p class="eyebrow eyebrow--footer">EXPLORE</p>
          <ul class="footer-links">
            @for (item of exploreLinks; track item.path) {
              <li>
                <a class="footer-link" [routerLink]="item.path">{{ item.label }}</a>
              </li>
            }
          </ul>
        </div>

        <div class="footer-col-visit">
          <p class="eyebrow eyebrow--footer">VISIT</p>

          <div class="visit-row">
            <span class="visit-icon">
              <app-icon name="map-pin" [size]="16" />
            </span>
            <span>{{ clinic.addressInline }}</span>
          </div>

          <div class="visit-row">
            <span class="visit-icon">
              <app-icon name="mail" [size]="16" />
            </span>
            <a class="visit-email" [href]="clinic.emailHref">{{ clinic.email }}</a>
          </div>

          <div class="visit-row">
            <span class="visit-icon">
              <app-icon name="instagram" [size]="16" />
            </span>
            <a
              class="visit-email"
              [href]="clinic.instagramHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ clinic.instagramHandle }}
            </a>
          </div>

          <ul class="hours-list">
            @for (item of clinic.hours; track item.day) {
              <li class="hours-item">
                <span class="hours-day">{{ item.day }}</span>
                <span class="hours-time font-mono">{{ item.time }}</span>
              </li>
            }
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="container-x footer-bottom-inner">
          <p>© 2026 Aaral Clinic. All rights reserved.</p>
          <p>In an emergency, call your local emergency number.</p>
        </div>
      </div>
    </footer>

    <!-- Sticky mobile bottom bar -->
    <div class="mobile-sticky-bar" aria-label="Quick actions">
      <a class="mobile-bar-call" [href]="clinic.phoneHref">
        <app-icon name="phone" [size]="15" />
        <span>Call clinic</span>
      </a>
      <a class="mobile-bar-book" routerLink="/booking">
        <span>Request visit</span>
      </a>
    </div>
  `,
  styles: `
    .site-footer {
      background-color: var(--forest-ink);
      color: var(--bone);
      padding-bottom: 6.5rem;
    }

    @media (min-width: 768px) {
      .site-footer {
        padding-bottom: 0;
      }
    }

    .footer-grid {
      display: grid;
      gap: 3rem;
      padding-block: 5rem;
    }

    @media (min-width: 768px) {
      .footer-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
      }

      .footer-col-brand {
        grid-column: span 5 / span 5;
      }

      .footer-col-explore {
        grid-column: span 3 / span 3;
      }

      .footer-col-visit {
        grid-column: span 4 / span 4;
      }
    }

    .footer-brand-link {
      display: inline-flex;
      align-items: center;
      gap: 0.75rem;
    }

    .footer-brand-copy {
      display: flex;
      flex-direction: column;
      line-height: 1;
    }

    .footer-brand-name {
      font-size: 1.5rem;
      font-weight: 600;
      letter-spacing: -0.025em;
      color: var(--bone);
    }

    .footer-brand-sub {
      margin-top: 0.2rem;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.3em;
      color: rgba(250, 247, 242, 0.65);
    }

    .footer-brand-tamil {
      margin-top: 0.3rem;
      font-family: var(--font-tamil);
      font-size: 12px;
      font-weight: 600;
      color: var(--clay-light);
      line-height: 1.3;
    }

    .footer-tagline {
      margin: 1.5rem 0 0;
      max-width: 24rem;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: rgba(251, 249, 253, 0.78);
    }

    .footer-phone {
      display: inline-block;
      margin-top: 2rem;
      font-family: var(--font-sans);
      font-size: 2rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      font-variant-numeric: lining-nums tabular-nums;
      line-height: 1.05;
      color: var(--bone);
      transition: color 0.25s ease;
    }

    @media (min-width: 640px) {
      .footer-phone {
        font-size: 2.5rem;
      }
    }

    .footer-phone:hover {
      color: var(--clay-light);
    }

    .footer-pill-wrap {
      margin-top: 0.85rem;
    }

    .eyebrow--footer {
      color: rgba(251, 249, 253, 0.72);
      margin-bottom: 1.25rem;
    }

    .footer-links {
      list-style: none;
      margin: 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.7rem;
    }

    .footer-link {
      font-size: 0.9375rem;
      color: rgba(251, 249, 253, 0.88);
      transition: color 0.2s ease;
    }

    .footer-link:hover {
      color: var(--clay-light);
    }

    .footer-col-visit {
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
      font-size: 0.875rem;
      color: rgba(251, 249, 253, 0.9);
    }

    .footer-col-visit .eyebrow--footer {
      margin-bottom: 0.25rem;
    }

    .visit-row {
      display: flex;
      align-items: flex-start;
      gap: 0.65rem;
      line-height: 1.6;
    }

    .visit-icon {
      color: var(--clay-light);
      margin-top: 0.2rem;
      display: inline-flex;
    }

    .visit-email {
      transition: color 0.2s ease;
    }

    .visit-email:hover {
      color: var(--clay-light);
    }

    .hours-list {
      list-style: none;
      margin: 0.25rem 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
    }

    .hours-item {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      font-size: 0.875rem;
      padding-bottom: 0.45rem;
      border-bottom: 1px solid rgba(250, 247, 242, 0.1);
    }

    .hours-day {
      color: rgba(250, 247, 242, 0.75);
    }

    .hours-time {
      font-size: 0.8125rem;
      color: var(--bone);
    }

    .footer-bottom {
      border-top: 1px solid rgba(250, 247, 242, 0.12);
    }

    .footer-bottom-inner {
      padding-block: 1.5rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      font-size: 0.75rem;
      color: rgba(250, 247, 242, 0.62);
    }

    .footer-bottom-inner p {
      margin: 0;
    }

    @media (min-width: 640px) {
      .footer-bottom-inner {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }
    }

    /* Sticky mobile action bar */
    .mobile-sticky-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 50;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.65rem;
      padding: 0.75rem 1rem calc(0.75rem + env(safe-area-inset-bottom));
      background: rgba(251, 249, 253, 0.92);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-top: 1px solid var(--line);
    }

    @media (min-width: 768px) {
      .mobile-sticky-bar {
        display: none;
      }
    }

    .mobile-bar-call {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.45rem;
      border-radius: 9999px;
      background-color: var(--forest-deep);
      color: var(--bone);
      padding: 0.75rem 1rem;
      font-size: 0.875rem;
      font-weight: 600;
    }

    .mobile-bar-book {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 9999px;
      border: 1px solid rgba(91, 42, 142, 0.35);
      background-color: #ffffff;
      color: var(--forest-deep);
      padding: 0.75rem 1rem;
      font-size: 0.875rem;
      font-weight: 600;
    }
  `,
})
export class FooterComponent {
  readonly clinic = CLINIC_INFO;
  readonly exploreLinks = [...NAV_ITEMS, { num: '07', label: 'Book a visit', path: '/booking' }];
}
