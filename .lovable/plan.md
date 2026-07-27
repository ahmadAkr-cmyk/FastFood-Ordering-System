# Premium 3D Fast Food Ordering App — Build Plan

**Rule #1 confirmed:** No Lovable Cloud / Supabase. Pure frontend. All data flows through service modules (`menuService`, `authService`, `orderService`, `aiService`) that today return mock data and later swap to your Node/Express/MongoDB API in a single file each.

## Tech & foundations

- TanStack Start (already scaffolded), Tailwind v4, shadcn primitives customized to the brand.
- Add: `three`, `@react-three/fiber`, `@react-three/drei`, `gsap` (with ScrollTrigger), `framer-motion` for UI transitions, `zustand` for cart/auth/ui state (persisted to localStorage so cart survives refresh and the post-login continuation works cleanly).
- Fonts via `<link>` in `__root.tsx` head (Tailwind v4 rule): **Fraunces** (display serif), **Inter** (body grotesque), **JetBrains Mono** (prices/receipts).
- Design tokens in `src/styles.css` (`@theme`) — brand reds `#E0102A` / `#8C0A1B`, blacks `#0A0A0A` / `#161414`, off-white `#F5F1EC`, muted `#8A8580`, gold `#C98A3D`, ember glow shadow token, gradient tokens. All components use semantic tokens — no hardcoded hexes in JSX.

## Architecture

```text
src/
  services/           mock data + swappable API surface
    menuService.ts    getCategories, getItems, getItem, getDeals, getMidnight
    authService.ts    signIn, signUp, signInWithGoogle, signOut, getUser
    orderService.ts   placeOrder, listMyOrders, adminListOrders, updateStatus
    aiService.ts      chat(query), voiceIntent(transcript)
  data/
    menu.mock.ts      full seed: 10 pizzas, 10 burgers, 10 shawarmas, 5 fries,
                      4 drinks x3 sizes, 5 sauces, 3 deals, 2 midnight deals, 5 steaks
  store/              zustand: cartStore, authStore, uiStore (drawers/modals)
  components/
    shell/            Navbar, SideMenu, CartDrawer, AuthModal, Footer
    hero/             HeroCanvas (R3F), BurgerModel, ScrollTimeline
    menu/             CategoryTabs, ItemCard, VariantSelector, QtyStepper
    cart/             CartLine, UpsellBanner, CheckoutSummary
    ai/               ChatWidget, VoiceAgent
    admin/            AdminShell, MenuTable, OrdersTable, StatCards
    ui/               skeletons, badges (Deal/Midnight/Unavailable), StatusPill
  routes/
    __root.tsx        shell + providers + fonts
    index.tsx         Home (3D hero, featured, deals teaser, midnight teaser, reviews)
    menu.tsx          Menu grid + search + category tabs
    menu.$itemId.tsx  Item detail + reviews
    cart.tsx          Full cart page (drawer also works)
    checkout.tsx      Auth-gated via modal, address, COD, place order
    orders.tsx        My Orders (auth-gated)
    profile.tsx       Profile (auth-gated)
    admin.tsx         Admin login
    admin.panel.tsx   Admin dashboard + menu mgmt + orders mgmt
```

## Brand & motion system

- Near-black canvas `#0A0A0A`, card surfaces `#161414` with 1px hairline border in `rgba(245,241,236,0.06)`.
- Primary CTA: solid `#E0102A` → hover gradient to `#8C0A1B`, ember glow shadow, monospace price chips.
- Fraunces headlines, tight tracking, asymmetric layouts (never dead-centered hero copy).
- Framer Motion page transitions (fade+lift), staggered scroll reveals, card hover 3D tilt (`rotateX/rotateY` on pointer).
- `prefers-reduced-motion` fallback for hero and all decorative motion.

## Signature 3D hero

- R3F scene: stylized low-poly burger built from primitives (bun top, sesame instanced spheres, lettuce, cheese, patty, bun bottom) in warm bun + ember-red palette. No external `.glb` required.
- GSAP ScrollTrigger scrubbed timeline pinned to hero section: rotate → explode layers vertically → reassemble + push toward camera as next section enters.
- Pulsing radial ember-red glow behind, subtle bloom via postprocessing (kept light).
- Mobile: static tilted render with a gentle idle rotation, no scroll scrub. Reduced-motion: static poster frame.

## Auth timing rule (strict)

- Browsing, menu, item detail, add to cart, cart drawer, cart page — all public.
- `AuthModal` triggers **only** on: Checkout button click, Submit Review click.
- After success, `uiStore.pendingAction` runs automatically (navigate to /checkout, or submit the queued review) — cart untouched.

## Cold-drink upsell

- Selector in `cartStore`: `hasBeverage`. When false and cart has any food item, `UpsellBanner` shows in CartDrawer, /cart, and is voiced by the voice agent. One-tap add for Coke 500ml / Sprite 500ml.

## AI widgets

- **ChatWidget** (bottom-right ember pulse button): panel with mock conversational logic over the menu data — answers availability, prices, variants; renders clickable item cards that route to detail. Never mutates cart.
- **VoiceAgent** (opens from Cart/Checkout): uses browser `SpeechRecognition` + `speechSynthesis`. Reads cart, asks about drinks if none present, on "yes" surfaces a highlighted suggestion card with an explicit **Confirm & Add to Cart** button — cart only mutates on that click. Graceful fallback text UI when SpeechRecognition unavailable (Safari/Firefox).

## Admin

- Separate `/admin` login (mock creds shown in a subtle hint on the login card for now, e.g. `admin / admin`). Stored in `authStore.adminSession`.
- Dashboard: stat cards (orders today, revenue, pending, top item) computed from mock orders.
- Menu table: add/edit/delete items with dynamic variant rows, availability + deal toggles, image URL field (mock upload — stores data URL locally). Changes update the in-memory mock so the storefront reflects them live during the session.
- Orders table: status dropdown per row (pending → preparing → out for delivery → delivered / cancelled) with the same color-coded pills used on /orders.

## Responsiveness & a11y

- Mobile-first breakpoints; hero, nav, cart drawer, admin tables all adapted.
- Visible ember focus rings (`--color-ring: var(--brand-red)` at 60% opacity) on every interactive element.
- Skeleton loaders on every service call (400–800ms artificial delay in mock services to make loading states real).

## Build order (single pass)

1. Install deps, set up tokens/fonts, base layout primitives, semantic shadcn variants.
2. Mock data + service modules + zustand stores.
3. App shell: Navbar, SideMenu (right slide), CartDrawer (right slide), AuthModal, Footer, page-transition wrapper.
4. Home + 3D hero + GSAP timeline + featured/deals/midnight teasers + reviews teaser.
5. Menu + ItemDetail + reviews UI.
6. Cart page + UpsellBanner + Checkout (address w/ geolocation, COD, place order) + Orders + Profile.
7. ChatWidget + VoiceAgent.
8. Admin login + Admin panel (dashboard, menu mgmt, orders mgmt).
9. Responsive/a11y/polish pass, reduced-motion fallbacks, focus states, skeletons.
10. Update `__root.tsx` head with real title/description/OG for the brand.

## Out of scope (explicit)

- No real backend, no Supabase, no real payments, no real Google OAuth (button simulates success against mock authService), no real image uploads.

Approve and I'll build it top to bottom.
