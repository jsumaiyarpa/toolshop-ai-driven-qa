import csv
import re
from pathlib import Path

OUTPUT = Path("docs/10-test-cases-generated.csv")
OUTPUT.parent.mkdir(parents=True, exist_ok=True)

columns = [
    "Test Case ID",
    "SRS ID",
    "Test Title",
    "Preconditions",
    "Test Steps",
    "Test Data",
    "Expected Result",
    "Priority",
    "Test Type",
]

cases = []

def add(srs, title, pre, steps, data, expected, priority, technique):
    cases.append({
        "Test Case ID": f"TC-{len(cases) + 1:03}",
        "SRS ID": srs,
        "Test Title": title,
        "Preconditions": pre,
        "Test Steps": steps,
        "Test Data": data,
        "Expected Result": expected,
        "Priority": priority,
        "Test Type": technique,
    })

# 1. Home page, navigation and catalogue
add("FR-01", "Load the public home page", "Application is accessible.", "1. Open the application URL.", "Public application URL", "The home page loads and displays its documented main sections.", "P1", "EP - Positive")
add("FR-01", "Handle an unavailable home page", "Application URL is known.", "1. Open the application while the server is unavailable.", "Simulated unavailable server", "A controlled error or unavailable state is displayed; no misleading successful page is shown. [VERIFY]", "P2", "EP - Negative")
add("FR-02", "Navigate through the main navigation", "Home page is loaded.", "1. Select each documented main navigation item individually.", "Each visible navigation item", "Each item opens its corresponding destination. [VERIFY destinations against the live UI]", "P1", "State Transition")
add("FR-03", "Search using a matching product keyword", "Home page is loaded and matching products exist.", "1. Enter a known product keyword. 2. Submit the search.", "Keyword: hammer", "Results relevant to the keyword are displayed.", "P1", "EP - Positive")
add("FR-03", "Search using an unmatched keyword", "Home page is loaded.", "1. Enter a keyword that does not match a product. 2. Submit.", "Keyword: zz-no-product-999", "No matching products are shown and the application handles the empty result state. [VERIFY exact message]", "P2", "EP - Negative")
add("FR-03", "Submit an empty home-page search", "Home page is loaded.", "1. Leave the search field empty. 2. Submit the search.", "Empty search value", "The application handles the empty query according to its defined behavior. [VERIFY]", "P2", "EP - Boundary")
add("FR-04", "Display the product catalogue", "Application is accessible.", "1. Open the product catalogue.", "Catalogue page", "The catalogue displays product entries and their available product information.", "P1", "EP - Positive")
add("FR-05", "Search the catalogue with a matching keyword", "Catalogue is loaded and matching products exist.", "1. Enter a known product keyword. 2. Submit.", "Keyword: screwdriver", "Matching catalogue products are displayed.", "P1", "EP - Positive")
add("FR-06", "Apply a documented product filter", "Catalogue contains products with filterable attributes.", "1. Select one available filter. 2. Apply it.", "One available category or brand", "Displayed products satisfy the selected filter. [VERIFY available filter options]", "P2", "Decision Table")
add("FR-07", "Sort the product catalogue", "Catalogue contains multiple products.", "1. Select each documented sort option individually.", "Available sort options", "Products are ordered according to the selected option. [VERIFY supported options and direction]", "P2", "EP - Positive")
add("FR-10", "Open a product details page", "A product is visible in the catalogue.", "1. Select a product.", "Existing product", "The product details page displays information corresponding to the selected product.", "P1", "State Transition")
add("FR-40", "Display product availability", "A product with known availability information exists.", "1. Open its details page.", "Product with availability information", "Availability information is displayed consistently with the product data.", "P2", "EP - Positive")

