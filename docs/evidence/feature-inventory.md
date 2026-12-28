# Toolshop Feature Inventory

## 1. Home Page

- URL: https://practicesoftwaretesting.com/
- User role: Guest
- Visible elements: Website header, navigation, search area and product listing.
- Fields: Product search field.
- Actions / buttons: Search, navigation and open product details.
- Messages: No specific notification or error documented in the captured evidence.
- Screenshot: `screenshots/guest/guest-home.png`
- Notes: Public landing page explored without authentication.

## 2. Product Catalog

- URL: https://practicesoftwaretesting.com/
- User role: Guest
- Visible elements: Product cards, product images, product names, prices and catalogue controls.
- Fields: Search field and available filter controls.
- Validation: Search and catalogue sorting controls were explored. Detailed input validation behavior was not verified.
- Actions / buttons: Search, sort products, add to cart, add to favourites and open product details.
- Messages: No specific notification or error documented in the captured evidence.
- Screenshots:
  - `screenshots/guest/guest-catalog-eco.png`
  - `screenshots/guest/guest-catalog-co2Sort.png`
  - `screenshots/guest/guest-catalog-letterSort.png`
  - `screenshots/guest/guest-catalog-priceSort.png`
  - `screenshots/guest/guest-catalog-add2Cart.png`
  - `screenshots/guest/guest-catalog-add2Fav.png`
- Notes: Catalogue sorting, product actions and navigation explored.

## 3. Product Details

- URL: https://practicesoftwaretesting.com/product/01MAY4XVX48CW51C9NQFDXZ8AX
- User role: Guest
- Visible elements: Product information, product image, product price, description, category and brand information.
- Fields: Quantity control with decrement (-), quantity value and increment (+) buttons.
- Validation: Quantity control is displayed with a default value of 1. Boundary and invalid quantity behavior were not verified.
- Actions / buttons: Add to cart and add to favourites.
- Messages: No specific notification or error documented in the captured evidence.
- Screenshot: `screenshots/guest/guest-catalog-productDetails.png`
- Notes: Product details page explored.

## 4. Shopping Cart

- URL: https://practicesoftwaretesting.com/checkout
- User role: Guest
- Visible elements: Cart items, product information, quantity, price, discount and total details.
- Fields: Product quantity input field.
- Validation: Cart quantity can be updated. The application displays a confirmation notification after a quantity update.
- Actions / buttons: Edit product quantity, remove product, continue shopping and proceed to checkout.
- Messages: "Product quantity updated." is displayed after updating the product quantity.
- Screenshots:
  - `screenshots/guest/guest-cart.png`
  - `screenshots/guest/guest-cart-edit.png`
  - `screenshots/guest/guest-cart-signin.png`
  - `screenshots/guest/guest-cart-guestSignin.png`
- Notes: Cart is the first step of the checkout flow. Cart, sign-in, billing address and payment are displayed within the same checkout route.

## 5. Guest Checkout

- URL: https://practicesoftwaretesting.com/checkout
- User role: Guest
- Visible elements: Checkout progress indicator, billing address, payment and order completion sections.
- Fields: Billing and payment form fields are displayed by the application. Exact field inventory requires verification against the screenshots.
- Validation: Required field and invalid input validation details were not fully documented.
- Actions / buttons: Continue checkout and complete order.
- Messages: Exact validation and order completion messages require verification against the captured evidence.
- Screenshots:
  - `screenshots/guest/guest-cart-billing.png`
  - `screenshots/guest/guest-cart-payment.png`
  - `screenshots/guest/guest-cart-done.png`
- Notes: Guest checkout flow explored. Checkout stages are displayed within the same checkout route.

## 6. Customer Authentication

- URL: https://practicesoftwaretesting.com/account
- User role: Default Customer / New Customer
- Visible elements: Login interface and authentication controls.
- Fields: Email and password.
- Validation: Required field and invalid credential validation details were not fully documented.
- Actions / buttons: Enter credentials and submit the login form.
- Messages: Exact authentication messages require verification against the captured evidence.
- Screenshots:
  - `screenshots/defaultCustomer/user-login.png`
  - `screenshots/defaultCustomer/user-loginSuccess.png`
  - `screenshots/newCustomer/newUser-login.png`
  - `screenshots/newCustomer/newUser-loginSuccess.png`
- Notes: Existing customer and newly registered customer login flows explored.

## 7. Customer Product and Cart Activities

- URL: https://practicesoftwaretesting.com/product/01MAY8BP2M795BEKT9EP1CY9FA
- User role: Default Customer / New Customer
- Visible elements: Product catalogue, product details, cart and favourites.
- Fields: Product quantity control and catalogue search field where displayed.
- Validation: Cart and favourites interactions were explored. Detailed boundary and invalid input behavior was not fully documented.
- Actions / buttons: Add to cart, add to favourites, update cart and remove cart items.
- Messages: Exact action notifications require verification against the captured evidence.
- Screenshots:
  - `screenshots/defaultCustomer/user-product-details.png`
  - `screenshots/defaultCustomer/user-product-add2Cart.png`
  - `screenshots/defaultCustomer/user-product-add2Cart_2.png`
  - `screenshots/defaultCustomer/user-product-add2Fav.png`
  - `screenshots/defaultCustomer/user-cart.png`
  - `screenshots/defaultCustomer/user-cart-remove.png`
  - `screenshots/newCustomer/newUser-product-add2Cart.png`
  - `screenshots/newCustomer/newUser-product-add2Fav.png`
  - `screenshots/newCustomer/newUser-cart-added.png`
  - `screenshots/newCustomer/newUser-cart-update.png`
  - `screenshots/newCustomer/newUser-fav.png`
