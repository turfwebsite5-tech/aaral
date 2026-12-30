import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CLINIC_INFO } from '../../data/clinic.data';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [FormsModule, IconComponent, RevealDirective],
  template: `
    <section class="page-hero">
      <div class="container-x" appReveal>
        <p class="eyebrow">CONTACT</p>
        <h1 class="page-h1 font-serif">
          Talk to <em class="italic-clay">us.</em>
        </h1>
        <p class="page-lead">
          Call, message or send an enquiry below. We usually reply within one working day.
        </p>
      </div>
    </section>

    <section class="contact-section">
      <div class="container-x contact-grid">
        <div class="contact-info" appReveal>
          <a class="contact-phone" [href]="clinic.phoneHref">
            {{ clinic.phoneDisplay }}
          </a>

          <div class="contact-quick-btns">
            <a class="btn-primary" [href]="clinic.phoneHref">
              <app-icon name="phone" [size]="15" />
              <span>Call now</span>
            </a>
            <a
              class="btn-ghost"
              [href]="clinic.whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
            >
              <app-icon name="message" [size]="15" />
              <span>WhatsApp</span>
            </a>
          </div>

          <div class="contact-details">
            <div class="detail-block">
              <p class="detail-eyebrow font-mono">
                <span class="detail-icon"><app-icon name="map-pin" [size]="15" /></span>
                <span>ADDRESS</span>
              </p>
              <p class="detail-body">
                @for (line of clinic.addressLines; track line; let last = $last) {
                  {{ line }}@if (!last) {<br />}
                }
              </p>
              <a
                class="maps-link"
                [href]="clinic.mapsHref"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Open in Google Maps</span>
                <app-icon name="arrow-up-right" [size]="14" />
              </a>
            </div>

            <div class="detail-block">
              <p class="detail-eyebrow font-mono">
                <span class="detail-icon"><app-icon name="mail" [size]="15" /></span>
                <span>EMAIL</span>
              </p>
              <a class="detail-email" [href]="clinic.emailHref">{{ clinic.email }}</a>
            </div>

            <div class="detail-block">
              <p class="detail-eyebrow font-mono">
                <span class="detail-icon"><app-icon name="instagram" [size]="15" /></span>
                <span>INSTAGRAM</span>
              </p>
              <a
                class="detail-email"
                [href]="clinic.instagramHref"
                target="_blank"
                rel="noopener noreferrer"
              >
                {{ clinic.instagramHandle }}
              </a>
            </div>

            <div class="detail-block">
              <p class="detail-eyebrow font-mono">
                <span class="detail-icon"><app-icon name="clock" [size]="15" /></span>
                <span>HOURS</span>
              </p>
              <ul class="contact-hours">
                @for (item of clinic.hours; track item.day) {
                  <li>
                    <span>{{ item.day }}</span>
                    <span class="font-mono">{{ item.time }}</span>
                  </li>
                }
              </ul>
            </div>
          </div>

          <p class="emergency-note">
            For medical emergencies, please call your local emergency number or visit the nearest hospital.
          </p>
        </div>

        <div class="contact-form-card" appReveal [delay]="90">
          <h2 class="form-card-title font-serif">Send an enquiry</h2>
          <p class="form-card-sub">
            Questions about treatment, fees or remedies — we're happy to help.
          </p>

          @if (submitted()) {
            <div class="form-success-box">
              <div class="form-success-icon">
                <app-icon name="check" [size]="18" />
              </div>
              <h3 class="font-serif">Enquiry received</h3>
              <p>
                Thank you, {{ name }}. We will get back to you via {{ contactMode }} within one working day.
              </p>
              <button type="button" class="btn-ghost" (click)="resetForm()">Send another enquiry</button>
            </div>
          } @else {
            <form class="enquiry-form" (ngSubmit)="onSubmit()">
              <div class="form-row-2">
                <div>
                  <label class="field-label" for="contact-name">Full name *</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    class="field-input"
                    [(ngModel)]="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label class="field-label" for="contact-phone">Phone *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    class="field-input"
                    [(ngModel)]="phone"
                    placeholder="6384151316"
                    required
                  />
                </div>
              </div>

              <div>
                <label class="field-label" for="contact-email">Email (optional)</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  class="field-input"
                  [(ngModel)]="email"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <span class="field-label">Preferred contact</span>
                <div class="toggle-group" role="group" aria-label="Preferred contact">
                  @for (mode of contactModes; track mode) {
                    <button
                      type="button"
                      class="toggle-pill"
                      [class.toggle-pill--active]="contactMode === mode"
                      [attr.aria-pressed]="contactMode === mode"
                      (click)="contactMode = mode"
                    >
                      {{ mode }}
                    </button>
                  }
                </div>
              </div>

              <div>
                <label class="field-label" for="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  class="field-textarea"
                  [(ngModel)]="message"
                  placeholder="How can we help?"
                ></textarea>
              </div>

              <button type="submit" class="btn-primary submit-btn" [disabled]="submitting()">
                {{ submitting() ? 'Sending...' : 'Send enquiry' }}
              </button>
            </form>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .page-hero {
      padding-top: 3rem;
      padding-bottom: 3rem;
    }

    @media (min-width: 1024px) {
      .page-hero {
        padding-top: 4.5rem;
        padding-bottom: 3.5rem;
      }
    }

    .page-h1 {
      margin: 1rem 0 0;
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
      max-width: 34rem;
      font-size: 1.0625rem;
      line-height: 1.65;
      color: var(--mute);
    }

    .contact-section {
      padding-bottom: 6rem;
    }

    .contact-grid {
      display: grid;
      gap: 3rem;
      align-items: start;
    }

    @media (min-width: 1024px) {
      .contact-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3.5rem;
      }

      .contact-info {
        grid-column: span 5 / span 5;
      }

      .contact-form-card {
        grid-column: span 7 / span 7;
      }
    }

    .contact-phone {
      display: inline-block;
      font-family: var(--font-sans);
      font-size: 2.25rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      font-variant-numeric: lining-nums tabular-nums;
      line-height: 1.05;
      color: var(--forest-deep);
      transition: color 0.2s ease;
    }

    @media (min-width: 640px) {
      .contact-phone {
        font-size: 2.65rem;
      }
    }

    .contact-phone:hover {
      color: var(--clay);
    }

    .contact-quick-btns {
      margin-top: 1.5rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    .contact-details {
      margin-top: 2.5rem;
      display: flex;
      flex-direction: column;
      gap: 1.75rem;
      border-top: 1px solid var(--line);
      padding-top: 2rem;
    }

    .detail-eyebrow {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      color: var(--forest);
    }

    .detail-icon {
      color: var(--clay);
      display: inline-flex;
    }

    .detail-body {
      margin: 0.55rem 0 0;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: var(--ink);
    }

    .maps-link {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      margin-top: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--forest-deep);
      border-bottom: 1px solid rgba(91, 42, 142, 0.35);
      padding-bottom: 0.1rem;
      transition: color 0.2s ease, border-color 0.2s ease;
    }

    .maps-link:hover {
      color: var(--clay);
      border-color: var(--clay);
    }

    .detail-email {
      display: inline-block;
      margin-top: 0.55rem;
      font-size: 0.9375rem;
      color: var(--ink);
      transition: color 0.2s ease;
    }

    .detail-email:hover {
      color: var(--clay);
    }

    .contact-hours {
      list-style: none;
      margin: 0.65rem 0 0;
      padding: 0;
      max-width: 19rem;
      display: flex;
      flex-direction: column;
      gap: 0.45rem;
      font-size: 0.875rem;
    }

    .contact-hours li {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      color: var(--mute);
    }

    .contact-hours li span:last-child {
      color: var(--forest-deep);
    }

    .pill-spacer {
      margin-top: 1.75rem;
    }

    .emergency-note {
      margin: 1.25rem 0 0;
      font-size: 0.8125rem;
      line-height: 1.6;
      color: var(--mute);
    }

    /* Form card */
    .contact-form-card {
      background-color: #ffffff;
      border: 1px solid var(--line);
      border-radius: 1.5rem;
      padding: 2rem;
    }

    @media (min-width: 640px) {
      .contact-form-card {
        padding: 2.5rem;
      }
    }

    .form-card-title {
      margin: 0;
      font-size: 2.25rem;
      line-height: 1.08;
      color: var(--forest-deep);
    }

    .form-card-sub {
      margin: 0.5rem 0 0;
      font-size: 0.9375rem;
      color: var(--mute);
    }

    .enquiry-form {
      margin-top: 1.75rem;
      display: flex;
      flex-direction: column;
      gap: 1.15rem;
    }

    .form-row-2 {
      display: grid;
      gap: 1rem;
    }

    @media (min-width: 640px) {
      .form-row-2 {
        grid-template-columns: 1fr 1fr;
      }
    }

    .toggle-group {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .toggle-pill {
      border-radius: 9999px;
      border: 1px solid var(--input-line);
      background: var(--bone);
      color: var(--forest-deep);
      padding: 0.52rem 1.05rem;
      font-size: 0.8125rem;
      font-weight: 600;
      transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    }

    .toggle-pill--active {
      background-color: var(--forest-deep);
      border-color: var(--forest-deep);
      color: var(--bone);
    }

    .submit-btn {
      width: 100%;
      margin-top: 0.25rem;
    }

    .form-success-box {
      margin-top: 1.75rem;
      padding: 2rem;
      border-radius: 1.25rem;
      background-color: var(--sage-soft);
      text-align: center;
    }

    .form-success-icon {
      width: 2.75rem;
      height: 2.75rem;
      margin: 0 auto 0.85rem;
      border-radius: 9999px;
      background: var(--forest-deep);
      color: var(--bone);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .form-success-box h3 {
      margin: 0;
      font-size: 1.85rem;
      color: var(--forest-deep);
    }

    .form-success-box p {
      margin: 0.6rem auto 1.35rem;
      max-width: 26rem;
      font-size: 0.9375rem;
      color: var(--mute);
      line-height: 1.6;
    }
  `,
})
export class ContactPage {
  readonly clinic = CLINIC_INFO;
  readonly contactModes = ['Phone', 'WhatsApp', 'Email'] as const;
  private readonly toast = inject(ToastService);

  name = '';
  phone = '';
  email = '';
  contactMode: 'Phone' | 'WhatsApp' | 'Email' = 'Phone';
  message = '';

  readonly submitting = signal(false);
  readonly submitted = signal(false);

  onSubmit(): void {
    if (!this.name.trim() || !this.phone.trim()) {
      this.toast.show('Please enter your full name and phone number.', 'error');
      return;
    }
    this.submitting.set(true);
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
      this.toast.show('Enquiry sent. We usually reply within one working day.', 'success');
    }, 350);
  }

  resetForm(): void {
    this.name = '';
    this.phone = '';
    this.email = '';
    this.message = '';
    this.submitted.set(false);
  }
}
