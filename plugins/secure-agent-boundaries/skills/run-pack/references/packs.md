# Pack workflows

Generated from the pack definitions. Do not edit.

Each pack lists its entry and its steps in order. A step marked "only if" runs only when its condition holds. Members under "Always on" act by themselves and are never invoked.

## Accessibility assurance (`accessibility-assurance`)

Plan, enforce, and independently verify accessible interface behavior from source evidence.

Entry: skill `plan-accessibility-conformance-evidence` (`skill/design/accessibility/plan-accessibility-conformance-evidence`)

1. plan: skill `plan-accessibility-conformance-evidence` (`skill/design/accessibility/plan-accessibility-conformance-evidence`)
2. test: skill `test-screen-reader-journey` (`skill/design/accessibility/test-screen-reader-journey`), only if a journey needs a pass with a real screen reader
3. verify: skill `verify-cognitive-access-barriers` (`skill/design/accessibility/verify-cognitive-access-barriers`), only if a process asks the user to remember, re-enter, or authenticate
4. code-review: subagent `accessibility-conformance-reviewer` (`subagent/design/accessibility/accessibility-conformance-reviewer`), only if interface code needs an independent accessibility read
5. journey-review: subagent `accessibility-journey-tester` (`subagent/design/accessibility/accessibility-journey-tester`), only if collected journey evidence needs an independent verdict
6. conformance: skill `prepare-eaa-conformance-evidence` (`skill/design/accessibility/prepare-eaa-conformance-evidence`), only if an owner needs the results mapped to a declared requirement set

Always on:
- hook `authentication-accessibility-guard` (`hook/design/authentication-access/authentication-accessibility-guard`)
- hook `focus-style-regression-guard` (`hook/design/keyboard-focus/focus-style-regression-guard`)
- hook `accessibility-attribute-regression-guard` (`hook/design/semantic-markup/accessibility-attribute-regression-guard`)

## Browser verification (`browser-verification`)

Exercise an unauthenticated local interface in an isolated browser, preserve journey-level evidence, and review the change for web performance risks.

Entry: skill `test-interface-in-browser` (`skill/development/testing/test-interface-in-browser`)

1. test: skill `test-interface-in-browser` (`skill/development/testing/test-interface-in-browser`)
2. review: subagent `web-performance-reviewer` (`subagent/design/frontend/web-performance-reviewer`), only if the change may affect loading, rendering, or interaction cost

Also installed:
- mcp-server `playwright-local-isolated` (`mcp-server/development/testing/playwright-local-isolated`)

## Daily driver (`daily-driver`)

Deliver bounded incremental changes, prepare review evidence, and prevent unreviewable diffs.

Entry: skill `deliver-incremental-change` (`skill/development/code-quality/deliver-incremental-change`)

1. deliver: skill `deliver-incremental-change` (`skill/development/code-quality/deliver-incremental-change`)
2. equivalence: subagent `refactor-equivalence-reviewer` (`subagent/development/code-quality/refactor-equivalence-reviewer`), only if a slice is meant to leave observable behavior unchanged
3. brief: command `assemble-review-brief` (`command/development/workflow/assemble-review-brief`)
4. pull-request: skill `prepare-reviewable-pull-request` (`skill/operations/reviewability/prepare-reviewable-pull-request`)

Always on:
- hook `large-diff-review-guard` (`hook/operations/reviewability/large-diff-review-guard`)
- hook `shell-command-guard` (`hook/security/application-security/shell-command-guard`)

## Data change safety (`data-change-safety`)

Review schema and migration changes with deterministic safety checks and independent risk analysis.

Entry: skill `review-database-migration-plan` (`skill/data/migrations/review-database-migration-plan`)

1. plan-review: skill `review-database-migration-plan` (`skill/data/migrations/review-database-migration-plan`)
2. schema-review: skill `review-schema-evolution` (`skill/data/schemas/review-schema-evolution`), only if the change alters a schema that existing readers or writers depend on
3. risk-review: subagent `migration-risk-reviewer` (`subagent/data/migrations/migration-risk-reviewer`), only if an independent read of the migration risk is wanted

Always on:
- hook `migration-safety-guard` (`hook/data/migrations/migration-safety-guard`)
- hook `shell-command-guard` (`hook/security/application-security/shell-command-guard`)

## Infrastructure change readiness (`infrastructure-change-readiness`)

Plan a staged infrastructure change and independently review lifecycle, blast-radius, and recovery evidence.