# 2. Registration and validation
add("FR-16", "Display the customer registration form", "Application is accessible.", "1. Open customer registration.", "Registration page", "The registration form and its documented fields are displayed.", "P1", "EP - Positive")
add("FR-17", "Register with valid customer information", "A unique test email address is available.", "1. Open registration. 2. Enter valid required values. 3. Submit.", "First name: Test; last name: User; unique test email; valid test password", "Registration succeeds according to the documented application flow. [VERIFY exact confirmation behavior]", "P1", "EP - Positive")
add("FR-17", "Attempt registration with an existing email", "An account already exists for the test email.", "1. Open registration. 2. Enter otherwise valid details with the existing email. 3. Submit.", "Existing test email and valid remaining fields", "A duplicate account is not silently created; the application reports or handles the conflict. [VERIFY exact response]", "P1", "EP - Negative")
add("FR-18", "Submit registration without first name", "Registration form is open.", "1. Leave first name empty. 2. Fill other required fields validly. 3. Submit.", "first_name: empty; other required fields valid", "Registration is rejected or blocked because first name is required.", "P1", "EP - Negative")
add("FR-18", "Submit registration without last name", "Registration form is open.", "1. Leave last name empty. 2. Fill other required fields validly. 3. Submit.", "last_name: empty; other required fields valid", "Registration is rejected or blocked because last name is required.", "P1", "EP - Negative")
add("FR-18", "Submit registration without email", "Registration form is open.", "1. Leave email empty. 2. Fill other required fields validly. 3. Submit.", "email: empty", "Registration is rejected or blocked because email is required.", "P1", "EP - Negative")
add("FR-18", "Submit registration without password", "Registration form is open.", "1. Leave password empty. 2. Fill other required fields validly. 3. Submit.", "password: empty", "Registration is rejected or blocked because password is required.", "P1", "EP - Negative")
add("FR-18", "Reject an invalid email format during registration", "Registration form is open.", "1. Enter an invalid email. 2. Complete other required fields. 3. Submit.", "Email: test.invalid.email", "The invalid email is rejected. [VERIFY exact validation message]", "P1", "EP - Negative")
add("FR-18", "Test registration field minimum-length boundary", "Registration form is open.", "1. Enter a value at the documented minimum length. 2. Submit with other valid values.", "Field value at documented minimum length", "Acceptance or rejection matches the actual documented limit. [VERIFY OQ-02; do not assume a limit]", "P2", "BVA")
add("FR-18", "Test registration field below minimum-length boundary", "Registration form is open.", "1. Enter a value one character below the documented minimum. 2. Submit.", "Field value: minimum minus one character", "The result matches the verified minimum-length rule. [VERIFY OQ-02]", "P2", "BVA")
add("FR-18", "Test registration field maximum-length boundary", "Registration form is open.", "1. Enter a value at the documented maximum length. 2. Submit.", "Field value at documented maximum length", "Acceptance or rejection matches the verified maximum-length rule. [VERIFY OQ-02]", "P2", "BVA")
add("FR-18", "Test registration field above maximum-length boundary", "Registration form is open.", "1. Enter a value one character above the documented maximum. 2. Submit.", "Field value: maximum plus one character", "The result matches the verified maximum-length rule. [VERIFY OQ-02]", "P2", "BVA")
add("API-01", "Register through the customer registration API", "API is reachable; unique test email is available.", "1. Send POST /users/register with all required fields. 2. Inspect response.", "first_name, last_name, email, password with synthetic values", "The API processes a valid registration and returns the documented response. [VERIFY exact status and response schema]", "P1", "EP - Positive")
add("API-01", "Reject API registration with a missing required field", "API is reachable.", "1. Send POST /users/register with first_name omitted and other required fields valid. 2. Inspect response.", "Missing first_name", "The API rejects the incomplete request. [VERIFY exact error structure under OQ-12]", "P1", "EP - Negative")
add("API-01", "Reject API registration with malformed email", "API is reachable.", "1. Send POST /users/register with malformed email and other required fields valid. 2. Inspect response.", "email: invalid-email", "The API rejects invalid email data. [VERIFY exact error structure under OQ-12]", "P1", "EP - Negative")

# 3. Authentication and customer profile
add("FR-19", "Display the customer login form", "Application is accessible.", "1. Open customer login.", "Login page", "The login form displays its documented fields.", "P1", "EP - Positive")
add("FR-20", "Log in with valid customer credentials", "A valid test customer account exists.", "1. Open login. 2. Enter valid credentials. 3. Submit.", "Valid synthetic test email and password", "The customer is authenticated and reaches the expected authenticated state.", "P1", "EP - Positive")
add("FR-20", "Reject an incorrect customer password", "A valid test customer account exists.", "1. Enter the account email and an incorrect password. 2. Submit.", "Valid test email; incorrect password", "Authentication is denied and no authenticated customer session is created.", "P1", "EP - Negative")
add("FR-20", "Reject login with an empty email", "Login form is open.", "1. Leave email empty. 2. Enter a password. 3. Submit.", "email: empty", "Login is blocked or rejected because email is required. [VERIFY exact behavior]", "P1", "EP - Negative")
add("API-02", "Authenticate through the login API", "API is reachable; valid test account exists.", "1. Send POST /users/login with valid email and password. 2. Inspect response.", "Valid synthetic credentials", "The response follows the documented login response and token structure.", "P1", "EP - Positive")
add("API-02", "Reject API login with invalid credentials", "API is reachable.", "1. Send POST /users/login with an incorrect password. 2. Inspect response.", "Valid test email; incorrect password", "The API denies authentication. [VERIFY exact status and error body]", "P1", "EP - Negative")
add("API-03", "Retrieve the authenticated customer", "A valid authenticated session or token exists.", "1. Send GET /users/me with the valid authentication token. 2. Inspect response.", "Valid test token", "The API returns the authenticated customer's documented UserResponse data.", "P1", "EP - Positive")
add("API-03", "Reject retrieval without authentication", "API is reachable; no token is supplied.", "1. Send GET /users/me without an authorization token. 2. Inspect response.", "No authorization header", "The API returns the documented unauthenticated response (401).", "P1", "EP - Negative")
add("FR-21", "Log out an authenticated customer", "Customer is logged in.", "1. Select logout. 2. Attempt to open an authenticated page.", "Authenticated test session", "The session is ended and protected customer content is no longer accessible without re-authentication.", "P1", "State Transition")
add("FR-23", "Access the customer profile while authenticated", "Customer is logged in.", "1. Open the customer profile.", "Authenticated test account", "The profile displays information belonging to the logged-in customer.", "P1", "EP - Positive")
add("FR-24", "Update customer profile with valid data", "Customer is logged in.", "1. Open profile editing. 2. Change an editable field to valid test data. 3. Save. 4. Reopen profile.", "Updated non-sensitive test address", "The saved profile displays the updated value.", "P2", "State Transition")
add("FR-25", "Reject invalid profile email format", "Customer is logged in and profile editing is available.", "1. Enter a malformed email if editable. 2. Save.", "Email: invalid-email", "Invalid profile information is rejected. [VERIFY exact validation rules]", "P2", "EP - Negative")

