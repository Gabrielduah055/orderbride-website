import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UtmService } from '@core/services/utm.service';

@Component({
  selector: 'app-online-stores-page',
  imports: [RouterLink],
  templateUrl: './online-stores.page.html',
  styleUrl: './online-stores.page.css'
})
export class OnlineStoresPage {
  readonly utm = inject(UtmService);
  readonly challenges = [
    { problem: 'Shoppers cannot find the right product quickly.', solution: 'Grounded search and comparison use the connected catalog.' },
    { problem: 'The same availability and policy questions repeat.', solution: 'Approved product, availability and policy data shapes each answer.' },
    { problem: 'AI answers can drift away from store facts.', solution: 'The commerce backend remains authoritative for every returned detail.' },
    { problem: 'A chat response is mistaken for payment proof.', solution: 'Checkout and payment status stay with protected backend workflows.' }
  ] as const;
  readonly benefits = [
    { icon: 'uil uil-search-alt', title: 'Grounded product discovery', description: 'Help shoppers browse categories, search products and compare saved details.' },
    { icon: 'uil uil-window', title: 'Website shopping assistance', description: 'Keep server credentials private while your backend connects the assistant to OrderBridge.' },
    { icon: 'uil uil-whatsapp', title: 'Optional WhatsApp commerce', description: 'Enable persistent cart, quote, checkout and payment-status tools when the business is configured for them.' },
    { icon: 'uil uil-receipt', title: 'Post-purchase follow-up', description: 'Use verified paid-order events for receipts, notifications and review invitations.' }
  ] as const;
}
