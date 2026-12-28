\# Toolshop AI-Driven QA



Module 18 Full AI-Driven QA Project for the Toolshop application.



\## Targets



\- \*\*Stable Application:\*\* https://practicesoftwaretesting.com

\- \*\*API:\*\* https://api.practicesoftwaretesting.com

\- \*\*Bug-Hunting Target:\*\* https://bugs.practicesoftwaretesting.com



\## AI Tool \& Model



\- \*\*Tool / Model:\*\* Gemini / GitHub Copilot (Update with the exact model used)

\- \*\*Prompt \& Review Logs:\*\*

&#x20; - `docs/prompts/`

&#x20; - `docs/00-ai-usage-log.md`

&#x20; - `docs/00-ai-review-log.md`



\## Setup



Install project dependencies:



```bash

npm ci

```



Install Playwright browsers:



```bash

npx playwright install --with-deps

```



Create your environment file:



```powershell

Copy-Item .env.example .env

```



\### Environment Variables



Configure the following variables in your `.env` file and GitHub Actions Secrets:



```env

BASE\_URL=https://practicesoftwaretesting.com

API\_URL=https://api.practicesoftwaretesting.com

TEST\_USER\_EMAIL=your\_test\_email

TEST\_USER\_PASSWORD=your\_test\_password

```



\*\*Important:\*\* Never commit your `.env` file or expose your credentials.



\## Run Tests \& Reports



Run all Playwright tests:



```bash

npx playwright test

```



Run a specific API test:



```bash

npx playwright test --project=api --grep "TC-107" --reporter=list

```



Open the HTML test report:



```bash

npx playwright show-report

```



\## Key Artifacts



\### SRS \& QA Documentation



\- `docs/01-srs.md`

\- `docs/04-interfaces.md`

\- `docs/07-qa-strategy.md`

\- `docs/08-test-plan.md`



\### Acceptance Criteria \& Test Cases



\- `docs/09-acceptance/toolshop.feature`

\- `docs/10-test-cases.csv`



\### Execution \& Defect Reports



\- `docs/11-execution-report.md`

\- `docs/12-defect-summary.md` (includes BUG-011 on TC-027: 201 vs 422)



\### Traceability \& Test Summary



\- `docs/13-traceability.md` (46 P1 SRS IDs)

\- `docs/14-test-summary.md`



\## 5-Minute Demo Video



\- \*\*Video Link:\*\* https://youtu.be/ (Update with the actual video URL)