- Notes: Customer shopping activities explored for existing and newly registered customer accounts.

## 8. Customer Checkout

- URL: https://practicesoftwaretesting.com/checkout
- User role: Default Customer / New Customer
- Visible elements: Cart, billing address, payment and order completion sections.
- Fields: Billing and payment form fields are displayed by the application. Exact field inventory requires verification.
- Validation: Checkout validation was explored. Detailed validation rules require further documentation.
- Actions / buttons: Update cart, continue checkout and complete order.
- Messages: Exact checkout messages require verification against the captured evidence.
- Screenshots:
  - `screenshots/defaultCustomer/user-cart-billing.png`
  - `screenshots/defaultCustomer/user-cart-payment.png`
  - `screenshots/defaultCustomer/user-cart-done.png`
  - `screenshots/newCustomer/newUser-cart-login.png`
  - `screenshots/newCustomer/newUser-cart-payment.png`
  - `screenshots/newCustomer/newUser-cart-done.png`
- Notes: Checkout behavior explored for existing and newly registered customer accounts.

## 9. Customer Profile Management

- URL: https://practicesoftwaretesting.com/account/profile
- User role: New Customer
- Visible elements: Customer profile information and account controls.
- Fields: Profile form fields are present; exact field names require verification against the screenshot.
- Validation: Profile update validation details were not fully documented.
- Actions / buttons: View and update profile information.
- Messages: Exact profile update messages were not documented.
- Screenshot:
  - `screenshots/newCustomer/newUser-profile-mgt.png`
- Notes: New customer profile management explored. Default customer profile evidence was not available in the collected screenshots.

## 10. Admin Login

- URL: https://practicesoftwaretesting.com/admin/dashboard
- User role: Default Admin
- Visible elements: Admin authentication interface.
- Fields: Email and password.
- Validation: Login validation details were not fully documented.
- Actions / buttons: Enter admin credentials and submit login form.
- Messages: Exact authentication messages require verification.
- Screenshots:
  - `screenshots/defaultAdmin/admin-login.png`
  - `screenshots/defaultAdmin/admin-loginSuccess.png`
- Notes: Admin authentication and successful login explored.

## 11. Admin Product Management

- URL: https://practicesoftwaretesting.com/admin/products
- User role: Default Admin
- Visible elements: Product management interface and product records.
- Fields: Product management form fields are displayed; exact field names require verification.
- Validation: Required field and invalid input validation details were not fully documented.
- Actions / buttons: Product management actions available in the admin interface.
- Messages: Exact success and error messages require verification.
- Screenshots:
  - `screenshots/defaultAdmin/admin-product-mgt.png`
  - `screenshots/defaultAdmin/admin-product-mgt_2.png`
- Notes: Admin product management interface explored.

## 12. Admin Order Management

- URL: https://practicesoftwaretesting.com/admin/orders
- User role: Default Admin
- Visible elements: Order management interface and order records.
- Fields: Order information and available filters.
- Validation: Order update validation details were not fully documented.
- Actions / buttons: View and manage orders using available controls.
- Messages: Exact order management notifications require verification.
- Screenshots:
  - `screenshots/defaultAdmin/admin-orders.png`
  - `screenshots/defaultAdmin/admin-order-mgt.png`
- Notes: Admin order management interface explored.

## 13. Admin User Management

- URL: https://practicesoftwaretesting.com/admin/users
- User role: Default Admin
- Visible elements: User management interface and user records.
- Fields: User information displayed in the management interface.
- Validation: User management validation details were not fully documented.
- Actions / buttons: View and manage user records using available controls.
- Messages: Exact user management notifications require verification.
- Screenshot: `screenshots/defaultAdmin/admin-user-mgt.png`
- Notes: Admin user management interface explored.

## 14. Admin Shopping Activities

- URL: https://practicesoftwaretesting.com/checkout
- User role: Default Admin
- Visible elements: Product catalogue, cart, billing and order completion sections.
- Fields: Product quantity and checkout form fields where displayed.
- Validation: Cart and checkout behavior explored; detailed validation rules require further verification.
- Actions / buttons: Sort and search products, add products to cart and favourites, update cart and proceed through checkout.
- Messages: Exact notifications require verification against the captured evidence.
- Screenshots:
  - `screenshots/defaultAdmin/admin-catalog-sort&search.png`
  - `screenshots/defaultAdmin/admin-catalog-Sort.png`
  - `screenshots/defaultAdmin/admin-catalog-add2Cart.png`
  - `screenshots/defaultAdmin/admin-catalog-add2Fav.png`
  - `screenshots/defaultAdmin/admin-cart-billing.png`
  - `screenshots/defaultAdmin/admin-cart-done.png`
- Notes: Admin shopping activities explored. Checkout URL is shared with other user roles.

---

## General Notes

- Application: Toolshop
- Main URL: https://practicesoftwaretesting.com/
- API Base URL: https://api.practicesoftwaretesting.com
- Roles explored: Guest, Default Customer, New Customer and Default Admin.
- Evidence directory: `docs/evidence/screenshots/`
- Screenshot references are relative to `docs/evidence/`.
- All field names, validation rules, messages and actions should reflect the actual observed application behavior.
- Unverified behavior must not be reported as successfully tested.
- Missing evidence must be identified rather than replaced with assumed application behavior.