Entry: skill `plan-infrastructure-change` (`skill/operations/infrastructure/plan-infrastructure-change`)

1. plan: skill `plan-infrastructure-change` (`skill/operations/infrastructure/plan-infrastructure-change`)
2. review: subagent `infrastructure-change-reviewer` (`subagent/operations/infrastructure/infrastructure-change-reviewer`), only if the planned change exists as an infrastructure-as-code delta
3. recovery: subagent `disaster-recovery-readiness-auditor` (`subagent/operations/resilience/disaster-recovery-readiness-auditor`), only if the change touches backup, restore, or failover paths

## MCP baseline (`mcp-baseline`)

Install a guarded read-only MCP baseline with declared authority and independent trust-boundary review.

Entry: skill `author-mcp-server-contract` (`skill/development/agent-tooling/author-mcp-server-contract`)

1. contract: skill `author-mcp-server-contract` (`skill/development/agent-tooling/author-mcp-server-contract`)
2. boundaries: skill `review-agent-tool-boundaries` (`skill/security/threat-modeling/review-agent-tool-boundaries`)
3. review: subagent `mcp-trust-boundary-reviewer` (`subagent/security/threat-modeling/mcp-trust-boundary-reviewer`), only if an independent read of the server surface is wanted

Always on:
- hook `mcp-capability-drift-guard` (`hook/security/network-control/mcp-capability-drift-guard`)

Also installed:
- mcp-server `allowlisted-fetch-readonly` (`mcp-server/development/agent-tooling/allowlisted-fetch-readonly`)
- mcp-server `repository-git-readonly` (`mcp-server/development/agent-tooling/repository-git-readonly`)
- mcp-server `workspace-files-readonly` (`mcp-server/development/agent-tooling/workspace-files-readonly`)

## Mobile release readiness (`mobile-release-readiness`)

Review mobile release evidence, accessibility, and reliability. Guards stop fastlane-action, EAS, Xcode, and Gradle uploads from a dirty tree or bad versions; custom lanes pass.

Entry: skill `verify-mobile-release-readiness` (`skill/operations/release/verify-mobile-release-readiness`)

1. verify: skill `verify-mobile-release-readiness` (`skill/operations/release/verify-mobile-release-readiness`)
2. review: subagent `mobile-reliability-accessibility-reviewer` (`subagent/development/testing/mobile-reliability-accessibility-reviewer`), only if a journey needs an independent read of its reliability and accessibility evidence

Always on:
- hook `release-clean-state-guard` (`hook/operations/repository-state/release-clean-state-guard`)
- hook `release-version-consistency-guard` (`hook/operations/versioning/release-version-consistency-guard`)
- hook `shell-command-guard` (`hook/security/application-security/shell-command-guard`)

## Plan and verify loop (`plan-and-verify-loop`)

Validate the order of phase evidence files under .youdede/phases/ and independently verify completion claims.

Entry: command `draft-evidenced-plan` (`command/development/workflow/draft-evidenced-plan`)

1. plan: command `draft-evidenced-plan` (`command/development/workflow/draft-evidenced-plan`)
2. execute: skill `execute-verifiable-plan` (`skill/operations/agent-orchestration/execute-verifiable-plan`)
3. test-gaps: subagent `test-gap-reviewer` (`subagent/development/testing/test-gap-reviewer`), only if the tests may not prove every behavior the change adds
4. verify: command `verify-claims-against-output` (`command/development/workflow/verify-claims-against-output`)

Always on:
- hook `phase-gate-guard` (`hook/development/workflow/phase-gate-guard`)

Also installed:
- context `coding-style-baseline` (`context/development/code-quality/coding-style-baseline`)
- context `testing-baseline` (`context/development/testing/testing-baseline`)

## Release readiness (`release-readiness`)

Build an evidence-backed release decision and stop publication from unsafe repository state.

Entry: command `audit-release-evidence` (`command/development/workflow/audit-release-evidence`)

1. audit: command `audit-release-evidence` (`command/development/workflow/audit-release-evidence`)
2. evidence-review: subagent `release-evidence-verifier` (`subagent/operations/release/release-evidence-verifier`), only if a release claim needs an independent check against its evidence
3. risk-review: subagent `release-risk-reviewer` (`subagent/operations/release/release-risk-reviewer`), only if rollout or rollback risk needs an independent read
4. release: skill `verify-production-release` (`skill/operations/release/verify-production-release`)

