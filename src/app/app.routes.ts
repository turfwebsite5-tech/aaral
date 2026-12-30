import { Routes } from '@angular/router';
import { AboutPage } from './pages/about/about.page';
import { BookingPage } from './pages/booking/booking.page';
import { ContactPage } from './pages/contact/contact.page';
import { HomePage } from './pages/home/home.page';
import { PricingPage } from './pages/pricing/pricing.page';
import { ServicesPage } from './pages/services/services.page';
import { TestimonialsPage } from './pages/testimonials/testimonials.page';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Homoeopathy Clinic — Call or Book a Consultation | Aaral Clinic',
  },
  {
    path: 'about',
    component: AboutPage,
    title: 'About the Clinic & Practitioner | Aaral Clinic',
  },
  {
    path: 'services',
    component: ServicesPage,
    title: 'Treatments & Services | Aaral Clinic',
  },
  {
    path: 'pricing',
    component: PricingPage,
    title: 'Consultation Fees & Pricing | Aaral Clinic',
  },
  {
    path: 'testimonials',
    component: TestimonialsPage,
    title: 'Patient Testimonials | Aaral Clinic',
  },
  {
    path: 'contact',
    component: ContactPage,
    title: 'Contact & Location | Aaral Clinic',
  },
  {
    path: 'booking',
    component: BookingPage,
    title: 'Request an Appointment | Aaral Clinic',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
