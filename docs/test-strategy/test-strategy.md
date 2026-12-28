# Toolshop QA Test Strategy



## 1. Introduction



This document defines the overall testing approach for the Toolshop web application and REST API. The objective is to evaluate application functionality, usability, reliability, security, and data integrity through structured manual and automated testing.



## 2. Testing Objectives



\- Verify that application features work according to documented requirements.

\- Validate user workflows across Guest, Customer, New Customer, and Admin roles.

\- Identify functional defects and usability issues.

\- Validate REST API endpoints, request parameters, responses, and error handling.

\- Ensure consistency between UI operations and API data.

\- Maintain traceable test evidence and defect reports.



## 3. Scope of Testing



### In Scope



**Web Application**

\- Home page and navigation

\- Product catalogue and category filtering

\- Product search and sorting

\- Product details

\- Shopping cart operations

\- Customer registration and authentication

\- Customer profile and account management

\- Checkout and payment workflows

\- Favorites functionality

\- Admin product, order, and user management



**REST API**

\- Authentication and user management

\- Products and product specifications

\- Categories and brands

\- Shopping carts and favorites

\- Invoices and payment validation

\- Messages and reports

\- Request validation and error handling



### Out of Scope



\- Third-party payment provider internal systems

\- Production infrastructure and server administration

\- Real financial transactions

\- Performance testing at large production-scale traffic levels



## 4. Testing Types



| Testing Type | Purpose |

|---|---|

| Functional Testing | Verify application features and workflows |

| UI Testing | Check page elements, navigation, and interactions |

| API Testing | Validate endpoints, methods, responses, and payloads |

| Integration Testing | Verify interactions between application components |

| Negative Testing | Check invalid inputs and unexpected operations |

| Validation Testing | Verify required fields and input constraints |

| Regression Testing | Ensure changes do not break existing functionality |

| Compatibility Testing | Verify behavior in the current Chrome baseline and additional supported browsers when included in the test environment |

| Usability Testing | Identify confusing or inconsistent user interactions |



## 5. Test Approach



### Manual Testing



Manual exploratory testing will be performed using the Toolshop web application. User workflows will be explored under different roles, and screenshots will be maintained as evidence.



### API Testing



The official OpenAPI specification will be used to understand available endpoints, HTTP methods, parameters, request bodies, and response structures. Postman will support manual API exploration and validation. Playwright APIRequestContext will be used for automated API tests, consistent with ADR-001.



### Automation Testing



Selected high-priority UI workflows and API scenarios will be automated using Playwright with JavaScript. Playwright browser automation will cover repeatable UI workflows, while APIRequestContext will cover automated REST API validation. Automation will focus on repeatable and regression-prone functionality.



### Accessibility Testing

Selected UI workflows will be checked using axe-core to identify detectable accessibility issues. Automated accessibility checks supplement, but do not replace, manual accessibility evaluation.

### CI Execution

GitHub Actions will be used to run configured automated checks in CI when the workflow is available. Execution results must be recorded from actual workflow runs.

### AI-Assisted QA



AI tools will support requirements analysis, test scenario generation, test case review, exploratory testing ideas, and defect report refinement. Generated outputs will be reviewed against actual application behavior before acceptance.



## 6. Test Environment and Tools



| Component | Tool / Environment |

|---|---|

| Web Application | Toolshop |

| Buggy Application | Toolshop with Bugs |

| API Specification | OpenAPI JSON |

| Browser | Google Chrome |

| Operating System | Windows |

| Test Documentation | Markdown |

| Version Control | Git and GitHub |

| API Testing | Postman for manual exploration; Playwright APIRequestContext for automation |

| UI Automation | Playwright |
| Accessibility Testing | axe-core |
| CI/CD | GitHub Actions |

| Programming Language | JavaScript |

| AI Assistance | ChatGPT |



## 7. Test Data Strategy



\- Use provided Guest, Customer, and Admin accounts where available.

\- Create separate test accounts for registration scenarios.

\- Use valid and invalid product, cart, and user data.

\- Avoid using real payment information.

\- Maintain test data consistency across repeated test executions.

\- Do not expose credentials or sensitive information in public reports.

\- Store test credentials in environment variables or approved repository secrets; never commit credentials or .env files.



## 8. Entry Criteria



\- Application and API are accessible.

\- Requirements analysis is documented.

\- Feature inventory and API inventory are available.

\- Test environment and necessary accounts are ready.

\- Initial test scenarios are identified.



## 9. Exit Criteria



\- Planned test scenarios have been executed or their status documented.

\- Critical defects have been reported.

\- Test evidence is organized.

\- Actual execution results, including Pass, Fail, and Blocked statuses, are recorded without inventing or assuming outcomes.

\- API and UI test results are documented.

\- Outstanding issues and limitations are recorded.



## 10. Defect Management



Each identified defect should include:



\- Unique defect ID

\- Short descriptive title

\- Environment and user role

\- Preconditions

\- Steps to reproduce

\- Expected result

\- Actual result

\- Severity and priority

\- Screenshot or other supporting evidence



Defects will be categorized by severity:



\- Critical: Major functionality unavailable or severe impact.

\- High: Important functionality broken.

\- Medium: Feature works incorrectly with a workaround available.

\- Low: Minor UI or usability issue.



## 11. Risks and Mitigation



| Risk | Mitigation |

|---|---|

| Application availability issues | Record failures and retry later |

| Incomplete requirements | Review available documentation and UI behavior |

| Limited test time | Prioritize critical user workflows |

| Unstable test data | Maintain separate and reusable test data |

| False positives from AI-generated tests | Validate generated scenarios manually |

| Environment-specific defects | Record browser and environment details |



## 12. Deliverables



\- Requirements Analysis

\- Feature Inventory

\- API Inventory

\- QA Test Strategy

\- Test Plan

\- Test Scenarios and Test Cases

\- API Test Results

\- Automated Test Scripts

\- Defect Reports

\- Test Execution Summary



## 13. Approval



This strategy serves as the baseline testing approach for the Toolshop AI-Driven QA project. It may be updated as testing progresses and additional requirements or risks are identified.