Always on:
- hook `release-clean-state-guard` (`hook/operations/repository-state/release-clean-state-guard`)
- hook `release-version-consistency-guard` (`hook/operations/versioning/release-version-consistency-guard`)
- hook `shell-command-guard` (`hook/security/application-security/shell-command-guard`)
- hook `package-publish-guard` (`hook/operations/package-publication/package-publish-guard`)

## Remote review evidence (`remote-review-evidence`)

Collect bounded GitHub evidence in read-only mode and turn failing CI evidence into a traceable diagnosis.

Entry: command `diagnose-ci-failure` (`command/operations/ci-cd/diagnose-ci-failure`)

1. diagnose: command `diagnose-ci-failure` (`command/operations/ci-cd/diagnose-ci-failure`)
2. debug: skill `debug-ci-failure` (`skill/operations/ci-cd/debug-ci-failure`), only if the diagnosis needs a reproduced failure or a fix
3. review: subagent `ci-failure-analyst` (`subagent/operations/ci-cd/ci-failure-analyst`), only if an independent read of the failure evidence is wanted

Also installed:
- mcp-server `github-readonly` (`mcp-server/development/agent-tooling/github-readonly`)

## Reviewable change (`reviewable-change`)

Prepare bounded code changes, obtain independent review, and prevent oversized unreviewable commits.

Entry: command `assemble-review-brief` (`command/development/workflow/assemble-review-brief`)

1. brief: command `assemble-review-brief` (`command/development/workflow/assemble-review-brief`)
2. pull-request: skill `prepare-reviewable-pull-request` (`skill/operations/reviewability/prepare-reviewable-pull-request`)
3. equivalence: subagent `refactor-equivalence-reviewer` (`subagent/development/code-quality/refactor-equivalence-reviewer`), only if the change is meant to leave observable behavior unchanged
4. review: skill `request-independent-code-review` (`skill/development/code-quality/request-independent-code-review`)
5. feedback: skill `evaluate-code-review-feedback` (`skill/development/code-quality/evaluate-code-review-feedback`), only if review feedback has arrived

Always on:
- hook `large-diff-review-guard` (`hook/operations/reviewability/large-diff-review-guard`)
- hook `shell-command-guard` (`hook/security/application-security/shell-command-guard`)

## Secure agent boundaries (`secure-agent-boundaries`)

Design agent integrations, review their trust boundary, and block obvious data-exposure paths.

Entry: skill `author-mcp-server-contract` (`skill/development/agent-tooling/author-mcp-server-contract`)

1. design: skill `author-mcp-server-contract` (`skill/development/agent-tooling/author-mcp-server-contract`)
2. boundaries: skill `review-agent-tool-boundaries` (`skill/security/threat-modeling/review-agent-tool-boundaries`)
3. mcp-review: subagent `mcp-trust-boundary-reviewer` (`subagent/security/threat-modeling/mcp-trust-boundary-reviewer`), only if the integration exposes an MCP server surface
4. security-review: subagent `application-security-reviewer` (`subagent/security/application-security/application-security-reviewer`), only if a risk crosses boundaries that no narrower reviewer covers

Always on:
- hook `outbound-data-guard` (`hook/security/application-security/outbound-data-guard`)
- hook `sensitive-file-access-guard` (`hook/security/secrets/sensitive-file-access-guard`)
- hook `mcp-capability-drift-guard` (`hook/security/network-control/mcp-capability-drift-guard`)
- hook `mcp-egress-guard` (`hook/security/network-control/mcp-egress-guard`)
- hook `shell-command-guard` (`hook/security/application-security/shell-command-guard`)

## Session continuity (`session-continuity`)

Persist bounded hash-chained checkpoints, restore cited context, and verify continuity across sessions.

Entry: command `record-work-checkpoint` (`command/operations/session/record-work-checkpoint`)

1. checkpoint: command `record-work-checkpoint` (`command/operations/session/record-work-checkpoint`)
2. verify: command `verify-session-ledger` (`command/operations/session/verify-session-ledger`), only if the ledger is about to be trusted in a new session
3. resume: skill `resume-session-work` (`skill/operations/session/resume-session-work`), only if work continues in a new session
4. decisions: subagent `decision-record-reviewer` (`subagent/writing/decision-support/decision-record-reviewer`), only if a past decision record is about to be relied on

Always on:
- hook `compact-readiness-guard` (`hook/operations/session/compact-readiness-guard`)
- hook `session-checkpoint-guard` (`hook/operations/session/session-checkpoint-guard`)
- hook `session-restore-guard` (`hook/operations/session/session-restore-guard`)