# 4. Cart behavior and API
add("FR-08", "Add an available product to the cart", "A product is available in the catalogue.", "1. Select an available product. 2. Add it to the cart.", "Available product", "The selected product is added to the cart and can be viewed there.", "P1", "State Transition")
add("FR-08", "Attempt to add an out-of-stock product", "An out-of-stock product is available for testing.", "1. Open the out-of-stock product. 2. Attempt to add it to the cart.", "Product with in_stock=false", "The application handles the attempt according to its stock policy. [VERIFY OQ-05]", "P1", "Decision Table")
add("FR-11", "View a cart containing a product", "A product has been added to the cart.", "1. Open the shopping cart.", "Cart containing one test product", "The cart displays the added product and available cart information.", "P1", "EP - Positive")
add("FR-12", "Update cart quantity to a valid value", "Cart contains a product.", "1. Change the product quantity to a valid positive value. 2. Update the cart.", "Quantity: 2", "The cart reflects the updated quantity and recalculated values.", "P1", "EP - Positive")
add("FR-12", "Set cart quantity to zero", "Cart contains a product.", "1. Change quantity to zero. 2. Submit the update.", "Quantity: 0", "The application follows its verified zero-quantity rule. [VERIFY OQ-04]", "P1", "BVA")
add("FR-12", "Set cart quantity to a negative value", "Cart contains a product.", "1. Attempt to set quantity to a negative number. 2. Submit.", "Quantity: -1", "The negative quantity is rejected or handled according to the verified rule. [VERIFY OQ-04]", "P1", "EP - Negative")
add("FR-12", "Test cart quantity at the minimum boundary", "Cart contains a product; minimum quantity rule has been verified.", "1. Set quantity to the verified minimum. 2. Update.", "Verified minimum quantity", "The result matches the verified minimum quantity rule. [VERIFY OQ-04]", "P2", "BVA")
add("FR-12", "Test cart quantity below the minimum boundary", "Cart contains a product; minimum quantity rule has been verified.", "1. Set quantity one below the verified minimum. 2. Update.", "Minimum minus one", "The result matches the verified minimum quantity rule. [VERIFY OQ-04]", "P2", "BVA")
add("FR-12", "Test cart quantity at the maximum boundary", "Cart contains a product; maximum quantity rule has been verified.", "1. Set quantity to the verified maximum. 2. Update.", "Verified maximum quantity", "The result matches the verified maximum quantity rule. [VERIFY OQ-04]", "P2", "BVA")
add("FR-12", "Test cart quantity above the maximum boundary", "Cart contains a product; maximum quantity rule has been verified.", "1. Set quantity one above the verified maximum. 2. Update.", "Maximum plus one", "The result matches the verified maximum quantity rule. [VERIFY OQ-04]", "P2", "BVA")
add("FR-13", "Remove one product from the cart", "Cart contains at least one product.", "1. Remove one product. 2. Reopen or refresh the cart.", "One selected cart product", "The removed product is no longer present in the cart.", "P1", "State Transition")
add("FR-14", "Continue shopping from the cart", "Cart page is open.", "1. Select the continue-shopping action.", "Cart page", "The application returns to the appropriate shopping or catalogue view.", "P2", "State Transition")
add("FR-15", "Attempt checkout with an empty cart", "Cart is empty.", "1. Open the cart. 2. Attempt to proceed to checkout.", "Empty cart", "The application follows its defined empty-cart checkout behavior. [VERIFY]", "P1", "Decision Table")
add("API-07", "Create a cart through the API", "API is reachable.", "1. Send POST /carts. 2. Inspect response.", "No request body unless the contract specifies otherwise", "The API creates a cart and returns the documented CartResponse.", "P1", "EP - Positive")
add("API-07", "Add a product to a cart through the API", "A valid cart and product ID exist.", "1. Send POST /carts/{id} with product_id and quantity. 2. Inspect response.", "Valid product_id; quantity: 1", "The API processes the cart-item addition according to its documented contract. [VERIFY response details]", "P1", "EP - Positive")
add("API-07", "Reject adding a cart item with an invalid product ID", "A valid cart exists.", "1. Send POST /carts/{id} with an invalid product_id. 2. Inspect response.", "Nonexistent product ID; quantity: 1", "The API rejects or handles the invalid product reference without corrupting cart data. [VERIFY exact response]", "P1", "EP - Negative")
add("API-07", "Retrieve a cart through the API", "A valid cart exists.", "1. Send GET /carts/{cartId}. 2. Inspect response.", "Existing cart ID", "The API returns the documented CartResponse.", "P1", "EP - Positive")
add("API-07", "Update a cart-item quantity through the API", "A cart contains the selected product.", "1. Send PUT /carts/{cartId}/product/quantity with product_id and quantity. 2. Inspect response.", "Existing product_id; quantity: 2", "The cart quantity is updated according to the API contract. [VERIFY response details]", "P1", "State Transition")
add("API-07", "Remove a product from a cart through the API", "A cart contains the selected product.", "1. Send DELETE /carts/{cartId}/product/{productId}. 2. Retrieve the cart.", "Existing cart ID and product ID", "The selected product is removed from the cart.", "P1", "State Transition")
add("API-07", "Delete a cart through the API", "A test cart exists.", "1. Send DELETE /carts/{cartId}. 2. Attempt to retrieve the cart.", "Existing test cart ID", "The cart is deleted or made unavailable according to the documented contract. [VERIFY exact response]", "P2", "State Transition")

