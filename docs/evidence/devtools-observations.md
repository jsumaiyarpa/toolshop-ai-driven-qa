# DevTools Technical Observations

## Environment
- Application: Toolshop
- URL: https://practicesoftwaretesting.com/
- Browser: Google Chrome
- Tool: Chrome DevTools
- Network Filter: Fetch/XHR
- User Role: Guest

## Observation 1: Product API Request
- Request Name: products
- HTTP Status: 200 OK
- Observation: The product data request completed successfully.
- Result: Product data request was successful.

## Observation 2: Brand API Request
- Request Name: brands
- HTTP Status: 200 OK
- Observation: The brand data request completed successfully.
- Result: Brand data request was successful.

## Observation 3: Authentication Request
- Request Name: me
- Request URL: https://api.practicesoftwaretesting.com/users/me
- Request Method: GET
- HTTP Status: 401 Unauthorized
- Response: {"message":"Unauthorized"}
- Observation: Two requests to the user profile endpoint returned HTTP 401 while browsing as a Guest.
- Result: The endpoint requires authentication and does not return user profile data for an unauthenticated request.

- Evidence:
  - `screenshots/devTools/network-me-headers.png`
  - `screenshots/devTools/network-me-response.png`

## Observation 4: Localization Resource
- Request Name: en.json
- HTTP Status: 200 OK
- Observation: The English localization resource loaded successfully.
- Result: Localization resource was available.

## Observation 5: Additional API Requests
- Request Names: tree, names
- HTTP Status: 200 OK
- Observation: Both requests completed successfully.
- Result: Additional application data requests were successful.

## Observation 6: No Content Response
- Request Name: rum
- HTTP Status: 204 No Content
- Observation: The request completed with an HTTP 204 response.
- Result: No response content was returned.

## Observation 7: Page Network Activity
- Total Requests: 70
- Observation: Chrome DevTools recorded 70 network requests during the captured page load.
- Result: Network activity was recorded for further analysis.

## Observation 8: Page Loading Metrics
- DOMContentLoaded: 1.16 seconds
- Load: 1.30 seconds
- Observation: Chrome DevTools displayed the page loading metrics.
- Result: Loading metrics were captured for reference.

## Evidence
- Screenshot: `screenshots/devTools/network-home.png`

## Observation 9: Product API Request Details
- Request URL: https://api.practicesoftwaretesting.com/products
- Request Method: QUERY
- HTTP Status: 200 OK
- Remote Address: 144.76.208.208:443
- Referrer Policy: strict-origin-when-cross-origin
- Observation: The products endpoint returned a successful HTTP response.
- Result: Product API request details were captured from Chrome DevTools.

## Evidence
- Screenshot: `screenshots/devTools/network-products-headers.png`

## Observation 10: Product API Response Structure
- Endpoint: https://api.practicesoftwaretesting.com/products
- Response Format: JSON
- Current Page: 1
- Products Per Page: 9
- Total Products: 47
- Last Page: 6
- Observation: The API returns paginated product data in a `data` array. Each product object contains product ID, name, description, price, stock availability, CO2 rating, category, brand and product image metadata.
- Result: Product API response structure and pagination information were documented.

## Evidence
- Screenshot: `screenshots/devTools/network-products-response.png`

## Observation 11: Brand API Request Details
- Request URL: https://api.practicesoftwaretesting.com/brands
- Request Method: GET
- HTTP Status: 200 OK (from disk cache)
- Remote Address: 24.144.76.208:443
- Referrer Policy: strict-origin-when-cross-origin
- Content-Type: application/json
- Cache-Control: max-age=120, public
- Content-Encoding: gzip
- Observation: The brands endpoint returned a successful response from the browser disk cache.
- Result: Brand API request and response header details were documented.

## Evidence
- Screenshot: `screenshots/devTools/network-brands-headers.png`


## Observation 12: Brand API Response Structure

- Endpoint: https://api.practicesoftwaretesting.com/brands
- Response Format: JSON
- Observation: The API returned a JSON array containing brand objects. Each object includes an ID, brand name and slug. Two brand records are visible in the captured response.
- Result: Brand API response structure and brand data were documented.

## Evidence
- Screenshot: `screenshots/devTools/network-brands-response.png`

## Observation 13: Category Tree API Response

- Endpoint: https://api.practicesoftwaretesting.com/categories/tree
- Request Method: GET
- HTTP Status: 200 OK
- Response Format: JSON
- Observation: The API returned a hierarchical category structure containing 3 top-level categories: Hand Tools, Power Tools and Other. These categories contain 16 subcategories in total. Each category object includes an ID, name, slug, parent ID and subcategories array.
- Result: Category hierarchy and nested category data were documented.

## Evidence
- Headers: `screenshots/devTools/network-tree-headers.png`
- Response: `screenshots/devTools/network-tree-response.png`

## Observation 14: Product Specification Names API

- Endpoint: https://api.practicesoftwaretesting.com/product-specs/names
- Request Method: GET
- HTTP Status: 200 OK
- Response Format: JSON
- Observation: The API returned 41 product specification definitions. Each object contains a specification name, an array of available values and an optional unit. Examples include Battery, Material, Weight, Voltage and Warranty.
- Result: Product specification metadata and available values were documented.

## Evidence
- Headers: `screenshots/devTools/network-names-headers.png`
- Response: `screenshots/devTools/network-names-response.png`