# OrderBridge multi-business website audit

Updated 4 December 2026.

## Recommendation

**Go: reposition the website as a multi-channel commerce platform with two proven solutions: Restaurants and Online Stores.**

Do not market OrderBridge as being for every kind of business yet. The application currently proves two specific operating models:

1. Restaurant ordering and operations through WhatsApp.
2. E-commerce shopping assistance on a website, with optional WhatsApp shopping and checkout when enabled.

The public site should introduce the shared OrderBridge platform first, then let visitors choose the solution that matches their business. Restaurant content remains valuable evidence; it should become one solution rather than the definition of the whole product.

## What the application actually supports

The adjacent OrderBridge projects establish the current product boundary.

### Shared OrderBridge platform

- Multi-tenant business identity and configuration.
- Channel- and role-aware AI tool permissions.
- Business data remains authoritative; the model does not become the source of truth for price, availability, order, payment, or permission decisions.
- Website and WhatsApp conversation isolation.
- Super-admin configuration for businesses, restaurants, integrations, operations, health, and audit activity.

### Restaurant solution

- WhatsApp menu discovery and questions.
- Customer order drafts, amendments, pickup or delivery details, and submission.
- Separate customer submission and restaurant acceptance.
- Owner and manager order controls, fulfilment updates, receipts, reports, follow-up, and consent-aware campaigns.

### Online-store solution

- Website shopping assistant grounded in the connected catalog, availability, and business policies.
- Product/category discovery, search, detail, comparison, and recommendations.
- A reusable storefront with catalog, cart, Paystack checkout, payment recovery, purchase-linked reviews, and owner replies.
- A merchant admin with products, categories, customers, orders, fulfilment, media, and reviews.
- Optional WhatsApp commerce with a persistent cart, authoritative quote, checkout, and payment-status flow when explicitly enabled.
- Paid-order notifications, receipts, and review reminders routed through OrderBridge integrations.

### Important claim boundaries

- Website chat is intentionally read-only against the commerce catalog and policies. Checkout is handled by the connected commerce backend/storefront, not by an unconstrained AI action.
- Restaurant and e-commerce workflows are not identical and should not be described as one generic order flow.
- The current commerce starter is Ghana/GHS/Paystack oriented. Different currencies, taxes, refunds, and other checkout rules are not configuration-only claims.
- “Any business” is not supported evidence. “Restaurants and online stores” is.

## Where the website is out of sync

### 1. The first viewport defines the company as restaurant software

The home hero says “Restaurant WhatsApp ordering,” uses restaurant photography, and promises confirmed restaurant orders. A retail or e-commerce prospect has no reason to continue.

### 2. The information architecture has only one solution

- Primary navigation contains `For restaurants`.
- `/solutions` redirects to `/for-restaurants`.
- There is no online-store or e-commerce route.
- The Product, How it works, Trust, About, Pilot, Demo, and FAQ pages all inherit restaurant-specific language.

### 3. Visual proof represents only food ordering

Every major product image shows a menu, food order, restaurant acceptance, receipt, rider, or restaurant storefront. None proves product discovery, website chat, a catalog, cart/checkout, merchant admin, reviews, or multi-channel operation.

### 4. Lead capture rejects the new audience

The pilot application only offers food-business types and asks visitors to describe their restaurant. The demo page also frames the meeting around menus and restaurant acceptance.

### 5. Search metadata reinforces the old category

Page titles, descriptions, structured data, the index fallback metadata, sitemap, and README all define OrderBridge as restaurant WhatsApp ordering.

### 6. The content model will keep recreating the problem

Shared constants are named around `RESTAURANT_EXPERIENCE`, restaurant roles, menu data, restaurant pilots, and food-business types. A global find-and-replace would produce vague copy and inaccurate feature equivalence.

## Target positioning

### Category

**AI commerce conversations for WhatsApp and the web.**

### One-sentence description

OrderBridge connects customer conversations to trusted business data and commerce workflows, helping restaurants and online stores guide customers from questions to confident orders.

### Homepage hero direction

