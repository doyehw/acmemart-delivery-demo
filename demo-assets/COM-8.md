# COM-8: Orders placed after 11 PM incorrectly show next-day delivery

## Type

Bug

## Priority

Medium

## Label

`codex-demo`

## Customer impact

Customers ordering late at night may see a delivery date that AcmeMart cannot
meet, leading to late deliveries, support contacts, and lower trust.

## Business rule

Orders placed before 11:00 PM KST are eligible for next-business-day delivery.
Orders placed at 11:00 PM or later must be promised one additional business
day later.

## Observed behavior

The mobile product page still displays “Arrives tomorrow” for an order placed
at 11:01 PM KST.

## Reproduction

1. Start the AcmeMart demo application.
2. Open
   `/?orderTime=2026-08-10T23:01:00%2B09:00`.
3. Review the promised delivery date on the product page.

## Actual

```text
Order time: Monday, Aug 10, 11:01 PM KST
Displayed promise: Arrives tomorrow — Tuesday, Aug 11
```

![COM-8 annotated mobile reproduction highlighting 11:01 and the incorrect next-day promise](./acmemart-demo-mobile-annotated-v3.png)

## Expected

```text
Displayed promise: Arrives Wednesday, Aug 12
```

## Acceptance criteria

- Preserve next-business-day delivery for orders placed before 11:00 PM KST.
- Schedule orders placed exactly at 11:00 PM KST one additional business day
  later.
- Schedule orders placed after 11:00 PM KST one additional business day later.
- Preserve existing weekend and holiday behavior.
- Add regression tests for 10:59 PM, 11:00 PM, and 11:01 PM KST.
- Ensure `npm test`, `npm run typecheck`, and `npm run build` pass.
- Do not modify checkout, payment, or order-processing behavior.
- Do not add or upgrade dependencies.

## Safety

- Let the workflow create the feature branch and pull request.
- Run unit tests, type-checking, and the production build.
- Prepare a pull request for human review.
- Do not merge or deploy.

## Data note

Synthetic demo data only. No customer PII.
