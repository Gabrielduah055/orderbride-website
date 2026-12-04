import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FAQ_ITEMS } from '@core/constants/site-content.constants';
import { UtmService } from '@core/services/utm.service';

@Component({
  selector: 'app-product-page',
  imports: [RouterLink],
  templateUrl: './product.page.html'
})
export class ProductPage {
  readonly utm = inject(UtmService);
  openFaqIndex: number | null = null;
  readonly faqHighlights = FAQ_ITEMS.slice(0, 3);
  readonly customerHighlights = [
    'Ask naturally in WhatsApp or a website chat',
    'Receive answers from saved business information',
    'Compare relevant options before taking the next step',
    'Get clear order or checkout updates'
  ] as const;
  readonly businessHighlights = [
    'Restaurant menu, order and fulfilment workflows',
    'Online-store catalog, availability and policy discovery',
    'Website and optional WhatsApp commerce channels',
    'Role- and capability-aware access to tools'
  ] as const;
  readonly lifecycle = [
    { title: 'Discover', description: 'Customers ask questions and explore menus or products.', icon: 'uil uil-search' },
    { title: 'Clarify', description: 'OrderBridge uses approved data to narrow the request.', icon: 'uil uil-comments' },
    { title: 'Act', description: 'A restaurant order is submitted or a shopper moves to checkout.', icon: 'uil uil-shopping-bag' },
    { title: 'Confirm', description: 'Staff or protected backend workflows establish real status.', icon: 'uil uil-check-circle' },
    { title: 'Follow up', description: 'Receipts, updates and review invitations continue the journey.', icon: 'uil uil-heart' }
  ] as const;
  readonly trustHighlights = [
    ['Business data is authoritative', 'Menus, catalogs, availability, policies and payment records come from trusted systems.'],
    ['Permissions match the context', 'Business type, channel, role and enabled capabilities determine available tools.'],
    ['Conversation is not confirmation', 'Restaurant acceptance and commerce payment status use their own trusted workflows.'],
    ['Backend results control side effects', 'Receipts, messages and state changes follow structured system results.']
  ] as const;

  toggleFaq(index: number): void {
    this.openFaqIndex = this.openFaqIndex === index ? null : index;
  }
}
