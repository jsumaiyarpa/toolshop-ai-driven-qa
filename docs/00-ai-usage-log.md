# AI Usage Log

## Project Information

- Project: Toolshop AI-Driven QA
- AI Assistant: ChatGPT
- Model: GPT-6
- IDE: Visual Studio Code
- Runtime: Node.js
- Language: JavaScript

## Purpose

This document records significant AI-assisted activities throughout the assignment. All AI-generated outputs are reviewed and verified by the project owner before acceptance.

## Usage Records

| ID | Task | Tool / Model | Prompt File | AI Output | What I Changed / Verified | Estimated Time Saved |
|---|---|---|---|---|---|---|
| AI-001 | A1 | ChatGPT / GPT-6 | N/A (initial setup discussion) | Repository structure, AI usage rules, reviewer guidance, and configuration suggestions | Reviewed AGENTS.md, reviewer instructions, .gitignore, and .env.example. Updated environment placeholders and verified ignore rules. | Approximately 1 hour |
| AI-002 | B1 | ChatGPT / GPT-6 | N/A (interactive B1 review) | Test plan review against B1 assignment requirements and identification of review findings | Reviewed all 20 test plan sections. Recorded one accepted finding deferred to final traceability review and two rejected suggestions with reasons in the AI review log. | Approximately 30 minutes |
| AI-003 | B2 | ChatGPT / GPT-6 | docs/prompts/03-test-case-generation.md | Generated Gherkin acceptance scenarios covering all 66 P1/P2 SRS requirements across UI, API, and non-functional areas. | Reviewed requirement coverage, scenario-tag adjacency, scenario count, and API paths against docs/evidence/openapi.json. The initial feature file was later audited and found to contain only 5 scenarios, not 129. It was expanded to 40 Gherkin scenarios. The 66/66 requirement coverage and matching API route claims were not independently established and should not be treated as verified. | Approximately 1 hour |

| AI-004 | Automation | ChatGPT / GPT-6 | N/A (interactive automation and debugging) | Assisted with Playwright UI/API test implementation, page-object structure, test execution analysis, and debugging. | Verified the latest UI execution result of 33/33 passed and API result of 16/17 passed. Recorded the malformed-email registration failure as BUG-011 (TC-027) rather than reporting the API suite as fully passed. | Not estimated |
| AI-005 | B10 | ChatGPT / GPT-6 | N/A (interactive traceability review) | Assisted with requirements-to-test traceability analysis and RTM documentation. | Verified 47 P1 SRS requirements, 130 test cases, and 82 P1 test cases. Documented four P1 requirements without corresponding P1-priority test cases and other identified mapping gaps in docs/13-traceability.md. | Not estimated |
| AI-006 | B11 | ChatGPT / GPT-6 | N/A (interactive report review) | Assisted with updating the latest test execution report and test summary. | Updated docs/11-execution-report.md and docs/14-test-summary.md using the verified UI/API execution results. Committed and pushed the updates in commit 4e097c9. | Not estimated |
## Recording Guidelines

1. Record each significant AI-assisted activity.
2. Mention the exact reusable prompt file when one was used.
3. Describe the AI output briefly and accurately.
4. Record what was independently reviewed, changed, accepted, or rejected.
5. Estimate time saved realistically.
6. Do not claim that unverified AI-generated work is complete.
7. Keep credentials, API keys, and other secrets out of this document.

## Verification Principle

AI suggestions are treated as drafts. The project owner makes the final decisions and verifies all deliverables against the assignment requirements and actual application behavior.