# 5. Favourites
add("FR-09", "Add a product to favourites as an authenticated customer", "Customer is logged in; product exists.", "1. Select the product's favourite action.", "Existing product", "The product is added to the customer's favourites.", "P2", "State Transition")
add("FR-09", "Attempt to add a favourite as a guest", "User is not logged in; product exists.", "1. Select the favourite action.", "Guest session; existing product", "The application follows its guest-favourite policy. [VERIFY OQ-03]", "P2", "Decision Table")
add("FR-26", "View the authenticated customer's favourites", "Customer is logged in and has a favourite product.", "1. Open the favourites page.", "Customer with one saved favourite", "The saved product is displayed in the favourites list.", "P2", "EP - Positive")
add("FR-27", "Remove a product from favourites", "Customer is logged in and has a favourite product.", "1. Open favourites. 2. Remove the selected product. 3. Refresh the list.", "One saved favourite", "The removed product no longer appears in the favourites list.", "P2", "State Transition")
add("API-08", "Create a favourite through the API", "API is reachable; valid authenticated user and product exist.", "1. Send POST /favorites with product_id. 2. Inspect response.", "Existing product_id; valid test token", "The API creates the favourite and returns the documented FavoriteResponse.", "P2", "EP - Positive")
add("API-08", "Reject favourite creation without authentication", "API is reachable; no token is supplied.", "1. Send POST /favorites without authorization. 2. Inspect response.", "Existing product_id; no token", "The API denies the unauthenticated request. [VERIFY exact status and error structure]", "P1", "EP - Negative")

