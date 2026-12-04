import { FaqItem, NavigationItem } from '@core/models/site.models';

export const SITE_NAME = 'OrderBridge AI';
export const SITE_TAGLINE = 'Conversations into confirmed orders.';

export const PRIMARY_NAVIGATION: NavigationItem[] = [
  { label: 'Product', route: '/product' },
  { label: 'Solutions', route: '/solutions' },
  { label: 'How it works', route: '/how-it-works' },
  { label: 'Trust', route: '/trust' },
  { label: 'Pilot', route: '/pilot' }
];

export const FOOTER_NAVIGATION: NavigationItem[] = [
  ...PRIMARY_NAVIGATION,
  { label: 'For restaurants', route: '/for-restaurants' },
  { label: 'For online stores', route: '/for-online-stores' },
  { label: 'Book a demo', route: '/book-demo' },
  { label: 'About', route: '/about' },
  { label: 'FAQ', route: '/faq' },
  { label: 'Privacy', route: '/privacy' },
  { label: 'Terms', route: '/terms' }
];

export const PROBLEMS = [
  ['Details get buried', 'Items, quantities and delivery details disappear inside long message threads.'],
  ['Orders arrive incomplete', 'Missing quantities, addresses or fulfilment choices slow down the next step.'],
  ['Busy periods create delays', 'Customers wait while staff answer the same menu and availability questions.'],
  ['Manual copying adds risk', 'Teams move details from chat into another system by hand.'],
  ['Customers lose certainty', 'Without clear confirmation and status updates, nobody knows what happens next.']
] as const;

export const CUSTOMER_EXPERIENCE = [
  'Discover menus using restaurant data',
  'Ask questions and receive recommendations',
  'Create and amend an order before staff action',
  'Choose pickup or delivery',
  'Receive order status updates',
  'Get receipts and share feedback'
] as const;

export const RESTAURANT_EXPERIENCE = [
  'Review, accept or reject submitted orders',
  'Manage menu availability and restaurant details',
  'Update preparation and fulfilment status',
  'Receive daily and weekly summaries on supported plans',
  'Resolve cancellation requests after acceptance',
  'Follow up with customers after eligible orders',
  'Prepare consent-aware campaigns on supported plans'
] as const;

export const TRUST_PRINCIPLES = [
  ['Business systems are authoritative', 'Menu, catalog, availability, policy, order and payment facts come from connected records.'],
  ['Permissions match the context', 'Business type, channel, role and enabled capabilities determine which tools are available.'],
  ['Conversation is not confirmation', 'Restaurant acceptance and e-commerce payment state come from their own trusted workflows.'],
  ['Sensitive actions are controlled', 'Operational changes require an authorised person or protected backend result.'],
  ['Backend results control side effects', 'Receipts, messages and state changes follow structured system results, not generated wording.'],
  ['People and systems stay in control', 'The assistant supports decisions without becoming the authority over commerce state.']
] as const;

export interface TrustFeature {
  eyebrow: string;
  heading: string;
  body: string;
  bullets: readonly string[];
}

export const TRUST_FEATURES: readonly TrustFeature[] = [
  {
    eyebrow: 'Grounded answers',
    heading: 'Your systems are the source.',
    body: 'Answers use approved menu, catalog, availability and policy data from the connected business context.',
    bullets: [
      'Business records and connected systems remain authoritative',
      'Unknown or ambiguous requests trigger clarification or a safe limit'
    ]
  },
  {
    eyebrow: 'Context-aware tools',
    heading: 'Only the right tools appear.',
    body: 'Tool access is resolved from trusted business, channel, role and capability settings—not from what someone asks the AI to do.',
    bullets: [
      'Customers cannot talk their way into staff permissions',
      'Website conversations receive commerce-safe read capabilities'
    ]
  },
  {
    eyebrow: 'Explicit authority',
    heading: 'The right workflow confirms the result.',
    body: 'Authorised teams and protected backends establish order, fulfilment, checkout and payment state.',
    bullets: [
      'A customer message is separate from an operational decision',
      'Generated wording or a redirect is not payment proof'
    ]
  },
  {
    eyebrow: 'Structured results',
    heading: 'Side effects follow saved state.',
    body: 'Messages, receipts and follow-up use structured backend results and durable records rather than treating generated wording as authority.',
    bullets: [
      'Receipts use saved order and business details',
      'Retries and notifications follow backend state'
    ]
  }
] as const;

export interface TrustRole {
  label: string;
  description: string;
}

export const TRUST_ROLES: readonly TrustRole[] = [
  {
    label: 'Customer',
    description: 'Receives business-approved information and can use only the tools enabled for their channel and transaction context.'
  },
  {
    label: 'Business team',
    description: 'Owners, managers and authorised staff receive role-appropriate operational, reporting and communication tools.'
  },
  {
    label: 'Connected systems',
    description: 'Menus, catalogs, policies, orders, checkout and payment services remain authoritative for business state.'
  },
  {
    label: 'OrderBridge',
    description: 'Resolves trusted context, exposes approved tools and turns structured results into clear customer communication.'
  }
] as const;

export interface TrustFaqItem {
  question: string;
  answer: string;
}

