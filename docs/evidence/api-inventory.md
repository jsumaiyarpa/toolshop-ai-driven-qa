# Toolshop API Inventory

## API Information
- API Title: Toolshop API
- API Version: 5.0.0
- Base URL: https://api.practicesoftwaretesting.com

## Available Endpoints

### GET /brands
- Summary: Retrieve all brands
- Operation ID: getBrands

### POST /brands
- Summary: Store new brand
- Operation ID: storeBrand

### GET /brands/{brandId}
- Summary: Retrieve specific brand
- Operation ID: getBrand

### PUT /brands/{brandId}
- Summary: Update specific brand
- Operation ID: updateBrand

### DELETE /brands/{brandId}
- Summary: Delete specific brand
- Operation ID: deleteBrand

### PATCH /brands/{brandId}
- Summary: Partially update specific brand
- Operation ID: patchBrand

### GET /brands/search
- Summary: Retrieve specific brands matching the search query
- Operation ID: searchBrand

### QUERY /brands/search
- Summary: Retrieve specific brands matching the search query (HTTP QUERY)
- Operation ID: querySearchBrand

### POST /carts
- Summary: Create a new cart
- Operation ID: createCart

### POST /carts/{id}
- Summary: Add item to cart
- Operation ID: addItem

### GET /carts/{cartId}
- Summary: Retrieve specific cart
- Operation ID: getCart

### DELETE /carts/{cartId}
- Summary: Delete Cart
- Operation ID: deleteCart

### PUT /carts/{cartId}/product/quantity
- Summary: Update quantity of item in cart
- Operation ID: updateCartQuantity

### DELETE /carts/{cartId}/product/{productId}
- Summary: Delete product from cart
- Operation ID: deleteProductFromCart

### GET /categories/tree
- Summary: Retrieve all categories (including subcategories)
- Operation ID: getCategoriesTree

### QUERY /categories/tree
- Summary: Retrieve all categories including subcategories (HTTP QUERY)
- Operation ID: queryCategoriesTree

### GET /categories
- Summary: Retrieve all categories
- Operation ID: getCategories

### POST /categories
- Summary: Store new category
- Operation ID: storeCategory

### GET /categories/tree/{categoryId}
- Summary: Retrieve specific category (including subcategories)
- Operation ID: getCategory

### GET /categories/search
- Summary: Retrieve specific categories matching the search query
- Operation ID: searchCategory

### QUERY /categories/search
- Summary: Retrieve specific categories matching the search query (HTTP QUERY)
- Operation ID: querySearchCategory

### PUT /categories/{categoryId}
- Summary: Update specific category
- Operation ID: updateCategory

### DELETE /categories/{categoryId}
- Summary: Delete specific category
- Operation ID: deleteCategory

### PATCH /categories/{categoryId}
- Summary: Partially update specific category
- Operation ID: patchCategory

### GET /messages
- Summary: Retrieve messages
- Operation ID: getMessages

### POST /messages
- Summary: Send new contact message
- Operation ID: sendMessage

### POST /messages/{messageId}/attach-file
- Summary: Attach file to contact message
- Operation ID: attachFile

### GET /messages/{messageId}
- Summary: Retrieve specific message
- Operation ID: getMessage

### POST /messages/{messageId}/reply
- Summary: Send new contact message
- Operation ID: replyToMessage

### PUT /messages/{messageId}/status
- Summary: Set a new message status
- Operation ID: updateMessageStatus

### GET /favorites
- Summary: Retrieve all favorites
- Operation ID: getFavorites

### POST /favorites
- Summary: Store new favorite
- Operation ID: storeFavorite

### GET /favorites/{favoriteId}
- Summary: Retrieve specific favorite
- Operation ID: getFavorite

### DELETE /favorites/{favoriteId}
- Summary: Delete specific favorite
- Operation ID: deleteFavorite

### GET /images
- Summary: Retrieve all images
- Operation ID: getImages

### GET /invoices
- Summary: Retrieve all invoices
- Operation ID: getInvoices

### POST /invoices
- Summary: Store new invoice
- Operation ID: storeInvoice

### POST /invoices/guest
- Summary: Store new guest invoice
- Operation ID: storeGuestInvoice

### GET /invoices/{invoiceId}
- Summary: Retrieve specific invoice
- Operation ID: getInvoice

### PUT /invoices/{invoiceId}
- Summary: Update specific invoice
- Operation ID: updateInvoice

### PATCH /invoices/{invoiceId}
- Summary: Partially update specific invoice
- Operation ID: patchInvoice

### GET /invoices/{invoice_number}/download-pdf
- Summary: Download already generated PDF of a specific invoice
- Operation ID: downloadPDF

### GET /invoices/{invoice_number}/download-pdf-status
- Summary: Retrieve the status of the PDF.
- Operation ID: downloadPDFStatus

