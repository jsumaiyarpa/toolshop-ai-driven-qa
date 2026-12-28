\# Toolshop Feature Inventory



\## 1. Home Page

\- URL: https://practicesoftwaretesting.com/

\- User role: Guest

\- Visible elements: Website header, navigation, search area, product listing.

\- Fields: Product search field.

\- Actions / buttons: Search, navigation, open product details.

\- Messages: Record any displayed notification or error.

\- Screenshot: `screenshots/guest/guest-home.png`

\- Notes: Public landing page explored without authentication.



\## 2. Product Catalog

\- URL: https://practicesoftwaretesting.com/

\- User role: Guest

\- Visible elements: Product cards, product images, product names, prices, catalogue controls.

\- Fields: Search field and available filter controls.

\- Validation: Observe search and filter behavior.

\- Actions / buttons: Search, sort products, add to cart, add to favourites, open product details.

\- Messages: Record exact notifications displayed after actions.

\- Screenshots:

&#x20; - `screenshots/guest/guest-catalog-eco.png`

&#x20; - `screenshots/guest/guest-catalog-co2Sort.png`

&#x20; - `screenshots/guest/guest-catalog-letterSort.png`

&#x20; - `screenshots/guest/guest-catalog-priceSort.png`

&#x20; - `screenshots/guest/guest-catalog-add2Cart.png`

&#x20; - `screenshots/guest/guest-catalog-add2Fav.png`

\- Notes: Catalogue sorting, product actions and navigation explored.



\## 3. Product Details

\- URL: Record the actual product URL.

\- User role: Guest

\- Visible elements: Product information and product image.

\- Fields: Record any displayed product selection or quantity fields.

\- Validation: Observe required field behavior, if applicable.

\- Actions / buttons: Add to cart, add to favourites.

\- Messages: Record exact success or error messages.

\- Screenshot: `screenshots/guest/guest-catalog-productDetails.png`

\- Notes: Product details page explored.



\## 4. Shopping Cart

\- URL: Record the actual cart URL.

\- User role: Guest

\- Visible elements: Cart items, product information, quantity and price details.

\- Fields: Quantity field, if displayed.

\- Validation: Observe quantity and cart update behavior.

\- Actions / buttons: Edit cart, remove item, proceed to checkout, sign in.

\- Messages: Record exact cart and checkout notifications.

\- Screenshots:

&#x20; - `screenshots/guest/guest-cart.png`

&#x20; - `screenshots/guest/guest-cart-edit.png`

&#x20; - `screenshots/guest/guest-cart-signin.png`

&#x20; - `screenshots/guest/guest-cart-guestSignin.png`

\- Notes: Guest cart and checkout access explored.



\## 5. Guest Checkout

\- URL: Record the actual checkout URL.

\- User role: Guest

\- Visible elements: Billing, payment and order completion sections.

\- Fields: Billing and payment fields displayed by the application.

\- Validation: Observe required fields and invalid input behavior.

\- Actions / buttons: Continue checkout and complete order.

\- Messages: Record exact validation and completion messages.

\- Screenshots:

&#x20; - `screenshots/guest/guest-cart-billing.png`

&#x20; - `screenshots/guest/guest-cart-payment.png`

&#x20; - `screenshots/guest/guest-cart-done.png`

\- Notes: Guest checkout flow explored.



\## 6. Customer Authentication

\- URL: Record the actual login URL.

\- User role: Default Customer / New Customer

\- Visible elements: Login interface and authentication controls.

\- Fields: Email and password.

\- Validation: Observe required fields and invalid credentials behavior.

\- Actions / buttons: Login and submit authentication form.

\- Messages: Record exact authentication messages.

\- Screenshots:

&#x20; - `screenshots/defaultCustomer/user-login.png`

&#x20; - `screenshots/defaultCustomer/user-loginSuccess.png`

&#x20; - `screenshots/newCustomer/newUser-login.png`

&#x20; - `screenshots/newCustomer/newUser-loginSuccess.png`

\- Notes: Existing customer and newly registered customer login flows explored.



\## 7. Customer Product and Cart Activities

\- URL: Record the actual product and cart URLs.

\- User role: Default Customer / New Customer

\- Visible elements: Product catalogue, product details, cart and favourites.

\- Fields: Record displayed quantity or search fields.

\- Validation: Observe cart and favourites behavior.

\- Actions / buttons: Add to cart, add to favourites, update cart and remove cart items.

\- Messages: Record exact notifications.

\- Screenshots:

&#x20; - `screenshots/defaultCustomer/user-product-details.png`

&#x20; - `screenshots/defaultCustomer/user-product-add2Cart.png`

&#x20; - `screenshots/defaultCustomer/user-product-add2Cart\_2.png`

&#x20; - `screenshots/defaultCustomer/user-product-add2Fav.png`

&#x20; - `screenshots/defaultCustomer/user-cart.png`

&#x20; - `screenshots/defaultCustomer/user-cart-remove.png`

&#x20; - `screenshots/newCustomer/newUser-product-add2Cart.png`

&#x20; - `screenshots/newCustomer/newUser-product-add2Fav.png`

&#x20; - `screenshots/newCustomer/newUser-cart-added.png`

&#x20; - `screenshots/newCustomer/newUser-cart-update.png`

&#x20; - `screenshots/newCustomer/newUser-fav.png`

\- Notes: Customer shopping activities explored.



\## 8. Customer Checkout

\- URL: Record the actual checkout URL.

