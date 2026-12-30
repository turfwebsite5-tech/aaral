import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { CLINIC_INFO } from '../../data/clinic.data';
import { IconComponent } from '../../shared/icon.component';
import { RevealDirective } from '../../shared/reveal.directive';
import { ToastService } from '../../shared/toast.service';

@Component({
  selector: 'app-booking-page',
  standalone: true,
  imports: [FormsModule, IconComponent, RevealDirective],
  template: `
    <section class="page-hero">
      <div class="container-x" appReveal>
        <p class="eyebrow">APPOINTMENTS</p>
        <h1 class="page-h1 font-serif">
          Request your <em class="italic-clay">visit.</em>
        </h1>
        <p class="page-lead">
          Choose a preferred date and time. This is a request — the clinic will call you to confirm your appointment.
        </p>
      </div>
    </section>

    <section class="booking-section">
      <div class="container-x booking-grid">
        <div class="booking-card" appReveal>
          @if (submitted()) {
            <div class="booking-success">
              <div class="success-badge">
                <app-icon name="check" [size]="20" />
              </div>
              <h2 class="font-serif">Request received</h2>
              <p>
                Thank you, {{ name }}. We have logged your request for an <strong>{{ mode }}</strong> consultation
                ({{ patientType }}) during <strong>{{ preferredTime }}</strong>. Our clinic will call
                <strong>{{ phone }}</strong> to confirm your slot.
              </p>
              <button type="button" class="btn-ghost" (click)="resetForm()">
                Submit another request
              </button>
            </div>
          } @else {
            <form class="booking-form" (ngSubmit)="onSubmit()">
              <div class="form-row-2">
                <div>
                  <label class="field-label" for="booking-name">Full name *</label>
                  <input
                    id="booking-name"
                    name="name"
                    type="text"
                    class="field-input"
                    [(ngModel)]="name"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div>
                  <label class="field-label" for="booking-phone">Phone *</label>
                  <input
                    id="booking-phone"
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
                <label class="field-label" for="booking-email">Email (optional)</label>
                <input
                  id="booking-email"
                  name="email"
                  type="email"
                  class="field-input"
                  [(ngModel)]="email"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label class="field-label" for="booking-date">Preferred date *</label>
                <input
                  id="booking-date"
                  name="preferredDate"
                  type="date"
                  class="field-input"
                  [(ngModel)]="preferredDate"
                  required
                />
              </div>

              <div>
                <span class="field-label">Preferred time</span>
                <div class="pill-radio-group" role="radiogroup" aria-label="Preferred time">
                  @for (slot of timeSlots; track slot) {
                    <button
                      type="button"
                      role="radio"
                      class="pill-radio"
                      [class.pill-radio--active]="preferredTime === slot"
                      [attr.aria-checked]="preferredTime === slot"
                      (click)="preferredTime = slot"
                    >
                      {{ slot }}
                    </button>
                  }
                </div>
              </div>

              <div class="form-row-2">
                <div>
                  <span class="field-label">Patient</span>
                  <div class="pill-radio-group" role="radiogroup" aria-label="Patient type">
                    @for (type of patientTypes; track type) {
                      <button
                        type="button"
                        role="radio"
                        class="pill-radio"
                        [class.pill-radio--active]="patientType === type"
                        [attr.aria-checked]="patientType === type"
                        (click)="patientType = type"
                      >
                        {{ type }}
                      </button>
                    }
                  </div>
                </div>

                <div>
                  <span class="field-label">Consultation</span>
                  <div class="pill-radio-group" role="radiogroup" aria-label="Consultation mode">
                    @for (m of modes; track m) {
                      <button
                        type="button"
                        role="radio"
                        class="pill-radio"
                        [class.pill-radio--active]="mode === m"
                        [attr.aria-checked]="mode === m"
                        (click)="mode = m"
                      >
                        {{ m }}
                      </button>
                    }
                  </div>
                </div>
              </div>

              <div>
                <label class="field-label" for="booking-concern">Main health concern</label>
                <textarea
                  id="booking-concern"
                  name="concern"
                  class="field-textarea"
                  [(ngModel)]="concern"
                  placeholder="Briefly share what you'd like help with"
                ></textarea>
              </div>

              <button type="submit" class="btn-primary submit-btn" [disabled]="submitting()">
                {{ submitting() ? 'Submitting...' : 'Request appointment' }}
              </button>

              <p class="booking-caption">
                This is a request, not a confirmed booking. The clinic will call you to confirm.
              </p>
            </form>
          }
        </div>

        <aside class="booking-sidebar" appReveal [delay]="90">
          <div class="sidebar-dark-card">
            <span class="sidebar-phone-icon">
              <app-icon name="phone" [size]="20" />
            </span>
            <h2 class="sidebar-dark-title font-serif">Prefer to talk?</h2>
            <p class="sidebar-dark-desc">
              For the soonest available slot, call the clinic directly.
            </p>
            <a class="sidebar-dark-phone" [href]="clinic.phoneHref">
              {{ clinic.phoneDisplay }}
            </a>
          </div>

          <div class="sidebar-hours-card">
            <p class="sidebar-hours-eyebrow font-mono">
              <app-icon name="clock" [size]="14" />
              <span>CLINIC HOURS</span>
            </p>
            <ul class="sidebar-hours-list">
              @for (item of clinic.hours; track item.day) {
                <li>
                  <span>{{ item.day }}</span>
                  <span class="font-mono">{{ item.time }}</span>
                </li>
              }
            </ul>
          </div>
        </aside>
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
      max-width: 38rem;
      font-size: 1.0625rem;
      line-height: 1.65;
      color: var(--mute);
    }

    .booking-section {
      padding-bottom: 6rem;
    }

    .booking-grid {
      display: grid;
      gap: 2.5rem;
      align-items: start;
    }

    @media (min-width: 1024px) {
      .booking-grid {
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 3rem;
      }

      .booking-card {
        grid-column: span 7 / span 7;
      }

      .booking-sidebar {
        grid-column: span 5 / span 5;
      }
    }

    .booking-card {
      background-color: #ffffff;
      border: 1px solid var(--line);
      border-radius: 1.5rem;
      padding: 2rem;
    }

    @media (min-width: 640px) {
      .booking-card {
        padding: 2.5rem;
      }
    }

    .booking-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-row-2 {
      display: grid;
      gap: 1.1rem;
    }

    @media (min-width: 640px) {
      .form-row-2 {
        grid-template-columns: 1fr 1fr;
      }
    }

    .pill-radio-group {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .pill-radio {
      border-radius: 9999px;
      border: 1px solid var(--input-line);
      background-color: var(--bone);
      color: var(--forest-deep);
      padding: 0.52rem 1rem;
      font-size: 0.8125rem;
      font-weight: 600;
      transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
    }

    .pill-radio--active {
      background-color: var(--forest-deep);
      border-color: var(--forest-deep);
      color: var(--bone);
    }

    .submit-btn {
      width: 100%;
      margin-top: 0.35rem;
    }

    .booking-caption {
      margin: 0;
      text-align: center;
      font-size: 0.8125rem;
      color: var(--mute);
    }

    .booking-success {
      padding: 1.5rem;
      border-radius: 1.25rem;
      background-color: var(--sage-soft);
      text-align: center;
    }

    .success-badge {
      width: 3rem;
      height: 3rem;
      margin: 0 auto 1rem;
      border-radius: 9999px;
      background-color: var(--forest-deep);
      color: var(--bone);
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .booking-success h2 {
      margin: 0;
      font-size: 2.1rem;
      color: var(--forest-deep);
    }

    .booking-success p {
      margin: 0.75rem auto 1.5rem;
      max-width: 28rem;
      font-size: 0.9375rem;
      line-height: 1.65;
      color: var(--mute);
    }

    /* Sidebar */
    .booking-sidebar {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .sidebar-dark-card {
      background-color: var(--forest-deep);
      color: var(--bone);
      border-radius: 1.5rem;
      padding: 2rem;
    }

    .sidebar-phone-icon {
      color: var(--clay-light);
      display: inline-flex;
      margin-bottom: 1rem;
    }

    .sidebar-dark-title {
      margin: 0;
      font-size: 2rem;
      line-height: 1.1;
      color: var(--bone);
    }

    .sidebar-dark-desc {
      margin: 0.6rem 0 0;
      font-size: 0.9375rem;
      line-height: 1.6;
      color: rgba(251, 249, 253, 0.8);
    }

    .sidebar-dark-phone {
      display: inline-block;
      margin-top: 1.5rem;
      font-family: var(--font-sans);
      font-size: 1.85rem;
      font-weight: 600;
      letter-spacing: -0.02em;
      font-variant-numeric: lining-nums tabular-nums;
      color: var(--bone);
      transition: color 0.2s ease;
    }

    .sidebar-dark-phone:hover {
      color: var(--clay-light);
    }

    .sidebar-hours-card {
      background-color: #ffffff;
      border: 1px solid var(--line);
      border-radius: 1.5rem;
      padding: 2rem;
    }

    .sidebar-hours-eyebrow {
      margin: 0;
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.75rem;
      letter-spacing: 0.2em;
      color: var(--forest);
    }

    .sidebar-hours-list {
      list-style: none;
      margin: 1.25rem 0 0;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.65rem;
      font-size: 0.875rem;
    }

    .sidebar-hours-list li {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      padding-bottom: 0.65rem;
      border-bottom: 1px solid var(--line);
      color: var(--mute);
    }

    .sidebar-hours-list li:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }

    .sidebar-hours-list li span:last-child {
      color: var(--forest-deep);
    }

    .sidebar-pill-wrap {
      margin-top: 1.25rem;
    }
  `,
})
export class BookingPage implements OnInit {
  readonly clinic = CLINIC_INFO;
  readonly timeSlots = [
    'Mon – Fri Evening (7:00 PM – 9:00 PM)',
    'Sat – Sun Morning (10:00 AM – 1:00 PM)',
    'Sat – Sun Evening (5:00 PM – 8:00 PM)',
  ] as const;
  readonly patientTypes = ['New patient', 'Existing patient'] as const;
  readonly modes = ['In-clinic', 'Online video'] as const;

  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);

  name = '';
  phone = '';
  email = '';
  preferredDate = '';
  preferredTime: string = this.timeSlots[0];
  patientType: string = this.patientTypes[0];
  mode: string = this.modes[0];
  concern = '';

  readonly submitting = signal(false);
  readonly submitted = signal(false);

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      const concernParam = params.get('concern');
      if (concernParam) {
        this.concern = `Regarding: ${concernParam}`;
      }
    });
  }

  onSubmit(): void {
    if (!this.name.trim() || !this.phone.trim() || !this.preferredDate) {
      this.toast.show('Please enter your name, phone number, and preferred date.', 'error');
      return;
    }
    this.submitting.set(true);
    setTimeout(() => {
      this.submitting.set(false);
      this.submitted.set(true);
      this.toast.show('Appointment request received. The clinic will call you to confirm.', 'success');
    }, 350);
  }

  resetForm(): void {
    this.name = '';
    this.phone = '';
    this.email = '';
    this.preferredDate = '';
    this.concern = '';
    this.submitted.set(false);
  }
}