# 6. Checkout, billing, payment and invoice
add("FR-28", "Display the checkout process", "Cart contains a product.", "1. Proceed from the cart to checkout.", "Cart with one available product", "The checkout process displays its documented stages or fields.", "P1", "State Transition")
add("FR-29", "Submit valid billing information", "Checkout is open and contains a valid cart.", "1. Complete all required billing fields. 2. Continue.", "Valid synthetic street, city, state, country and postal code", "Billing information is accepted and the checkout can proceed.", "P1", "EP - Positive")
add("FR-29", "Submit billing information with missing street", "Checkout is open.", "1. Leave billing street empty. 2. Complete other required billing fields. 3. Submit.", "billing_street: empty", "The incomplete billing information is rejected. [VERIFY exact UI message under OQ-07]", "P1", "EP - Negative")
add("FR-29", "Submit billing information with missing city", "Checkout is open.", "1. Leave billing city empty. 2. Complete other required fields. 3. Submit.", "billing_city: empty", "The incomplete billing information is rejected. [VERIFY OQ-07]", "P1", "EP - Negative")
add("FR-29", "Submit billing information with missing country", "Checkout is open.", "1. Leave billing country empty. 2. Complete other required fields. 3. Submit.", "billing_country: empty", "The incomplete billing information is rejected. [VERIFY OQ-07]", "P1", "EP - Negative")
add("FR-29", "Submit billing information with missing postal code", "Checkout is open.", "1. Leave billing postal code empty. 2. Complete other required fields. 3. Submit.", "billing_postal_code: empty", "The incomplete billing information is rejected. [VERIFY OQ-07]", "P1", "EP - Negative")
add("FR-30", "Select each documented payment method", "Checkout is open.", "1. Inspect available payment methods. 2. Select each available method individually.", "bank-transfer; cash-on-delivery; credit-card; buy-now-pay-later; gift-card", "Each documented supported method can be selected where enabled. [VERIFY live UI availability]", "P1", "EP - Positive")
add("FR-31", "Submit valid payment details for bank transfer", "Bank transfer is available in checkout.", "1. Select bank transfer. 2. Enter schema-compliant test details. 3. Submit.", "Synthetic BankTransferDetails values", "Payment information is processed according to the documented method contract. [VERIFY live behavior]", "P1", "Decision Table")
add("FR-31", "Submit valid payment details for cash on delivery", "Cash on delivery is available in checkout.", "1. Select cash on delivery. 2. Enter required schema-compliant details. 3. Submit.", "Synthetic CashOnDeliveryDetails values", "Payment information is processed according to the documented method contract. [VERIFY live behavior]", "P1", "Decision Table")
add("FR-31", "Submit valid payment details for credit card", "Credit card is available in checkout.", "1. Select credit card. 2. Use approved synthetic test details. 3. Submit.", "Synthetic CreditCardDetails values; no real card data", "Payment information is validated according to the documented contract. [VERIFY live behavior]", "P1", "Decision Table")
add("FR-31", "Submit valid payment details for buy now pay later", "Buy now pay later is available in checkout.", "1. Select buy now pay later. 2. Enter schema-compliant test details. 3. Submit.", "Synthetic BuyNowPayLaterDetails values", "Payment information is processed according to the documented method contract. [VERIFY live behavior]", "P2", "Decision Table")
add("FR-31", "Submit valid payment details for gift card", "Gift card is available in checkout.", "1. Select gift card. 2. Enter schema-compliant test details. 3. Submit.", "Synthetic GiftCardDetails values", "Payment information is processed according to the documented method contract. [VERIFY live behavior]", "P2", "Decision Table")
add("FR-31", "Submit payment with missing method-specific details", "A payment method is selected.", "1. Leave a required method-specific detail empty. 2. Submit.", "Payment method with an omitted required detail", "The request is rejected or handled according to the payment schema. [VERIFY required details under OQ-06]", "P1", "EP - Negative")
add("FR-31", "Submit payment with details for a different method", "Checkout is open and at least two methods are supported.", "1. Select one method. 2. Supply details belonging to another method. 3. Submit.", "Method A with Method B details", "The application validates payment details against the selected method. [VERIFY OQ-06]", "P2", "Decision Table")
add("FR-32", "Complete guest checkout with valid guest identity", "Guest has a valid cart and checkout is available.", "1. Enter guest email, first name and last name. 2. Complete required billing and payment details. 3. Submit.", "Synthetic guest_email, guest_first_name, guest_last_name and valid checkout data", "Guest checkout follows the documented invoice flow. [VERIFY exact completion behavior]", "P1", "EP - Positive")
add("FR-32", "Attempt guest checkout without guest email", "Guest checkout is available.", "1. Omit guest_email. 2. Complete other required data. 3. Submit.", "guest_email: omitted", "The API or UI rejects the incomplete guest identity. [VERIFY exact error structure]", "P1", "EP - Negative")
add("FR-32", "Attempt guest checkout without guest first name", "Guest checkout is available.", "1. Omit guest_first_name. 2. Complete other required data. 3. Submit.", "guest_first_name: omitted", "The API or UI rejects the incomplete guest identity. [VERIFY exact error structure]", "P1", "EP - Negative")
add("FR-32", "Attempt guest checkout without guest last name", "Guest checkout is available.", "1. Omit guest_last_name. 2. Complete other required data. 3. Submit.", "guest_last_name: omitted", "The API or UI rejects the incomplete guest identity. [VERIFY exact error structure]", "P1", "EP - Negative")
add("FR-33", "Display checkout completion after successful checkout", "A valid checkout has completed successfully.", "1. Complete the checkout. 2. Inspect the completion page.", "Successful test checkout", "The completion state is displayed only after successful checkout.", "P1", "State Transition")
add("FR-33", "Do not display successful completion after failed checkout", "A checkout attempt can be made with invalid test data.", "1. Submit invalid checkout data. 2. Inspect the resulting page.", "Invalid payment or billing test data", "The application does not show a successful completion state for a failed checkout.", "P1", "State Transition")
add("API-09", "Create a guest invoice with required fields", "API is reachable; valid cart exists.", "1. Send POST /invoices/guest with required billing, payment, cart and guest identity fields. 2. Inspect response.", "All documented InvoiceRequest fields plus guest_email, guest_first_name and guest_last_name", "The API processes the request according to the documented invoice contract. [VERIFY exact response]", "P1", "EP - Positive")
add("API-09", "Reject guest invoice with missing cart ID", "API is reachable.", "1. Send POST /invoices/guest omitting cart_id. 2. Inspect response.", "cart_id: omitted; other required fields valid", "The API rejects the incomplete request. [VERIFY exact error structure under OQ-12]", "P1", "EP - Negative")
add("API-10", "Validate each documented payment method through the API", "API is reachable.", "1. Submit POST /payment/check separately for each documented payment method with its matching schema.", "Five documented methods and corresponding synthetic detail objects", "Each method is validated against its corresponding payment details schema. [VERIFY exact outcomes under OQ-06]", "P1", "Decision Table")
add("API-10", "Reject an unsupported payment method", "API is reachable.", "1. Send POST /payment/check with an unsupported method. 2. Inspect response.", "payment_method: unsupported-method", "The API rejects the unsupported method. [VERIFY exact error structure]", "P1", "EP - Negative")

