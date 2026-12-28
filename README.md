# Zics Data Technologies — Waitlist

A responsive, single-page waitlist concept for Zics Data Technologies, built for the Web Development Internship selection task.

**Tagline:** Learn the tools. Master the industry.

## Stack

- React 18
- TypeScript
- Vite
- Custom CSS
- Lucide icons

## Run locally

```bash
npm install
npm run dev
```

Create a production build with:

```bash
npm run build
npm run preview
```

## Design decisions

The visual direction combines modern editorial layout with a restrained SaaS interface and a few bold technology-inspired details. The page uses a clear typographic hierarchy, generous spacing, a simple abstract CSS illustration and a focused registration panel. The supplied brand palette is used throughout: navy `#10223A`, amber `#F2A33A` and cream `#F6F3EC`.

The page is structured as a hero, an explanation of three benefits, a waitlist form and a compact footer. The content avoids unsupported claims about specific courses, outcomes or services that were not included in the task brief.

## Form behaviour and limitations

The form validates the name and email address in the browser. It displays inline feedback for invalid input and a success state for valid input. The current success state is a demonstration only: **no registration is transmitted or stored**. The form intentionally does not pretend that a real signup has occurred.

The validation error state can be observed by submitting empty or malformed values. To preview a simulated request/server error after valid input, use an email address containing the word `error` (for example, `demo-error@example.com`). A valid name and another valid email show the demo success message. These are local demonstration states; there is no network request.

## Performance

- No large image assets or video backgrounds.
- The hero illustration is made with CSS rather than a downloaded image.
- Only a small icon library is used for interface icons.
- Layout and styling are implemented without a component framework or animation library.
- Vite produces an optimised production bundle.
- Google Fonts are loaded externally; system sans-serif fallbacks are declared in CSS. For a fully self-hosted version, font files can be served locally.

## Accessibility

- Semantic landmarks, headings, sections and form labels.
- Explicit labels associated with both inputs.
- Keyboard-visible focus styles.
- Inline validation feedback and an `aria-live` status region.
- `aria-invalid` is applied when validation fails.
- Reduced-motion preferences are respected.
- The layout adapts for narrow screens without horizontal scrolling.

## Connecting a real data store

I would replace the simulated submit handler with an HTTPS request to a server-side endpoint. The endpoint would validate and normalise the submitted data again, apply rate limiting and abuse protection, and insert the record into a database such as PostgreSQL or a managed service such as Supabase. The browser should receive only a safe success or error response; database credentials and privileged keys must never be exposed in client-side code. I would also add consent and privacy information appropriate to the actual data collection purpose, and test duplicate submissions, server errors and network failures.

A production flow could be:

1. Client validates fields for immediate feedback.
2. Client sends the name and email to a server endpoint over HTTPS.
3. Server validates input, applies rate limits and checks for an existing signup.
4. Server stores the record and returns a status response.
5. Client displays success only after the server confirms storage; otherwise it displays a useful error and preserves the entered values.

## AI assistance disclosure

AI assistance was used to help plan the page structure, generate and refine the initial React/TypeScript implementation, and draft the README. The implementation should be reviewed and tested by the submitting developer. Before submission, I will personally verify the page at mobile and desktop widths, test valid and invalid form inputs, inspect keyboard navigation and focus states, and run the production build.
