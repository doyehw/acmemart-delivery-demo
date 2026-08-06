# COM-7: Incorrect promised delivery date after fulfillment cutoff

## Type

Bug

## Priority

Medium

## Label

`codex-demo`

## Description

Orders placed at or after 11:00 PM KST still display next-day delivery.

## Reproduction

1. Start the AcmeMart demo application.
2. Open
   `/?orderTime=2026-08-10T23:01:00%2B09:00`.
3. Review the promised delivery date on the product page.

## Actual

```text
Order time: Monday, Aug 10, 11:01 PM KST
Fulfillment cutoff: 11:00 PM KST
Promised date: Tuesday, Aug 11
```

![COM-7 annotated mobile reproduction highlighting 11:01 and the incorrect next-day promise](./acmemart-demo-mobile-annotated-v3.png)

## Expected

```text
Promised date: Wednesday, Aug 12
```

## Acceptance criteria

- Apply the fulfillment cutoff using Korea Standard Time.
- Treat exactly 11:00 PM as after the cutoff.
- Preserve existing weekend and holiday behavior.
- Add regression tests immediately before, at, and after the cutoff.
- Do not modify checkout, payment, or order-processing behavior.
- Do not add or upgrade dependencies.

## Safety

- Work only on a feature branch.
- Run unit tests, type-checking, and the production build.
- Prepare a pull request for human review.
- Do not merge or deploy.
