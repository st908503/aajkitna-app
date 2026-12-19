# AajKitna Milestone Planning and Change Control

## Required planning format

Every proposed milestone must state: goal; approved scope; explicit non-scope; affected files/dependencies; acceptance criteria; implementation steps; relevant test commands; manual/device checks; financial-accuracy risks; security/privacy risks; blockers; and documentation/handoff updates.

## Approval gates

1. Inspect repository state and relevant documentation.
2. Compare the requested work with the authoritative roadmap and approved requirements.
3. Propose the bounded plan and wait for explicit approval.
4. Implement only approved scope.
5. Run applicable verification and record observed results.
6. Update progress and handoff documentation; request review before the next milestone.

## Scope and change control

The current approved milestone is the only implementation authority. A request that changes product scope, permissions, storage/security architecture, financial rules, services, costs, or roadmap sequencing requires explicit approval and, where relevant, an ADR. Do not create competing roadmaps or silently revise the authoritative one.

## Acceptance and test strategy

Acceptance criteria must be observable and tied to the milestone. Tests should cover deterministic financial rules, input validation, persistence/migrations, accessibility and relevant privacy/security behavior as those capabilities are introduced. Use synthetic fixtures only. A Verified status requires recorded command output, inspection evidence, or approved manual/device evidence appropriate to the milestone.

## Risk and security review

Before implementation, identify data-loss, financial miscalculation, double-counting, encryption/key-management, dependency, permission, privacy and regression risks. Record mitigations, residual risks and deferred decisions. Security-sensitive work requires a focused review and evidence; no claims beyond the evidence are permitted.

## Documentation and handoff

Maintain `ROADMAP.md` as the authoritative schedule, `PROGRESS.md` as the evidence ledger, and `HANDOFF.md` as the current session record. Update PRD and ADR documentation when approved decisions warrant it. Handoffs must list changed files, actual verification results, security and finance checks, blockers, remaining work and the proposed next milestone.
