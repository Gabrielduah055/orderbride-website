import { Routes } from '@angular/router';
import { SITE_CONFIG } from '@core/config/site.config';
import { FAQ_GROUPS } from '@core/constants/faq-content.constants';
import { SeoConfig } from '@core/services/seo.service';

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_CONFIG.name,
  url: SITE_CONFIG.productionUrl,
  logo: `${SITE_CONFIG.productionUrl}/assets/brand/orderbridge-symbol.png`,
  description: 'A Ghana-built AI commerce platform for customer conversations across WhatsApp and the web.'
};

const softwareSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_CONFIG.name,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web and WhatsApp',
  description: 'OrderBridge AI helps restaurants and online stores connect customer conversations to trusted commerce data and workflows.'
};

const breadcrumb = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_CONFIG.productionUrl },
    { '@type': 'ListItem', position: 2, name, item: `${SITE_CONFIG.productionUrl}${path}` }
  ]
});

const seo = (title: string, description: string, path: string, schema?: SeoConfig['schema']): { seo: SeoConfig } => ({
  seo: { title, description, path, schema }
});

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('@app/layout/site-layout.component').then((m) => m.SiteLayoutComponent),
    children: [
      {
        path: '',
        data: seo(
          'OrderBridge AI - AI Commerce for WhatsApp and the Web',
          'OrderBridge helps restaurants and online stores answer questions, guide discovery and move customer conversations toward trusted orders.',
          '/',
          [organizationSchema, softwareSchema]
        ),
        loadComponent: () => import('@pages/home/home.page').then((m) => m.HomePage)
      },
      {
        path: 'product',
        data: seo('Product - OrderBridge AI', 'See how OrderBridge connects conversations to trusted business data, channel-aware assistance and controlled commerce actions.', '/product', breadcrumb('Product', '/product')),
        loadComponent: () => import('@pages/product/product.page').then((m) => m.ProductPage)
      },
      {
        path: 'solutions',
        data: seo('Solutions for Restaurants and Online Stores - OrderBridge AI', 'Explore OrderBridge solutions for restaurant WhatsApp ordering and online-store shopping assistance across websites and WhatsApp.', '/solutions', breadcrumb('Solutions', '/solutions')),
        loadComponent: () => import('@pages/solutions-overview/solutions-overview.page').then((m) => m.SolutionsOverviewPage)
      },
      {
        path: 'how-it-works',
        data: seo('How OrderBridge Works - WhatsApp and Website Commerce', 'Follow the OrderBridge restaurant WhatsApp journey and online-store path from grounded product discovery to controlled checkout.', '/how-it-works', breadcrumb('How it works', '/how-it-works')),
        loadComponent: () => import('@pages/how-it-works/how-it-works.page').then((m) => m.HowItWorksPage)
      },
      {
        path: 'for-restaurants',
        data: seo('OrderBridge for Restaurants and Food Businesses', 'OrderBridge supports restaurants, takeaways, cafés, food vendors, healthy food brands and caterers that sell through WhatsApp.', '/for-restaurants', breadcrumb('For restaurants', '/for-restaurants')),
        loadComponent: () => import('@pages/solutions/solutions.page').then((m) => m.SolutionsPage)
      },
      {
        path: 'for-online-stores',
        data: seo('OrderBridge for Online Stores', 'Help shoppers discover products, check availability, understand policies and move toward checkout through grounded website and WhatsApp conversations.', '/for-online-stores', breadcrumb('For online stores', '/for-online-stores')),
        loadComponent: () => import('@pages/online-stores/online-stores.page').then((m) => m.OnlineStoresPage)
      },
      {
        path: 'trust',
        data: seo('Trust and Control - OrderBridge AI', 'Learn how trusted business data, channel permissions, confirmations and backend results keep OrderBridge conversations controlled.', '/trust', breadcrumb('Trust', '/trust')),
        loadComponent: () => import('@pages/trust/trust.page').then((m) => m.TrustPage)
      },
      {
        path: 'about',
        data: seo('About OrderBridge AI - Built in Ghana', 'OrderBridge AI is built in Ghana to connect customer conversations to trusted commerce workflows for restaurants and online stores.', '/about', breadcrumb('About', '/about')),
        loadComponent: () => import('@pages/about/about.page').then((m) => m.AboutPage)
      },
      {
        path: 'pilot',
        data: seo('Pilot and Guided Onboarding - OrderBridge AI', 'Tell us whether you run a restaurant or online store and explore a focused OrderBridge pilot or guided onboarding path.', '/pilot', breadcrumb('Pilot', '/pilot')),
        loadComponent: () => import('@pages/pilot/pilot.page').then((m) => m.PilotPage)
      },
      {
        path: 'book-demo',
        data: seo('Book an OrderBridge AI Demo', 'Book a practical OrderBridge walkthrough for restaurant WhatsApp ordering or online-store shopping assistance.', '/book-demo', breadcrumb('Book a demo', '/book-demo')),
        loadComponent: () => import('@pages/book-demo/book-demo.page').then((m) => m.BookDemoPage)
      },
      {
        path: 'faq',
        data: seo(
          'Frequently Asked Questions - OrderBridge AI',
          'Answers about restaurant ordering, online-store assistance, website and WhatsApp channels, trusted data, checkout and onboarding.',
          '/faq',
          [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: FAQ_GROUPS.flatMap(group => group.items).map((item) => ({ '@type': 'Question', name: item.question, acceptedAnswer: { '@type': 'Answer', text: item.answer } })) }, breadcrumb('FAQ', '/faq')]
        ),
        loadComponent: () => import('@pages/faq/faq.page').then((m) => m.FaqPage)
      },
      {
        path: 'privacy',
        data: seo('Privacy - OrderBridge AI', 'How the OrderBridge AI website handles pilot enquiries, demo bookings and campaign parameters.', '/privacy', breadcrumb('Privacy', '/privacy')),
        loadComponent: () => import('@pages/privacy/privacy.page').then((m) => m.PrivacyPage)
      },
      {
        path: 'terms',
        data: seo('Website Terms - OrderBridge AI', 'Terms for using the OrderBridge AI public website, demo booking and pilot enquiry forms.', '/terms', breadcrumb('Terms', '/terms')),
        loadComponent: () => import('@pages/terms/terms.page').then((m) => m.TermsPage)
      },
      {
        path: '404',
        data: { seo: { title: 'Page not found - OrderBridge AI', description: 'The requested OrderBridge AI page could not be found.', path: '/404', noindex: true } satisfies SeoConfig },
        loadComponent: () => import('@pages/not-found/not-found.page').then((m) => m.NotFoundPage)
      },
      {
        path: '**',
        data: { seo: { title: 'Page not found - OrderBridge AI', description: 'The requested OrderBridge AI page could not be found.', path: '/404', noindex: true } satisfies SeoConfig },
        loadComponent: () => import('@pages/not-found/not-found.page').then((m) => m.NotFoundPage)
      }
    ]
  }
];