# 7. Administration and authorization
add("FR-34", "Authenticate with valid administrator credentials", "A designated administrator test account exists.", "1. Open admin login. 2. Enter valid administrator credentials. 3. Submit.", "Synthetic administrator test credentials", "The administrator is authenticated and reaches the authorized admin state.", "P1", "EP - Positive")
add("FR-34", "Reject invalid administrator credentials", "Admin login is accessible.", "1. Enter an incorrect password for the test admin account. 2. Submit.", "Admin test email; incorrect password", "Administrator authentication is denied.", "P1", "EP - Negative")
add("FR-35", "Access the admin dashboard as administrator", "Administrator is authenticated.", "1. Open the admin dashboard.", "Administrator session", "The authorized admin dashboard is displayed.", "P1", "EP - Positive")
add("FR-35", "Attempt admin dashboard access as customer", "A customer is authenticated without admin privileges.", "1. Navigate directly to the admin dashboard URL.", "Customer session", "Access is denied or restricted according to verified role permissions. [VERIFY OQ-08]", "P1", "Decision Table")
add("FR-36", "Create a product as administrator", "Administrator is authenticated and product creation is available.", "1. Open product management. 2. Submit a valid ProductRequest. 3. Inspect result.", "Synthetic product name, description, price and valid related IDs", "The product is created according to the documented product-management contract. [VERIFY available actions under OQ-09]", "P1", "State Transition")
add("FR-36", "Reject product creation with missing required data", "Administrator is authenticated.", "1. Submit product creation data with required name omitted. 2. Inspect result.", "ProductRequest with name omitted", "The request is rejected or handled according to the schema. [VERIFY required fields and error structure]", "P2", "EP - Negative")
add("FR-37", "Access order management as administrator", "Administrator is authenticated and order management is available.", "1. Open the admin order-management section.", "Administrator session", "Only supported order-management actions are displayed. [VERIFY OQ-09]", "P2", "EP - Positive")
add("FR-38", "Access user management as administrator", "Administrator is authenticated and user management is available.", "1. Open the admin user-management section.", "Administrator session", "Only supported user-management actions are displayed. [VERIFY OQ-09]", "P2", "EP - Positive")
add("FR-39", "Attempt an admin activity as a non-admin customer", "A customer is authenticated without admin privileges.", "1. Attempt a documented admin shopping or checkout management action.", "Customer session", "The action is denied unless explicitly permitted by the verified role policy. [VERIFY OQ-08]", "P1", "Decision Table")

