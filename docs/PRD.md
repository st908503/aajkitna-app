# AajKitna Product Requirements Document — v0.2

## Status and authority

This document records the approved PRD v0.2 decisions for planning. It distinguishes approved product requirements from unverified commercial hypotheses, market evidence limitations and deferred technical choices. AajKitna is a working name pending brand clearance.

## Vision and positioning

AajKitna is an India-first, privacy-focused, offline-first personal finance planning app for Indian salaried professionals. Its planning promise is to help users understand an estimated amount they can spend today while considering their next salary, rent, EMIs, bills and savings reserves. It is a recordkeeping/planning tool, not a bank, lender, payment service or investment adviser. Spending estimates are not guarantees of affordability, savings or debt freedom.

## Primary users and problem

The primary audience is Indian salaried professionals managing salary cycles and multiple obligations such as rent, EMIs, bills and protected savings. They need an understandable, manual-first way to make discretionary-spending decisions before payday without bank aggregation, advertising, mandatory registration or transaction-reading permissions.

## Approved product scope

Free core functionality includes salary-cycle planning, core ledger and commitments (including EMIs, bills, savings, credit-card liabilities and refunds), basic purchase simulation, reports, privacy controls, local export/backup and deletion. Security, backup, deletion and essential financial functionality must remain free.

Pro is proposed as a one-time purchase for advanced forecasts, multi-scenario comparisons, debt repayment projections, configurable reports and profiles. The Pro offer must not weaken free safety, privacy or recovery capabilities.

English and Hindi localisation, Android-first delivery, React Native/Expo, strict TypeScript, Redux Toolkit, encrypted SQLite and device-backed secure key management are approved technology/product constraints. Concrete implementation selections remain future decisions.

## Deferred functionality

Do not add bank aggregation, SMS or notification reading, advertisements, mandatory registration, cloud sync, family sharing, AI, voice/OCR, investments, lending, iOS, widgets or external paid/cloud services to the initial scope without approval.

## Preliminary financial invariants

- Money values use validated integer paise.
- Expected salary and pending refunds are not actual cash; credit-card limits are not cash.
- Paid and unpaid commitments are distinct. Expenses, card repayments and commitments must not be double-counted.
- Protected savings are excluded from discretionary funds.
- Purchase simulations are non-mutating.
- Calculations must be deterministic, explainable and independently testable; missing or stale information must be identified.

## Security, privacy and accessibility

The product must be offline first, use encrypted persistent financial storage with device-backed key management, apply relevant OWASP MASVS controls, minimize permissions, validate input/imported data and avoid sensitive data in logs, analytics, telemetry, crash reports or unnecessary network calls. Development/testing uses synthetic data only. UX should be accessible, responsive, understandable, support Hindi/English and avoid misleading financial claims.

## Market and monetisation evidence

The Day 0 desktop research identifies established competitors and high feature overlap; it does not establish demand, uniqueness, technical behavior or willingness to pay. Primary customer interviews and hands-on synthetic-data competitor validation are deferred (approved) to a Day 5 checkpoint. Proposed ₹199 early-adopter and ₹399 standard one-time Pro prices are unverified hypotheses. No spending is authorized; the initial planning budget ceiling is ₹3,000.

## Conditional release gates

Any Google Play release is conditional on actual implementation and verification of financial correctness, encrypted storage/key handling, backup/restore, privacy and deletion, relevant OWASP MASVS evidence, dependency review, accessibility, accurate Play declarations, tester eligibility and Play approval. Trademark/domain availability is unverified; do not claim clearance or registration.

## Deferred architecture decisions

Do not finalize SQLCipher integration, Expo SDK version, Android minimum API, backup encryption/recovery design, authentication or app-lock policy at Day 1. These require approved future milestones and ADRs.