### PUT /invoices/{invoiceId}/status
- Summary: Update invoice status
- Operation ID: updateInvoiceStatus

### GET /invoices/search
- Summary: Retrieve specific invoices matching the search query
- Operation ID: searchInvoice

### QUERY /invoices/search
- Summary: Retrieve specific invoices matching the search query (HTTP QUERY)
- Operation ID: querySearchInvoice

### POST /payment/check
- Summary: Check payment
- Operation ID: checkPayment

### GET /postcode-lookup
- Summary: Lookup address details by postcode
- Operation ID: postcodeLookup

### GET /products
- Summary: Retrieve all products
- Operation ID: getProducts

### POST /products
- Summary: Store new product
- Operation ID: storeProduct

### QUERY /products
- Summary: Retrieve all products (HTTP QUERY)
- Operation ID: queryProducts

### GET /products/{productId}
- Summary: Retrieve specific product
- Operation ID: getProduct

### PUT /products/{productId}
- Summary: Update specific product
- Operation ID: updateProduct

### DELETE /products/{productId}
- Summary: Delete specific product
- Operation ID: deleteProduct

### PATCH /products/{productId}
- Summary: Partially update specific product
- Operation ID: patchProduct

### GET /products/{productId}/related
- Summary: Retrieve related products
- Operation ID: getRelatedProducts

### GET /products/search
- Summary: Retrieve specific products matching the search query
- Operation ID: searchProduct

### QUERY /products/search
- Summary: Retrieve specific products matching the search query (HTTP QUERY)
- Operation ID: querySearchProduct

### GET /products/{productId}/specs
- Summary: Retrieve specs for a product
- Operation ID: getProductSpecs

### POST /products/{productId}/specs
- Summary: Add a spec to a product
- Operation ID: storeProductSpec

### GET /products/{productId}/specs/{specId}
- Summary: Retrieve a specific spec
- Operation ID: getProductSpec

### PUT /products/{productId}/specs/{specId}
- Summary: Update a spec
- Operation ID: updateProductSpec

### DELETE /products/{productId}/specs/{specId}
- Summary: Delete a spec
- Operation ID: deleteProductSpec

### GET /product-specs/names
- Summary: Retrieve all distinct spec names with their values
- Operation ID: getSpecNames

### GET /reports/total-sales-per-country
- Summary: Get total sales per country
- Operation ID: getTotalSalesPerCountry

### GET /reports/top10-purchased-products
- Summary: Get top 10 purchased products
- Operation ID: getTopPurchasedProducts

### GET /reports/top10-best-selling-categories
- Summary: Get top 10 best selling categories
- Operation ID: getBestSellingCategories

### GET /reports/total-sales-of-years
- Summary: Get total sales of years
- Operation ID: getTotalSalesOfYears

### GET /reports/average-sales-per-month
- Summary: Get average sales per month
- Operation ID: getAverageSalesPerMonth

### GET /reports/average-sales-per-week
- Summary: Get average sales per week
- Operation ID: getAverageSalesPerWeek

### GET /reports/customers-by-country
- Summary: Get customers by country
- Operation ID: getCustomersByCountry

### GET /sales-stream
- Summary: Live sales feed over Server-Sent Events (SSE)
- Operation ID: salesStream

### POST /totp/setup
- Summary: Setup TOTP for the authenticated user
- Operation ID: setupTotp

### POST /totp/verify
- Summary: Verify TOTP code for the authenticated user
- Operation ID: verifyTotp

### GET /users
- Summary: Retrieve all users
- Operation ID: getUsers

### POST /users/register
- Summary: Store new user
- Operation ID: storeUser

### POST /users/login
- Summary: Login customer
- Operation ID: login-customer

### POST /users/forgot-password
- Summary: Request a new password
- Operation ID: forgotPassword

### POST /users/change-password
- Summary: Change password
- Operation ID: changePassword

### GET /users/me
- Summary: Retrieve current customer info
- Operation ID: get-current-customer-info

### GET /users/logout
- Summary: Logout - invalidate the token
- Operation ID: logOut

### GET /users/refresh
- Summary: Retrieve a refreshed token
- Operation ID: refreshToken

### GET /users/{userId}
- Summary: Retrieve specific user
- Operation ID: getUser

### PUT /users/{userId}
- Summary: Update specific user
- Operation ID: updateUser

### DELETE /users/{userId}
- Summary: Delete specific user
- Operation ID: deleteUser

### PATCH /users/{userId}
- Summary: Partially update specific user
- Operation ID: patchUser

### GET /users/search
- Summary: Retrieve specific users matching the search query
- Operation ID: searchUser

### QUERY /users/search
- Summary: Retrieve specific users matching the search query (HTTP QUERY)
- Operation ID: querySearchUser

