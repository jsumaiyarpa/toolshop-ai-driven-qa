# Toolshop QA Test Plan



## 1. Test Plan Overview



**Project:** Toolshop AI-Driven QA Project  

**Application:** https://practicesoftwaretesting.com/  

**Buggy Application:** https://with-bugs.practicesoftwaretesting.com/  

**API Base URL:** https://api.practicesoftwaretesting.com  

**Testing Type:** Web UI and REST API Testing



This test plan describes the test scope, approach, resources, test scenarios, execution process, and reporting activities for the Toolshop application.



## 2. Test Objectives



\- Verify major application workflows across different user roles.

\- Validate product browsing, searching, sorting, and cart operations.

\- Test customer registration, login, and account management.

\- Verify checkout and invoice-related workflows.

\- Validate administrative operations.

\- Test REST API endpoints and response handling.

\- Identify, document, and report defects with reproducible evidence.



## 3. Test Scope



### 3.1 Web UI Testing



| Module | Features to Test |

|---|---|

| Home | Navigation, homepage content, category access |

| Product Catalogue | Product listing, search, filtering, sorting |

| Product Details | Product information, price, availability, quantity |

| Shopping Cart | Add, update, remove products, cart calculations |

| Guest Checkout | Guest information, billing, payment workflow |

| Authentication | Registration, login, logout |

| Customer Account | Profile information and account operations |

| Favorites | Add and remove favorite products |

| Admin | Product, order, and user management |



### 3.2 API Testing



The REST API testing scope includes:



\- Authentication and user endpoints

\- Product endpoints

\- Category and brand endpoints

\- Cart endpoints

\- Favorites endpoints

\- Invoice endpoints

\- Payment validation endpoint

\- Message and report endpoints



## 4. User Roles and Test Coverage



| User Role | Planned Coverage |

|---|---|

| Guest | Browse products, search, sorting, cart, guest checkout |

| Customer | Login, profile, favorites, cart, checkout |

| New Customer | Registration, validation, login, account access |

| Admin | Administrative access and management functions |



## 5. Test Scenario Categories



### Functional Scenarios

\- Verify navigation between application pages.

\- Verify product catalogue loading.

\- Verify product search and sorting.

\- Verify product details.

\- Verify cart operations.

\- Verify registration and authentication.

\- Verify checkout workflows.

\- Verify administrative operations.



### Negative Scenarios

\- Submit empty required fields.

\- Enter invalid email formats.

\- Enter incorrect login credentials.

\- Attempt invalid quantity updates.

\- Submit invalid API request parameters.

\- Access protected resources without authorization.



### API Scenarios

\- Verify successful GET requests.

\- Verify successful POST, PUT, PATCH, and DELETE requests where supported.

\- Verify invalid request handling.

\- Verify response status codes and response structures.

\- Verify authentication and authorization behavior.

\- Verify data consistency after relevant operations.



## 6. Test Execution Environment



| Item | Configuration |

|---|---|

| Operating System | Windows |

| Browser | Google Chrome |

| Web Application | Toolshop |

| API | Toolshop REST API |

| API Documentation | OpenAPI JSON |

| Version Control | Git and GitHub |

| Test Documentation | Markdown |



## 7. Test Data



The following data categories will be used:



\- Existing Guest, Customer, and Admin accounts.

\- Newly registered customer accounts.

\- Valid and invalid login credentials.

\- Existing product records.

\- Valid and invalid cart quantities.

\- Valid and invalid API request payloads.



Sensitive credentials and real payment information will not be included in public test evidence.



## 8. Test Case Prioritization



| Priority | Description |

|---|---|

| P1 - High | Critical user workflows such as login, cart, checkout, and core admin operations |

| P2 - Medium | Product search, sorting, favorites, and profile management |

| P3 - Low | Minor UI behavior and non-critical usability checks |



## 9. Test Execution Process



1\. Review requirements and feature inventory.

2\. Identify test scenarios for each module.

3\. Prepare test cases and test data.

4\. Execute manual UI tests.

5\. Execute API tests.

6\. Perform selected automation tests.

7\. Record actual results and attach evidence.

8\. Report and classify defects.

9\. Re-test fixes when available.

10\. Prepare the final test execution summary.



## 10. Defect Reporting



Each defect report will include:



\- Defect ID

\- Title

\- Module

\- Environment and user role

\- Preconditions

\- Reproduction steps

\- Expected result

\- Actual result

\- Severity

\- Priority

\- Screenshot or supporting evidence



## 11. Test Deliverables



\- Requirements Analysis

\- Feature Inventory

\- API Inventory

\- QA Test Strategy

\- QA Test Plan

\- Test Scenarios

\- Detailed Test Cases

\- API Test Results

\- Automation Scripts

\- Defect Reports

\- Final Test Execution Report



## 12. Assumptions and Constraints



\- The application and API remain accessible during testing.

\- Provided user accounts are available for their intended roles.

\- Testing is performed within the available project timeline.

\- Some external integrations may not be fully testable.

\- Only selected workflows may be automated within the project scope.

\- Actual application behavior will be used as the basis for defect identification.



## 13. Test Completion Criteria



Testing will be considered complete when planned test cases have been executed or their status documented, identified defects have been recorded, supporting evidence has been organized, and the final test summary has been prepared.


