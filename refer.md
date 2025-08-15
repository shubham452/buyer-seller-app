# React Frontend Blueprint — Business Acquisition Marketplace

Nice — I’ve merged your original flows and UI tone with the headless/frontend architecture you pasted. Below is a **developer-friendly blueprint**: pages, components (per page), and exact functionality for each component. This is intended as a single-front end spec (React + TypeScript + Tailwind) that your engineers can implement or hand to contractors.

> **Assumptions / stack**
> React + **TypeScript**, **Tailwind CSS**, routing with **React Router** (or Next.js pages if you prefer SSR), state with **Zustand** or **Redux Toolkit**, build with **Vite** (or Next.js if you want SSR/SEO). PWA ready, JWT auth, and core UI patterns follow your warm visual language.

---

# Project structure (recommended)

```
src/
├── assets/
├── components/
│   ├── common/
│   ├── auth/
│   ├── buyer/
│   ├── seller/
│   ├── deal/
│   └── layout/
├── pages/
│   ├── auth/
│   ├── onboard/
│   ├── buyer/
│   ├── seller/
│   ├── deal/
│   ├── profile/
│   └── public/
├── hooks/
├── services/
│   ├── api/
│   └── ai/
├── stores/          # Zustand / Redux slices
├── utils/
├── styles/
├── types/
└── app.tsx / main.tsx
```

---

# Routing (example paths)

* `/` — Public Homepage
* `/auth` — Login/Signup (role select)
* `/onboard/seller` — Seller onboarding multi-step
* `/onboard/buyer` — Buyer onboarding multi-step
* `/buyer/dashboard`, `/buyer/discover`, `/buyer/search`, `/business/:id`, `/buyer/messages`
* `/seller/dashboard`, `/seller/listings`, `/seller/buyers`, `/seller/messages`
* `/deal/:id`, `/deal/:id/diligence`, `/deal/:id/negotiate`
* `/profile`, `/account`, `/account/billing`
* `/help`, `/legal/*`

*Note: If using Next.js convert to `pages` or `app` routes for SSR/SEO.*

---

# Global Layout Components

* **AppShell** — header, optional sidebar, main content area, bottom tab (mobile).
  *Functionality:* route-aware nav, unread notifications badge, theme toggle.

* **Header/Nav**
  *Props:* user, role, unreadCount.
  *Functionality:* role-specific nav items, quick-create listing CTA, search.

* **Footer** — legal links, social, sitemap.

* **ProtectedRoute** — wrapper checking JWT & role; redirects to `/auth`.

* **Modal**, **Toast**, **LoadingSpinner**, **EmptyState**, **ConfirmationDialog**.

---

# Authentication & Onboarding pages & components

## `/auth`

**Components**

* `AuthForm` (login/signup toggle, social login buttons)
* `RoleSelector` (Buyer | Seller)
* `PasswordResetModal`

**Functionality**

* Client validation, calls `services/api/auth.*`, store tokens in secure HttpOnly cookie (or localStorage + refresh token flow), route after onboarding status check.

## `/onboard/seller` & `/onboard/buyer` (multi-step)

**Components**

* `OnboardStepper` (progress bar + nav)
* `OnboardFormSection` (reusable for sections)
* `DocumentUploader` (drag & drop; upload -> `services/api/upload` -> trigger AI analysis)
* `SaveDraft` control + autosave hook

**Functionality**

* Smart branching (show extra questions via state), autosave to `stores/onboard`, document preview, verification prompts.

---

# Public Homepage `/`

**Components**

* `Hero`, `HowItWorks`, `FeaturedListingsCarousel`, `Testimonials`, `CTABar`

**Functionality**

* SEO meta tags, structured data (JSON-LD), lazy load images, subscribe to newsletter.

---

# Buyer Experience

## `/buyer/dashboard`

**Components**

* `MatchSummaryCard`, `PipelineOverview`, `MarketInsightsWidget`, `SavedSearches`, `ActivityFeed`

**Functionality**

* Real-time updates via WebSocket for messages/matches; quick actions to view match, open dataroom, or request LOI autofill.

## `/buyer/discover`

**Components**

* `CardStack` (swipe/keyboard), `Card` (business summary), `FilterPanel`
* `BuyerCardPreviewModal` (expanded view)

**Functionality**

* Swipe gestures (mobile), swipe right = express interest (sends intent to seller, triggers NDA prompt), save for later, analytics event tracking.

## `/business/:id`

**Components**

* `BusinessHeader` (metrics, CTA), `ImageGallery`, `KeyMetrics`, `SellerBlurb`, `AccessCTA` (request docs / contact)
* `AccessControl` (shows limited fields if no match)