Eyebrow:

> AI commerce across WhatsApp and the web

Headline:

> Turn customer conversations into confident orders.

Supporting copy:

> OrderBridge helps restaurants and online stores answer questions, guide product discovery, and move customers toward purchase using the channels they already use.

Primary action: **Book a demo**  
Secondary action: **Explore solutions**

The phrase “Conversations into confirmed orders” can remain a brand line. It should no longer be followed immediately by “restaurant” as the universal product definition.

## Recommended site map

| Route | Purpose | Change |
| --- | --- | --- |
| `/` | Platform-level value and proof | Rewrite around two solutions and two channels |
| `/product` | Shared engine, data grounding, orchestration, controls | Generalize, then show restaurant and commerce examples |
| `/solutions` | Solution chooser | Stop redirecting; create a real overview page |
| `/for-restaurants` | Restaurant WhatsApp solution | Keep and refine existing page |
| `/for-online-stores` | E-commerce website/WhatsApp solution | Add new page grounded in implemented commerce capabilities |
| `/how-it-works` | Shared architecture plus solution journeys | Add Restaurant and Online store journey switch/sections |
| `/trust` | Grounded data, permissions, confirmation, payment boundaries | Generalize terminology and retain solution-specific examples |
| `/pilot` | Guided onboarding application | Add business type/channel branching or rename to Get started |
| `/book-demo` | Qualified demo booking | Ask which solution and channel the prospect wants to discuss |
| `/faq` | Platform and solution questions | Split Platform, Restaurants, Online stores, Trust, and Onboarding |
| `/about` | Ghana-built commerce platform story | Expand beyond restaurant ordering |

Preserve `/for-restaurants` to avoid breaking existing links. Add `/solutions` as the canonical chooser and `/for-online-stores` as the second solution.

## Homepage content architecture

1. **Platform hero** — immediately name restaurants, online stores, WhatsApp, and websites.
2. **Solution selector** — two substantial panels, not generic cards:
   - Restaurants: menu-to-accepted-order WhatsApp workflow.
   - Online stores: product discovery-to-checkout website/WhatsApp workflow.
3. **Shared operating model** — connect business data, assist the conversation, hand trusted actions to the right backend or team.
4. **Product evidence** — paired real UI scenes: restaurant order acceptance and storefront shopping assistant/catalog results.
5. **Channel section** — Website and WhatsApp, with accurate differences between them.
6. **Control section** — grounded answers, role/capability checks, server-side integrations, human or backend confirmation.
7. **Outcome section** — clearer discovery, fewer repeated questions, structured orders, post-purchase communication.
8. **CTA** — “Tell us what you sell and where customers message you.”

## Visual direction

Keep the current dark navy, green, typography, and compact product-led style. They already feel credible and distinctive. Change the subject matter and composition:

- Replace the restaurant-only hero collage with a channel bridge: one WhatsApp conversation and one website shopping-assistant/catalog scene connected to an OrderBridge control layer.
- Use real interface crops from the storefront, merchant admin, and OrderBridge super-admin rather than generic stock commerce imagery.
- Keep Ghanaian restaurant photography on the restaurant solution page, where it is relevant evidence.
- Add retail/e-commerce imagery only when it represents a configured client or clearly labelled product illustration.
- Avoid presenting starter placeholder content as a live customer deployment.

Required new evidence assets:

1. Website assistant returning grounded product results.
2. Product detail or catalog result with price and availability.
3. Cart/checkout handoff or payment-status screen.
4. Merchant orders/fulfilment dashboard.
5. Super-admin business/channel configuration, with all credentials and identifiers removed.

## Page-by-page changes

### Home

- Replace restaurant-only eyebrow, headline, intro, value strip, proof, FAQ heading, and CTA.
- Add a visible two-solution choice before the first long scroll.
- Do not remove the restaurant flow; move it into the restaurant proof panel.

### Product

- Lead with the shared agent/orchestration layer.
- Replace the single restaurant lifecycle with two accurate lifecycles.
- Separate shared capabilities from solution-specific capabilities.
- Add a clear “what OrderBridge does not decide” trust boundary.