# 8. Product API, security, consistency and non-functional requirements
add("API-04", "Retrieve the product list through the API", "API is reachable.", "1. Send GET /products. 2. Inspect response.", "Default request", "The API returns a product collection conforming to ProductResponse and documented pagination.", "P1", "EP - Positive")
add("API-04", "Retrieve products using a page parameter", "API is reachable and multiple pages of products exist.", "1. Send GET /products with a valid page parameter. 2. Inspect response.", "page: 1", "The API returns the requested page according to the documented pagination contract.", "P2", "EP - Positive")
add("API-05", "Filter products by brand", "API is reachable; a valid brand exists.", "1. Send GET /products with by_brand. 2. Inspect returned products.", "Valid by_brand value", "Returned products satisfy the specified brand filter.", "P2", "EP - Positive")
add("API-05", "Filter products by category", "API is reachable; a valid category exists.", "1. Send GET /products with by_category. 2. Inspect returned products.", "Valid by_category value", "Returned products satisfy the specified category filter.", "P2", "EP - Positive")
add("API-06", "Search products through the API", "API is reachable and matching products exist.", "1. Send GET /products/search with q. 2. Inspect response.", "q: hammer", "The API returns matching products using the documented paginated response.", "P1", "EP - Positive")
add("API-06", "Search products with an empty query", "API is reachable.", "1. Send GET /products/search with an empty q value. 2. Inspect response.", "q: empty", "The API handles the empty query according to its contract. [VERIFY exact status and error structure]", "P2", "EP - Boundary")
add("API-11", "Retrieve a product by valid product ID", "API is reachable; product ID exists.", "1. Send GET /products/{productId} using an existing ID. 2. Inspect response.", "Existing product ID", "The API returns the corresponding ProductResponse.", "P1", "EP - Positive")
add("API-11", "Retrieve a product using an invalid ID", "API is reachable.", "1. Send GET /products/{productId} using a nonexistent ID. 2. Inspect response.", "Nonexistent product ID", "The API returns a controlled not-found or documented error response. [VERIFY exact status and body]", "P2", "EP - Negative")
add("API-12", "Update a product using the product API", "API is reachable; authorized admin token and existing product exist.", "1. Send PUT /products/{productId} with valid update data. 2. Retrieve the product.", "Existing product ID and valid ProductRequest data", "The product is updated according to the documented contract.", "P1", "State Transition")
add("API-12", "Reject product update without administrator authorization", "API is reachable; no admin token is supplied.", "1. Send PUT /products/{productId} with valid test data and no admin authorization. 2. Inspect response.", "Existing product ID; no admin token", "The API denies unauthorized product modification. [VERIFY exact authorization response]", "P1", "Decision Table")
add("API-12", "Delete a test product through the API", "API is reachable; authorized admin token and disposable test product exist.", "1. Send DELETE /products/{productId}. 2. Retrieve the product.", "Disposable test product ID", "The product is deleted or made unavailable according to the documented contract. [VERIFY exact response]", "P2", "State Transition")
add("NFR-01", "Measure home-page load performance", "Performance test environment and measurement method are defined.", "1. Load the home page ten times under the agreed conditions. 2. Record each load time.", "10 page-load measurements", "Record measurements and compare against the approved threshold. Proposed 3-second target is [VERIFY OQ-11], not an approved criterion.", "P2", "EP - Non-functional")
add("NFR-02", "Measure API response time", "API test environment and measurement method are defined.", "1. Send 30 sequential requests to an agreed endpoint. 2. Record response times.", "30 sequential requests", "Record response-time distribution and compare against the approved threshold. Proposed 2-second/95% target is [VERIFY OQ-11].", "P2", "EP - Non-functional")
add("NFR-04", "Verify controlled handling of an API error", "API is reachable.", "1. Send a request with invalid input. 2. Inspect response body.", "Invalid request data", "The API returns a controlled error without exposing unnecessary internal implementation details.", "P1", "EP - Negative")
add("NFR-05", "Verify customer cannot access another customer's data", "Two separate customer test accounts exist.", "1. Authenticate as customer A. 2. Attempt to access customer B's protected data using customer A's session.", "Two synthetic customer accounts", "Customer A cannot access customer B's protected information. [VERIFY exact resource permissions]", "P1", "Decision Table")
add("NFR-06", "Verify sensitive values are not exposed in test logs", "A controlled test environment and approved logging access are available.", "1. Perform a test login and payment validation using synthetic values. 2. Inspect permitted logs and reports.", "Synthetic password, token and payment details", "Passwords, tokens and sensitive payment details are not exposed in logs or reports.", "P1", "EP - Security")
add("NFR-07", "Verify server-side required-field validation", "API is reachable.", "1. Submit a request omitting one required field. 2. Inspect response.", "One required field omitted", "Invalid input is rejected server-side; validation is not dependent only on the UI.", "P1", "EP - Negative")
add("NFR-08", "Verify form labels and validation feedback", "Registration or checkout form is accessible.", "1. Inspect visible field labels. 2. Submit invalid form data. 3. Inspect feedback.", "One invalid form submission", "Fields are identifiable and validation feedback is understandable. [VERIFY exact UI standard]", "P2", "EP - Usability")
add("NFR-09", "Check accessible names of interactive controls", "Accessibility testing tool is available.", "1. Run an accessibility scan on the home page and a form. 2. Inspect interactive controls.", "Home page and registration form", "Interactive controls expose accessible names. The automated accessibility scan reports zero critical or serious violations on the selected smoke-test pages.", "P2", "EP - Accessibility")
add("NFR-10", "Check supported browser compatibility", "Supported browser versions and test environment are confirmed.", "1. Open key workflows in Chromium, Firefox and WebKit. 2. Compare rendering and behavior.", "Chromium, Firefox, WebKit", "Key workflows behave consistently across the confirmed supported browsers. [VERIFY OQ-10]", "P2", "EP - Compatibility")
add("NFR-11", "Check desktop responsive layout", "Application is accessible.", "1. Set viewport to 1366x768. 2. Inspect home, catalogue and checkout.", "Viewport: 1366x768", "Content remains usable without unintended clipping or overlap. [VERIFY OQ-10]", "P2", "EP - Responsive")
add("NFR-11", "Check mobile responsive layout", "Application is accessible.", "1. Set viewport to 390x844. 2. Inspect home, catalogue and checkout.", "Viewport: 390x844", "Content adapts to the viewport and key actions remain usable. [VERIFY OQ-10]", "P2", "EP - Responsive")
add("NFR-12", "Verify cart total consistency after quantity update", "Cart contains a product with a known displayed unit price.", "1. Record unit price. 2. Update quantity. 3. Compare displayed subtotal and total.", "Known test product; quantity: 2", "Displayed totals are consistent with the product price, quantity and documented discount/tax rules.", "P1", "State Transition")
add("NFR-12", "Verify shopping data remains consistent after page refresh", "Customer has a cart or favourite saved using a supported persistence flow.", "1. Save a cart item or favourite. 2. Refresh the page. 3. Reopen the relevant section.", "One test cart item or favourite", "Saved shopping data remains consistent with the documented persistence behavior. [VERIFY guest/customer differences]", "P1", "State Transition")