\- User role: Default Customer / New Customer

\- Visible elements: Cart, billing, payment and order completion sections.

\- Fields: Billing and payment fields displayed by the application.

\- Validation: Observe required fields and checkout validation.

\- Actions / buttons: Update cart, continue checkout and complete order.

\- Messages: Record exact checkout messages.

\- Screenshots:

&#x20; - `screenshots/defaultCustomer/user-cart-billing.png`

&#x20; - `screenshots/defaultCustomer/user-cart-payment.png`

&#x20; - `screenshots/defaultCustomer/user-cart-done.png`

&#x20; - `screenshots/newCustomer/newUser-cart-login.png`

&#x20; - `screenshots/newCustomer/newUser-cart-payment.png`

&#x20; - `screenshots/newCustomer/newUser-cart-done.png`

\- Notes: Checkout behavior explored for existing and new customer accounts.



\## 9. Customer Profile Management

\- URL: Record the actual profile URL.

\- User role: Default Customer / New Customer

\- Visible elements: Customer profile information and account controls.

\- Fields: Record the profile fields displayed.

\- Validation: Observe profile update validation.

\- Actions / buttons: View or update profile information.

\- Messages: Record exact update messages.

\- Screenshots:

&#x20; - `screenshots/newCustomer/newUser-profile-mgt.png`

\- Notes: New customer profile management explored. Add default customer evidence if available.



\## 10. Admin Login

\- URL: Record the actual login URL.

\- User role: Default Admin

\- Visible elements: Admin login interface.

\- Fields: Email and password.

\- Validation: Observe login validation.

\- Actions / buttons: Login.

\- Messages: Record exact authentication messages.

\- Screenshots:

&#x20; - `screenshots/defaultAdmin/admin-login.png`

&#x20; - `screenshots/defaultAdmin/admin-loginSuccess.png`

\- Notes: Admin authentication and successful login explored.



\## 11. Admin Product Management

\- URL: Record the actual admin product management URL.

\- User role: Default Admin

\- Visible elements: Product management interface and product records.

\- Fields: Record product form fields displayed.

\- Validation: Observe required fields and invalid input behavior.

\- Actions / buttons: Explore available product management actions, including add, edit or delete where available.

\- Messages: Record exact success and error messages.

\- Screenshots:

&#x20; - `screenshots/defaultAdmin/admin-product-mgt.png`

&#x20; - `screenshots/defaultAdmin/admin-product-mgt\_2.png`

\- Notes: Admin product management interface explored.



\## 12. Admin Order Management

\- URL: Record the actual admin order management URL.

\- User role: Default Admin

\- Visible elements: Order management interface and order records.

\- Fields: Record displayed order information and available filters.

\- Validation: Observe available order update validation.

\- Actions / buttons: View and manage orders using available controls.

\- Messages: Record exact notifications.

\- Screenshots:

&#x20; - `screenshots/defaultAdmin/admin-orders.png`

&#x20; - `screenshots/defaultAdmin/admin-order-mgt.png`

\- Notes: Admin order management explored.



\## 13. Admin User Management

\- URL: Record the actual admin user management URL.

\- User role: Default Admin

\- Visible elements: User management interface and user records.

\- Fields: Record displayed user information.

\- Validation: Observe available user management validation.

\- Actions / buttons: Explore available user management actions.

\- Messages: Record exact notifications.

\- Screenshot: `screenshots/defaultAdmin/admin-user-mgt.png`

\- Notes: Admin user management interface explored.



\## 14. Admin Profile and Password Management

\- URL: Record the actual admin profile URL.

\- User role: Default Admin

\- Visible elements: Admin profile and password management interface.

\- Fields: Record displayed profile and password fields.

\- Validation: Observe profile and password validation.

\- Actions / buttons: Explore available profile and password update actions.

\- Messages: Record exact success or error messages.

\- Screenshots:

&#x20; - `screenshots/defaultAdmin/admin-profile-mgt.png`

&#x20; - `screenshots/defaultAdmin/admin-profile-PassMgt.png`

\- Notes: Admin profile and password management explored.



\## 15. Admin Shopping Activities

\- URL: Record the actual cart URL.

\- User role: Default Admin

\- Visible elements: Product catalogue and shopping cart.

\- Fields: Record displayed cart fields.

\- Validation: Observe cart behavior.

\- Actions / buttons: Add products to cart and proceed through checkout.

\- Messages: Record exact notifications.

\- Screenshots:

&#x20; - `screenshots/defaultAdmin/admin-catalog-sort\&search.png`

&#x20; - `screenshots/defaultAdmin/admin-catalog-Sort.png`

&#x20; - `screenshots/defaultAdmin/admin-catalog-add2Cart.png`

&#x20; - `screenshots/defaultAdmin/admin-catalog-add2Fav.png`

&#x20; - `screenshots/defaultAdmin/admin-cart-billing.png`

&#x20; - `screenshots/defaultAdmin/admin-cart-done.png`

\- Notes: Admin shopping activities explored.



\---



\## General Notes

\- Application: Toolshop

\- Main URL: https://practicesoftwaretesting.com/

\- API Base URL: https://api.practicesoftwaretesting.com

\- Roles explored: Guest, Default Customer, New Customer and Default Admin.

\- Evidence directory: `docs/evidence/screenshots/`

\- Screenshot references are relative to `docs/evidence/`.

\- All field names, validation rules, messages and actions should reflect the actual observed application behavior.

\- Do not mark an unverified action as successfully tested.