### How it works

- Keep the current six-step restaurant journey.
- Add an online-store journey: question → grounded discovery → product detail/availability → cart or checkout handoff → verified payment → receipt/review follow-up.
- State that website chat reads commerce data and that payment authority stays with the commerce backend/provider.

### Solutions

- Convert `/solutions` into a chooser and comparison page.
- Keep `/for-restaurants` focused and concrete.
- Add `/for-online-stores` with Website assistant, WhatsApp commerce, Storefront, Merchant admin, and Post-purchase sections.

### Trust

- Generalize “menu is the source” to “your business systems are the source,” then show menu and catalog examples.
- Explain role, business type, channel, and capability checks.
- Distinguish restaurant acceptance from commerce payment verification.
- Do not imply the AI can change price, inventory, payment status, or staff access.

### Pilot and Demo

- Add business type: Restaurant / Online store.
- Add desired channel: WhatsApp / Website / Both.
- Branch setup questions:
  - Restaurant: menu, delivery/pickup, staff workflow.
  - Online store: catalog/backend, storefront, payment provider, WhatsApp interest.
- Keep claims about free 14–21 day pilots only if that offer applies to both solutions; otherwise name separate onboarding paths.

### FAQ, About, SEO, and legal/supporting copy

- Rewrite the definition of OrderBridge and audience questions.
- Add e-commerce integration, website assistant, catalog authority, checkout, payment, and WhatsApp questions.
- Update Organization and SoftwareApplication descriptions, per-route metadata, fallback index metadata, sitemap, and social image.
- Review Privacy and Terms for the new enquiry fields and for any public claims about product data. Marketing copy is not a substitute for product-specific service/privacy terms.

## Content model changes

Create explicit shared and solution-specific content structures instead of renaming restaurant constants:

```text
PLATFORM_CAPABILITIES
CHANNELS
TRUST_BOUNDARIES
RESTAURANT_SOLUTION
ECOMMERCE_SOLUTION
ONBOARDING_PATHS
FAQ_GROUPS_BY_SOLUTION
```

This keeps accurate differences visible and makes a future third business type additive rather than another site-wide rewrite.

## Implementation sequence

### Phase 1 — Correct the market story

1. Add the platform positioning and new navigation.
2. Build the real `/solutions` page and `/for-online-stores` page.
3. Update homepage, demo form, and pilot qualification.
4. Update metadata, structured data, sitemap, and README.

### Phase 2 — Make the claim believable

1. Produce privacy-safe e-commerce product screenshots.
2. Rework Product and How it works around both journeys.
3. Generalize Trust with accurate channel/payment boundaries.

### Phase 3 — Finish consistency

1. Update FAQ, About, footer, Privacy, and Terms references.
2. Add route/content regression checks for restaurant-only wording on platform pages.
3. Render and inspect mobile/desktop layouts and all form states.

## Acceptance criteria

- A visitor understands in the first viewport that OrderBridge serves restaurants and online stores.
- The site names both WhatsApp and website channels without implying identical capabilities.
- A restaurant visitor can reach a dedicated relevant page in one click.
- An online-store visitor can reach a dedicated relevant page in one click.
- Every public capability claim maps to an implemented application capability or is explicitly labelled as planned/pilot.
- Website-chat copy does not imply authority over price, inventory, payment, or checkout state.
- Restaurant acceptance and e-commerce payment verification are explained as different trusted workflows.
- Demo/pilot forms accept and qualify both solution types.
- SEO, social metadata, sitemap, navigation, FAQ, and supporting copy no longer define the whole platform as restaurant-only.
- Mobile and desktop designs show both solutions without hiding either below an excessive restaurant-only opening sequence.

## Product decision

The strongest move is not to abandon the restaurant story. It is to promote OrderBridge above it:

> **OrderBridge is the conversation-to-commerce layer. Restaurants and online stores are the first two solutions.**

That position matches the application today, creates a clear website hierarchy, and leaves room for additional business types only when the product genuinely supports them.