# 9. Password recovery, product information and consistency
add("FR-22", "Open the forgotten-password flow", "Customer login page is accessible.", "1. Open the login page. 2. Select the forgotten-password option.", "Login page", "If password recovery is available, the application opens its documented recovery flow; otherwise, its unavailability is handled without a broken or misleading option.", "P2", "State Transition")
add("FR-22", "Submit a registered email for password recovery", "Password-recovery flow is available; a test customer account exists.", "1. Open password recovery. 2. Enter the registered test email. 3. Submit.", "Registered synthetic test email", "The application handles the recovery request according to its documented recovery process. Record the actual confirmation and email behavior.", "P2", "EP - Positive")
add("FR-41", "Verify product category information", "A product with an assigned category exists.", "1. Open the product details page. 2. Inspect its category information.", "Product with a known category", "The displayed category corresponds to the product's category data.", "P2", "EP - Positive")
add("FR-41", "Verify product brand information", "A product with an assigned brand exists.", "1. Open the product details page. 2. Inspect its brand information.", "Product with a known brand", "The displayed brand corresponds to the product's brand data.", "P2", "EP - Positive")
add("FR-42", "Verify cart quantity and total consistency after an update", "A customer account has a cart containing a product with a known unit price and quantity.", "1. Record the cart product, quantity and displayed total. 2. Update the product quantity. 3. Retrieve or reopen the cart. 4. Compare the updated quantity and total with the applicable cart data.", "One cart product; initial quantity and a different valid quantity", "The updated quantity is reflected consistently in the cart, and the calculated total corresponds to the applicable product price and quantity.", "P1", "State Transition")
add("NFR-03", "Verify failed operations are not reported as successful", "A stable test environment is available, with a supported operation that can safely be made to fail.", "1. Select a supported operation and prepare a controlled failure condition. 2. Execute the operation. 3. Observe the UI and API response. 4. Check whether the operation is incorrectly presented as successful.", "A controlled failure condition for the selected operation", "The failed operation is not reported as successful. The failure is observable and recorded; no incorrect success state is shown.", "P1", "State Transition - Non-functional")
add("FR-22", "Submit invalid recovery information", "The password-recovery interface is available.", "1. Open password recovery. 2. Submit invalid or malformed recovery information. 3. Observe the system response.", "Malformed synthetic email address", "Invalid or malformed recovery information does not produce a successful recovery confirmation. Record the actual system response.", "P2", "EP - Negative")
add("FR-41", "Verify handling of unavailable product category or brand information", "A product with missing or unavailable category or brand information can be identified in the test environment.", "1. Open the selected product details page. 2. Inspect the category and brand information. 3. Observe how unavailable information is presented.", "Product with unavailable category or brand information", "Missing or unavailable category and brand information is not incorrectly attributed to another product. Record the actual presentation.", "P2", "EP - Negative")

# Validate and write
valid_srs_ids = (
    {f"FR-{i:02}" for i in range(1, 43)}
    | {f"API-{i:02}" for i in range(1, 13)}
    | {f"NFR-{i:02}" for i in range(1, 13)}
)

ids = [row["Test Case ID"] for row in cases]
invalid_srs = sorted({row["SRS ID"] for row in cases} - valid_srs_ids)
duplicates = sorted({x for x in ids if ids.count(x) > 1})
techniques = {
    "EP": any("EP" in row["Test Type"] for row in cases),
    "BVA": any("BVA" in row["Test Type"] for row in cases),
    "Decision Table": any("Decision Table" in row["Test Type"] for row in cases),
    "State Transition": any("State Transition" in row["Test Type"] for row in cases),
}

if len(cases) < 80:
    raise SystemExit(f"ERROR: Only {len(cases)} test cases generated; minimum is 80.")
if invalid_srs:
    raise SystemExit(f"ERROR: Invalid SRS IDs: {invalid_srs}")
if duplicates:
    raise SystemExit(f"ERROR: Duplicate test case IDs: {duplicates}")
if not all(techniques.values()):
    raise SystemExit(f"ERROR: Missing test design techniques: {techniques}")

with OUTPUT.open("w", newline="", encoding="utf-8-sig") as file:
    writer = csv.DictWriter(file, fieldnames=columns, quoting=csv.QUOTE_MINIMAL)
    writer.writeheader()
    writer.writerows(cases)

print(f"Created: {OUTPUT}")
print(f"Total test cases: {len(cases)}")
print(f"CSV columns: {len(columns)}")
print(f"Unique test case IDs: {len(set(ids))}")
print(f"Valid SRS IDs: {len(cases) - sum(row['SRS ID'] not in valid_srs_ids for row in cases)}")
print(f"Techniques represented: {', '.join(k for k, v in techniques.items() if v)}")
print("Execution status: Not recorded; these are generated test cases, not executed tests.")

