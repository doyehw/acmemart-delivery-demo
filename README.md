# AcmeMart Delivery Promise Demo

A synthetic e-commerce product page created for a five-minute Codex SE
interview demonstration.

The repository intentionally contains Jira bug **COM-142**: an order placed at
or after the 11:00 PM KST fulfillment cutoff is still promised for the next
business day.

## Demo scenario

```text
Jira COM-142
→ One bounded Codex task
→ Minimal code fix and regression tests
→ GitHub pull request and CI
→ Human review
```

The intended output of the demo is a review-ready pull request. Codex must not
merge or deploy the change.

## Run locally

```bash
npm install
npm run dev
```

The npm scripts use Vite's `runner` configuration loader so local development
and CI do not depend on a separate configuration-bundling subprocess.

Open the deterministic reproduction URL:

```text
http://localhost:5173/?orderTime=2026-08-10T23:01:00%2B09:00
```

Expected demo-start state:

```text
Order time: Monday, Aug 10, 11:01 PM KST
Cutoff: 11:00 PM KST
Displayed promise: Tuesday, Aug 11
Correct promise: Wednesday, Aug 12
```

## Verification

```bash
npm test
npm run typecheck
npm run build
```

The existing tests intentionally cover ordinary weekday, weekend, and holiday
behavior but omit the cutoff boundary cases described in COM-142. This mirrors
a production bug that escaped an otherwise passing test suite.

## Repository map

```text
src/components/ProductCard.tsx
    Synthetic AcmeMart product page

src/delivery/calculateDeliveryDate.ts
    Delivery-promise logic containing the intentional COM-142 bug

src/delivery/holidays.ts
    Synthetic holiday fixtures

tests/calculateDeliveryDate.test.ts
    Existing pre-fix tests

demo-assets/COM-142.md
    Jira-ready synthetic bug payload

AGENTS.md
    Scope, verification, and pull-request guardrails
```

## Synthetic-data notice

AcmeMart is fictional. All products, timestamps, holidays, metrics, and issue
details are synthetic and are provided only for demonstration purposes.
