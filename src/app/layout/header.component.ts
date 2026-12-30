import { Component, HostListener, OnDestroy, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CLINIC_INFO, NAV_ITEMS } from '../data/clinic.data';
import { IconComponent } from '../shared/icon.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  template: `
    <header class="site-header" [class.site-header--scrolled]="scrolled()">
      <div class="container-x header-inner">
        <a class="brand-link" routerLink="/" (click)="closeDrawer()">
          <app-icon name="logo" [size]="42" />
          <span class="brand-copy">
            <span class="brand-name font-serif">{{ clinic.brandName }}</span>
            <span class="brand-sub font-mono">{{ clinic.brandSub }}</span>
            <span class="brand-tamil" lang="ta">{{ clinic.brandTamil }}</span>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Main">
          @for (item of navItems; track item.path) {
            <a
              class="nav-link"
              [routerLink]="item.path"
              routerLinkActive="nav-link--active"
              [routerLinkActiveOptions]="{ exact: item.path === '/' }"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="header-actions">
          <a class="header-phone" [href]="clinic.phoneHref">
            <span class="live-dot animate-pulse-dot" aria-hidden="true"></span>
            <app-icon name="phone" [size]="15" />
            <span>{{ clinic.phoneDisplay }}</span>
          </a>

          <a class="btn-primary header-book-btn" routerLink="/booking">
            Book a visit
          </a>

          <button
            type="button"
            class="mobile-menu-btn"
            [attr.aria-label]="drawerOpen() ? 'Close menu' : 'Open menu'"
            [attr.aria-expanded]="drawerOpen()"
            (click)="toggleDrawer()"
          >
            <app-icon [name]="drawerOpen() ? 'x' : 'menu'" [size]="18" />
          </button>
        </div>
      </div>
    </header>

    @if (drawerOpen()) {
      <div class="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
        <nav class="mobile-drawer-nav">
          @for (item of drawerItems; track item.path) {
            <a
              class="drawer-link"
              [routerLink]="item.path"
              (click)="closeDrawer()"
            >
              <span class="drawer-left">
                <span class="drawer-num font-mono">{{ item.num }}</span>
                <span class="drawer-label font-serif">{{ item.label }}</span>
              </span>
              <span class="drawer-arrow">
                <app-icon name="arrow-up-right" [size]="20" />
              </span>
            </a>
          }
        </nav>

        <div class="drawer-footer">
          <a class="btn-primary drawer-call-btn" [href]="clinic.phoneHref">
            <app-icon name="phone" [size]="16" />
            <span>Call {{ clinic.phoneDisplay }}</span>
          </a>
        </div>
      </div>
    }
  `,
  styles: `
    .site-header {
      position: sticky;
      top: 0;
      z-index: 60;
      height: 5rem;
      border-bottom: 1px solid transparent;
      background-color: rgba(251, 249, 253, 0.65);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      transition: background-color 0.5s ease, border-color 0.5s ease;
    }

    .site-header--scrolled {
      background-color: rgba(251, 249, 253, 0.88);
      border-bottom-color: var(--line);
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
    }

    .header-inner {
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1.5rem;
    }

    .brand-link {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      flex-shrink: 0;
    }

    .brand-copy {
      display: flex;
      flex-direction: column;
      line-height: 1;
    }

    .brand-name {
      display: block;
      font-size: 1.5rem;
      font-weight: 600;
      letter-spacing: -0.025em;
      color: var(--forest-deep);
    }

    .brand-sub {
      display: block;
      margin-top: 0.16rem;
      font-size: 9.5px;
      text-transform: uppercase;
      letter-spacing: 0.28em;
      color: var(--mute);
    }

    .brand-tamil {
      display: block;
      margin-top: 0.14rem;
      font-family: var(--font-tamil);
      font-size: 10.5px;
      font-weight: 600;
      color: var(--forest);
      line-height: 1.25;
      white-space: nowrap;
    }

    .desktop-nav {
      display: none;
      align-items: center;
      gap: 1.35rem;
    }

    @media (min-width: 1024px) {
      .desktop-nav {
        display: flex;
      }
    }

    .nav-link {
      position: relative;
      padding: 0.5rem 0.25rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--mute);
      transition: color 0.3s ease;
      white-space: nowrap;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      left: 0;
      bottom: -2px;
      height: 1px;
      width: 0;
      background-color: var(--clay);
      transition: width 0.4s ease;
    }

    .nav-link:hover {
      color: var(--forest-deep);
    }

    .nav-link--active {
      color: var(--forest-deep);
    }

    .nav-link--active::after {
      width: 100%;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-shrink: 0;
    }

    .header-phone {
      display: none;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      font-weight: 600;
      font-variant-numeric: lining-nums tabular-nums;
      color: var(--forest-deep);
      white-space: nowrap;
      transition: color 0.2s ease;
    }

    .header-phone:hover {
      color: var(--clay);
    }

    @media (min-width: 1200px) {
      .header-phone {
        display: inline-flex;
      }
    }

    .live-dot {
      width: 0.5rem;
      height: 0.5rem;
      border-radius: 9999px;
      background-color: var(--clay);
      box-shadow: 0 0 0 3px rgba(138, 79, 209, 0.18);
    }

    .header-book-btn {
      display: none;
      padding: 0.625rem 1.5rem;
      height: 2.5rem;
    }

    @media (min-width: 640px) {
      .header-book-btn {
        display: inline-flex;
      }
    }

    .mobile-menu-btn {
      width: 2.5rem;
      height: 2.5rem;
      border-radius: 9999px;
      border: 1px solid var(--line);
      background-color: rgba(255, 255, 255, 0.7);
      color: var(--forest-deep);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      transition: background-color 0.2s ease;
    }

    .mobile-menu-btn:hover {
      background-color: var(--stone2);
    }

    @media (min-width: 1024px) {
      .mobile-menu-btn {
        display: none;
      }
    }

    /* Fullscreen mobile drawer */
    .mobile-drawer {
      position: fixed;
      inset: 5rem 0 0 0;
      z-index: 55;
      background-color: var(--bone);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 1rem 1.25rem 2rem;
      overflow-y: auto;
      animation: drawerFade 0.22s ease;
    }

    @media (min-width: 1024px) {
      .mobile-drawer {
        display: none;
      }
    }

    .mobile-drawer-nav {
      display: flex;
      flex-direction: column;
    }

    .drawer-link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-block: 0.72rem;
      border-bottom: 1px solid var(--line);
    }

    .drawer-left {
      display: flex;
      align-items: baseline;
      gap: 1rem;
    }

    .drawer-num {
      font-size: 0.75rem;
      color: var(--mute);
    }

    .drawer-label {
      font-size: 1.75rem;
      line-height: 1.1;
      color: var(--forest-deep);
    }

    .drawer-arrow {
      color: var(--clay);
      display: inline-flex;
    }

    .drawer-footer {
      padding-top: 1.5rem;
    }

    .drawer-call-btn {
      width: 100%;
    }

    @keyframes drawerFade {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,
})
export class HeaderComponent implements OnDestroy {
  readonly clinic = CLINIC_INFO;
  readonly navItems = NAV_ITEMS;
  readonly drawerItems = [...NAV_ITEMS, { num: '07', label: 'Book a visit', path: '/booking' }];

  readonly scrolled = signal(false);
  readonly drawerOpen = signal(false);

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 4);
  }

  toggleDrawer(): void {
    const next = !this.drawerOpen();
    this.drawerOpen.set(next);
    document.body.style.overflow = next ? 'hidden' : '';
  }

  closeDrawer(): void {
    this.drawerOpen.set(false);
    document.body.style.overflow = '';
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}