export const TRUST_FAQ: readonly TrustFaqItem[] = [
  {
    question: 'What information can customers see?',
    answer: 'Customers receive only information allowed for their business and channel context. Restaurant customers can access their own order flow; online shoppers can read approved catalog and policy information. Neither can access staff or other-customer records.'
  },
  {
    question: 'Can a customer gain staff access by asking the assistant?',
    answer: 'No. Tool exposure and execution use trusted identity, business type, channel, role and capability checks. Wording in a message cannot grant permissions.'
  },
  {
    question: 'Can the assistant confirm an order or payment on its own?',
    answer: 'No. Authorised business staff or protected backend and payment workflows establish real operational state. The assistant communicates the structured result.'
  },
  {
    question: 'Can OrderBridge change prices or inventory?',
    answer: 'Website shopping assistance reads approved commerce data; it does not update prices or inventory. Restaurant data changes and other protected operations remain limited to authorised workflows.'
  },
  {
    question: 'How does OrderBridge know a commerce payment succeeded?',
    answer: 'It does not trust chat text or a browser redirect as proof. The connected commerce backend and payment provider establish verified payment status through protected server workflows.'
  }
] as const;

export const PILOT_TIMELINE = [
  ['Discover', 'Map your current workflow', 'We review what you sell, where customers message you and which systems or staff control the next step.'],
  ['Set up', 'Connect the right solution', 'We agree the restaurant or online-store scope, configure the supported channel and prepare your team for testing.'],
  ['Review', 'Decide what comes next', 'Together, we review what worked, identify gaps and discuss next steps before any wider rollout.']
] as const;

export const PILOT_ELIGIBILITY = [
  'Runs a restaurant or an online store',
  'Already sells through WhatsApp, a website or both',
  'Has structured menu or catalog information',
  'Is ready to test the product and share honest feedback'
] as const;

export interface PilotResponsibilities {
  readonly youBring: readonly string[];
  readonly weSetUp: readonly string[];
}

export const PILOT_RESPONSIBILITIES: PilotResponsibilities = {
  youBring: [
    'Your current customer channel and selling workflow',
    'Menu or catalog information, prices and relevant policies',
    'A team member available to work with us during setup',
    'Honest feedback on what works and what does not'
  ],
  weSetUp: [
    'A solution and integration-fit review',
    'Supported website or WhatsApp workflow configuration',
    'Team onboarding and orientation session',
    'Support through the agreed pilot period',
    'Review and refinement session at the end'
  ]
} as const;

export const BUSINESS_TYPES = [
  ['Restaurants', 'Keep menu enquiries, orders and fulfilment decisions connected.'],
  ['Takeaways', 'Capture pickup and delivery requests without a separate customer app.'],
  ['Cafés', 'Answer availability questions and organise simple orders during busy periods.'],
  ['Food vendors and chop bars', 'Share current menus and turn familiar chats into clearer orders.'],
  ['Healthy food brands', 'Handle ingredient questions, combinations and delivery details.'],
  ['Caterers', 'Collect clearer enquiry details and coordinate follow-up for larger requests.']
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  { question: 'Which businesses can use OrderBridge?', answer: 'OrderBridge currently supports two focused solutions: WhatsApp ordering and operations for restaurants, and shopping assistance for online stores across websites and, when enabled, WhatsApp.' },
  { question: 'Does OrderBridge replace my website or WhatsApp number?', answer: 'No. OrderBridge connects to the channels and commerce systems your business uses. The exact setup depends on whether you run a restaurant workflow, an online store, or both website and WhatsApp channels.' },
  { question: 'Can the AI change prices, inventory or payment status?', answer: 'No. Trusted business systems remain authoritative. The assistant can use approved catalog, menu, availability and policy data, while protected backend workflows and authorised people control operational changes and payment state.' },
  { question: 'Do restaurant customers need to install an app?', answer: 'No. Restaurant customers can use the business\'s existing WhatsApp conversation. OrderBridge adds structure behind that familiar experience.' },
  { question: 'How do menus and product details stay accurate?', answer: 'OrderBridge reads approved business data such as saved menu items, catalog products, prices, availability and policies. The connected backend remains the source of truth.' },
  { question: 'Is customer confirmation the same as restaurant acceptance?', answer: 'No. For restaurant orders, customer confirmation submits an order for review. An authorised owner or manager still accepts or rejects it.' },
  { question: 'Does OrderBridge support pickup and delivery?', answer: 'Yes. A restaurant can configure pickup and delivery, including flat fees, zone-based fees or manual delivery-fee confirmation.' },
  { question: 'Can a customer change or cancel an order?', answer: 'A customer can amend or cancel while the order is waiting for restaurant action. After acceptance, cancellation becomes a request for authorised staff to resolve.' },
  { question: 'What can restaurant staff do?', answer: 'Permissions depend on role. Owners and managers can handle supported order operations, while selected sensitive actions remain restricted.' },
  { question: 'When does a customer receive a receipt?', answer: 'The system generates a PDF receipt from saved order and restaurant records after the restaurant accepts the order.' },
  { question: 'How are promotions handled?', answer: 'Campaign features are plan-dependent and use customer marketing preferences, consent and opt-out state to determine eligible recipients.' },
  { question: 'What is included in the pilot?', answer: 'A pilot or guided onboarding is shaped around the selected solution. Restaurant pilots cover menu and WhatsApp workflows; online-store onboarding covers catalog, website and commerce integration fit. Scope is agreed before setup.' }
];
