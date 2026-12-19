# Architecture Decision Records

ADRs record approved, consequential technical or product-architecture decisions. They do not replace `ROADMAP.md`, and they must not turn unresolved options into decisions.

## Naming

Use sequential, zero-padded filenames: `NNNN-short-title.md` (for example, `0001-money-representation.md`).

## Template

```markdown
# ADR-NNNN: Title

- Decision ID: ADR-NNNN
- Status: Proposed | Accepted | Superseded | Deprecated
- Review date: YYYY-MM-DD or milestone

## Context

Describe the problem, constraints, affected scope and evidence.

## Options considered

List feasible options, including a no-change/defer option where relevant.

## Decision

State the approved choice and approval source.

## Rationale

Explain why the chosen option fits the requirements and trade-offs.

## Consequences

Record positive, negative, operational, migration and cost effects.

## Security implications

Identify sensitive-data, key-management, permission, dependency and OWASP MASVS considerations.

## Verification evidence

List actual tests, inspections, commands, results and residual risks. Do not fabricate evidence.
```

## Deferred decision register

ADR-0001 (Expo SDK foundation), ADR-0002 (Android CNG development builds), and ADR-0003 (native design-system foundation) are accepted for their bounded milestones. SQLCipher implementation, backup encryption design, and authentication/app-lock policy remain deferred.
