import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FAQ_ITEMS } from '@core/constants/site-content.constants';
import { UtmService } from '@core/services/utm.service';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home.page.html'
})
export class HomePage {
  readonly utm = inject(UtmService);
  openFaqIndex: number | null = null;

  readonly steps = [
    { number: '01', title: 'Customers ask naturally', description: 'They start on WhatsApp or your website using the channel they already know.' },
    { number: '02', title: 'OrderBridge uses trusted data', description: 'Approved menus, catalogs, availability and policies shape the answer.' },
    { number: '03', title: 'The right system confirms', description: 'Restaurant staff or protected commerce systems control the real outcome.' }
  ] as const;

  readonly businessBenefits = [
    { title: 'For restaurants', description: 'Turn WhatsApp menu questions into complete orders your team can review and fulfil.', icon: 'uil uil-restaurant', route: '/for-restaurants' },
    { title: 'For online stores', description: 'Guide product discovery on your website and optional WhatsApp commerce using connected catalog data.', icon: 'uil uil-shopping-bag', route: '/for-online-stores' },
    { title: 'Across customer channels', description: 'Use the same controlled platform foundation across WhatsApp and website conversations.', icon: 'uil uil-comments', route: '/product' },
    { title: 'With trusted handoffs', description: 'Keep price, inventory, acceptance and payment authority with people and backend systems.', icon: 'uil uil-shield-check', route: '/trust' }
  ] as const;

  readonly trustPoints = [
    { title: 'Grounded business data', description: 'Saved menus, catalogs and policies stay authoritative.', icon: 'uil uil-database' },
    { title: 'Context-aware access', description: 'Business, channel, role and capabilities shape every tool.', icon: 'uil uil-key-skeleton' },
    { title: 'Controlled outcomes', description: 'People and protected backends confirm consequential actions.', icon: 'uil uil-check-circle' }
  ] as const;

  readonly faqHighlights = FAQ_ITEMS.slice(0, 3);

  toggleFaq(index: number): void {
    this.openFaqIndex = this.openFaqIndex === index ? null : index;
  }
}
