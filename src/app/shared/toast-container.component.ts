import { Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  template: `
    <div class="toast-region" aria-live="polite" aria-atomic="true">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="toast-pill"
          [class.toast-pill--error]="toast.type === 'error'"
          [class.toast-pill--success]="toast.type === 'success'"
          role="status"
        >
          <span class="toast-icon" aria-hidden="true">
            @if (toast.type === 'error') {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            } @else {
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="m9 12 2 2 4-4" />
              </svg>
            }
          </span>
          <span class="toast-text">{{ toast.text }}</span>
        </div>
      }
    </div>
  `,
  styles: `
    .toast-region {
      position: fixed;
      top: 1.25rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 120;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      pointer-events: none;
      width: max-content;
      max-width: calc(100vw - 2rem);
    }

    .toast-pill {
      pointer-events: auto;
      display: inline-flex;
      align-items: center;
      gap: 0.6rem;
      padding: 0.72rem 1.15rem;
      border-radius: 9999px;
      background: rgba(251, 249, 253, 0.94);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(91, 42, 142, 0.18);
      box-shadow: 0 14px 36px -12px rgba(61, 25, 100, 0.25);
      color: var(--forest-deep);
      font-size: 0.875rem;
      font-weight: 500;
      animation: toastSlideIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .toast-pill--success .toast-icon {
      color: var(--forest);
      display: inline-flex;
    }

    .toast-pill--error .toast-icon {
      color: #b91c1c;
      display: inline-flex;
    }

    @keyframes toastSlideIn {
      from {
        opacity: 0;
        transform: translateY(-10px) scale(0.97);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
  `,
})
export class ToastContainerComponent {
  readonly toastService = inject(ToastService);
}
