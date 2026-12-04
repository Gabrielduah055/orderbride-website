export interface FaqEntry { id: string; question: string; answer: string; }
export interface FaqGroup { id: string; title: string; description: string; icon: string; items: readonly FaqEntry[]; }

export const FAQ_GROUPS: readonly FaqGroup[] = [
  {
    id: 'getting-started', title: 'Getting started', icon: 'uil-rocket',
    description: 'The basics, before you bring OrderBridge to your business.',
    items: [
      { id: 'what-is-orderbridge', question: 'What is OrderBridge AI?', answer: 'OrderBridge is an AI commerce platform for restaurants and online stores. It connects customer conversations on WhatsApp and websites to approved business data and controlled order or checkout workflows.' },
      { id: 'whatsapp-number', question: 'Do I need a new WhatsApp number?', answer: 'OrderBridge is designed around the number your business already uses for orders. During setup, we review your current WhatsApp arrangement and confirm the connection steps before you go live.' },
      { id: 'business-types', question: 'Which businesses is it for?', answer: 'OrderBridge currently has two focused solutions: WhatsApp ordering and operations for restaurants, and shopping assistance for online stores across websites and, when enabled, WhatsApp.' },
      { id: 'setup-requirements', question: 'What do I need to get started?', answer: 'Bring a description of what you sell, where customers message you, and the menu, catalog or commerce system that holds your current business information. We confirm the exact integration fit before setup.' }
    ]
  },
  {
    id: 'whatsapp', title: 'WhatsApp and your customers', icon: 'uil-whatsapp',
    description: 'A familiar conversation, with clearer order details.',
    items: [
      { id: 'customer-app', question: 'Do customers need to install another app?', answer: 'No. Customers use WhatsApp to chat with your restaurant, ask about the menu and place an order.' },
      { id: 'customer-order', question: 'How does a customer place an order?', answer: 'They message your restaurant, choose items and quantities, provide pickup or delivery details, then review and submit the order. Your team still decides whether to accept it.' },
      { id: 'changes-cancellations', question: 'Can customers change or cancel an order?', answer: 'Customers can amend or cancel an order while it is waiting for restaurant action. After acceptance, a cancellation becomes a request for authorised staff to review.' },
      { id: 'receipts', question: 'When does a customer receive a receipt?', answer: 'After the restaurant accepts the order, OrderBridge generates a PDF receipt from the saved restaurant and order details. Submitting an order alone does not mean it has been accepted.' }
    ]
  },
  {
    id: 'menus-orders', title: 'Menus and orders', icon: 'uil-restaurant',
    description: 'Keep the menu, the total and the next step clear.',
    items: [
      { id: 'menu-accuracy', question: 'How do menus and prices stay accurate?', answer: 'OrderBridge uses saved restaurant menu items, prices and availability when answering customers. Your team needs to keep those records up to date. Order totals use the saved prices and configured fees.' },
      { id: 'menu-updates', question: 'Can we update menu availability?', answer: 'Authorised staff can manage menu availability and supported menu settings. During setup, we walk your team through the controls available to each role.' },
      { id: 'pickup-delivery', question: 'Does OrderBridge support pickup and delivery?', answer: 'Yes. Your restaurant can configure pickup and delivery, with delivery fees based on your setup. Where a fee needs staff confirmation, it should be resolved before the customer submits the order.' },
      { id: 'acceptance', question: 'Can we review orders before accepting them?', answer: 'Yes. Submission sends an order for review. An authorised owner or manager accepts or rejects it, and your team updates preparation and fulfilment as the order progresses.' }
    ]
  },
  {
    id: 'team', title: 'Restaurant control', icon: 'uil-setting',
    description: 'Your team stays responsible for restaurant decisions.',
    items: [
      { id: 'staff-permissions', question: 'What can owners and managers do?', answer: 'Owners and managers can review orders, update fulfilment and manage menu availability. Selected restaurant settings and authorised contacts are owner-level actions. Reporting and campaign features depend on the plan.' },
      { id: 'customer-access', question: 'Can customers access our management tools?', answer: 'Customers can browse the menu and view their own order details and status. Restaurant tools require an authorised staff role; asking for access in a message does not grant it.' }
    ]
  },
  {
    id: 'online-stores', title: 'Online stores', icon: 'uil-shopping-bag',
    description: 'Website assistance, catalog grounding and controlled checkout.',
    items: [
      { id: 'storefront-replacement', question: 'Does OrderBridge replace my online store?', answer: 'No. OrderBridge connects shopping conversations to the storefront and commerce backend you operate. The connected backend remains authoritative for products, availability, policies, checkout and payment records.' },
      { id: 'website-assistant', question: 'What can the website shopping assistant do?', answer: 'It can help customers browse categories, search products, check availability, compare grounded details and understand configured business policies. Product links use catalog results from the connected backend.' },
      { id: 'commerce-mutations', question: 'Can the assistant change prices or inventory?', answer: 'No. Website customer tools are read-only against approved catalog and policy operations. Price updates, inventory changes, staff access and payment claims are not available to website shoppers.' },
      { id: 'store-checkout', question: 'Does the assistant confirm that payment succeeded?', answer: 'No. Checkout and payment status are controlled by the commerce backend and payment provider. A browser redirect or chat message is not proof of payment.' },
      { id: 'store-whatsapp', question: 'Can online stores also sell through WhatsApp?', answer: 'Yes, when the business enables and configures the WhatsApp commerce capability. That flow can maintain a persistent cart and use authoritative quote, checkout and payment-status operations.' }
    ]
  },
  {
    id: 'privacy', title: 'Privacy and trust', icon: 'uil-shield-check',
    description: 'Understand the controls and where your enquiry goes.',
    items: [
      { id: 'promotions', question: 'Does ordering opt a customer into promotions?', answer: 'An order is not blanket permission for promotional messages. On supported plans, outreach checks customer marketing preferences, consent and opt-out status. Order updates and promotions are different.' },
      { id: 'website-data', question: 'What happens to information I submit on this website?', answer: 'Pilot application details are sent through FormSubmit so the team can review and respond. Demo bookings use Cal.com. Our website privacy notice explains these enquiry and booking flows; it is not a complete policy for customer conversations or service data.' },
      { id: 'privacy-questions', question: 'Who can I contact about privacy?', answer: 'Use the team contact link below or the contact address in our privacy notice. Tell us which enquiry or service your question concerns, without including customer order data or other sensitive information in the initial message.' }
    ]
  },
  {
    id: 'pilot', title: 'Pilot and onboarding', icon: 'uil-clipboard-notes',
    description: 'Setup, support and what happens after you apply.',
    items: [
      { id: 'pilot-includes', question: 'What is included in the pilot?', answer: 'The guided process includes workflow discovery, an agreed restaurant or online-store scope, supported channel setup, team orientation, testing support and a review of what worked and what needs improvement.' },
      { id: 'pilot-cost', question: 'Is there a fee for the pilot?', answer: 'No fee is charged during the agreed pilot period. We discuss what happens next at the final review. Applying does not automatically enrol your business or commit you to a paid service.' },
      { id: 'pilot-application', question: 'What happens after I apply?', answer: 'The team reviews your application for operational and integration fit. If there is a fit, we discuss your business, answer questions and agree on scope and timing before setup. Applying does not guarantee a place or immediate activation.' }
    ]
  }
];

/** Search and topic selection combine; IDs stay stable while results change. */
export function filterFaqGroups(query: string, topic = 'all'): FaqGroup[] {
  const words = query.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return FAQ_GROUPS.filter(group => topic === 'all' || group.id === topic)
    .map(group => ({ ...group, items: group.items.filter(item => {
      const text = `${group.title} ${item.question} ${item.answer}`.toLocaleLowerCase();
      return words.every(word => text.includes(word));
    }) }))
    .filter(group => group.items.length > 0);
}
