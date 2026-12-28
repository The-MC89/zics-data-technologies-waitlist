# Zics Data Technologies — Waitlist

A responsive, single-page waitlist concept for Zics Data Technologies, built for the Web Development Internship selection task.

**Tagline:** Learn the tools. Master the industry.

## Stack
- React 18, TypeScript and Vite
- Custom responsive CSS
- Lucide icons

## Run locally
```bash
npm install
npm run dev
npm run build
npm run preview
```

## Design decisions
The page uses an editorial visual direction with the supplied navy, amber and cream palette. Desktop uses a split hero and two-column information sections. The mobile layout is deliberately composed separately: a vertically paced hero, a contained illustration, individual benefit cards, larger touch targets, and a stacked registration panel. The CSS includes restrained entrance and orbit animations and respects reduced-motion preferences.

The content focuses on practical learning, tools and skills without promising specific courses or outcomes that were not included in the task brief.

## Form behaviour and limitations
The form validates name and email input in the browser and displays inline error, success and simulated request-error states. A submitted email is saved in that browser's local storage, so the same browser profile will reject another submission using that email, including after a page refresh.

**This is not a global duplicate check.** Local storage is separate for each browser and device, so the same email can still be submitted from another phone, computer or browser profile. No information is transmitted to a server or stored in a central database. A real cross-device waitlist needs a shared server endpoint and database with a unique constraint on a normalised email address.

To preview the simulated request error, use an otherwise valid email containing the word `error` (for example, `demo-error@example.com`). This is only a demonstration state.

## Performance and accessibility
- No large image assets or video backgrounds; the hero artwork is CSS.
- Semantic landmarks, heading hierarchy and explicit form labels.
- Keyboard-visible focus styles and inline live feedback.
- `aria-invalid` communicates validation errors.
- Reduced-motion preferences are respected.
- Mobile layouts use larger input text and touch targets.
- Vite produces an optimised production bundle.

## Real-store integration plan
For production, replace the local demo handler with an HTTPS request to a server-side endpoint. The endpoint should validate and normalise email addresses, rate-limit requests, enforce a unique database constraint, and return a clear duplicate or success response. Database credentials and privileged keys must never be exposed in browser code.

## AI assistance disclosure
AI assistance was used to help plan and refine the page structure, React/TypeScript implementation, responsive styling and README. The implementation should be reviewed and tested by the submitting developer before delivery.