**Functionality**

* Enforce content gating, request NDA to view sensitive docs (one-click), track views.

## `/buyer/messages`

**Components**

* `ThreadList`, `MessagePane`, `FileUpload`, `Scheduling` (calendar picker), `MessageTemplates`

**Functionality**

* File sharing, read receipts, scheduling integration (Google/Outlook invites), pinned messages.

---

# Seller Experience

## `/seller/dashboard`

**Components**

* `ListingVitals`, `IncomingInterestList`, `AnalyticsCharts`, `ActionPrompt` (optimize listing)

**Functionality**

* View buyer cards who matched, accept/reject, quick message templates, profile optimization tips & gamified suggestions.

## `/seller/listings`

**Components**

* `ListingEditorForm`, `PreviewMode`, `VisibilityToggle`, `DocumentManager`

**Functionality**

* Save drafts, version history, privacy toggles (public/anonymized/private), publish scheduling.

## `/seller/buyers`

**Components**

* `BuyerGrid`, `BuyerCardCompact`, `BuyerProfileModal`, `FilterByScore`

**Functionality**

* Browse buyer profiles, accept to match, signal interest, prebuilt message templates, generate suggested LOI using buyer/seller data.

---

# Deal Management

## `/deal/:id`

**Components**

* `DealTimeline`, `DataroomPanel`, `Messages`, `TasksBoard`, `Milestones`

**Functionality**

* Timeline-driven state machine (stages: Match → NDA → LOI → DD → Negotiate → Close). Role-based actions, audit log.

## `/deal/:id/diligence`

**Components**

* `FolderTree`, `FileViewer`, `AIAnalysisPanel`, `RequestDocumentButton`

**Functionality**

* Uploads trigger AI parse (services/ai/docParser), auto-extract numbers, flag anomalies, comment threads per file, version control.

## `/deal/:id/negotiate`

**Components**

* `TermSheetBuilder`, `RedlineEditor`, `OfferTracker`, `E-Sign` integration

**Functionality**

* Draft LOI with autofill from buyer profile & AI suggested valuation, side-by-side comparison, signatures, escrow setup callouts.

---

# Profile & Account

## `/profile`

**Components**

* `ProfileCard`, `VerificationBadges`, `TransactionHistory`, `Reviews`

**Functionality**

* Request/verify KYC, upload proofs, manage visibility to others.

## `/account` & `/account/billing`

**Components**

* `SettingsTabs`, `BillingPanel`, `SubscriptionManager`

**Functionality**

* Stripe integration, invoices, role permissions, export data (GDPR), 2FA settings.

---

# Cross-cutting services & hooks

* `services/api/*` — axios/fetch wrappers, auto-refresh token interceptor.
* `services/ai/*` — endpoints to send docs for analysis, LOI generator, valuation model.
* `hooks/useAutosave`, `hooks/useAuth`, `hooks/usePwaInstall`, `hooks/useSocket`.
* `stores/user`, `stores/onboard`, `stores/deal` — Zustand or Redux slices for session, onboarding state, and active deal.

---

# Security, Performance & SEO (frontend responsibilities)

* **Auth:** store access token in memory + refresh in HttpOnly cookie if possible. Role-based route guards.
* **Encryption:** Use HTTPS, encrypt sensitive fields in transit.
* **PWA:** manifest + service worker for offline/read-only.
* **Performance:** code-splitting (route-based), lazy components, SSR for landing & public listings, image optimization, CDN.
* **SEO:** Next.js or prerender critical pages, sitemap, dynamic meta tags and schema.
* **Accessibility:** keyboard nav, aria labels for swipes/modals.

---

# Devops / QA suggestions

* **Testing:** unit tests (Jest/RTL), E2E (Cypress).
* **Storybook:** for components, with visual tests.
* **CI/CD:** run tests, lint, build; deploy to Vercel/Netlify (frontend) + separate backend.
* **Monitoring:** Sentry for errors, Google Analytics + custom events for funnel.

---

# Implementation priorities (MVP roadmap)

1. Auth + Onboarding (seller + buyer) with autosave.
2. Seller listings + buyer discover (card stack) + matchmaking accept/reject.
3. Messaging + NDA flow + basic dataroom uploads.
4. AI document parser integration & LOI autofill.
5. Full deal flow (timeline, tasks, escrow hooks, e-sign).

---

If you want, I can now:

* produce a **per-component spec** (props, events, sample TypeScript interfaces) for the most important components (OnboardStepper, CardStack, Dataroom), **or**
* scaffold a skeleton repo (Vite + TS + Tailwind) with folder structure + a few starter components.

Which should I generate next?
