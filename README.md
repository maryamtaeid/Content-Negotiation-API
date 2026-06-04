# Content Negotiation Product API

This project is a TechDemo for the topic **Content Negotiation API**.

The project demonstrates how a REST API can return the same resource in different response formats based on the HTTP `Accept` header.

The same product data can be returned as:

- JSON
- CSV
- HTML
- XML

If the client requests an unsupported format, the API returns:

```text
406 Not Acceptable
```

---

## Project Purpose

In real web services, different clients may need the same data in different formats.

Examples:

| Client | Needed Format |
|---|---|
| Web frontend | JSON |
| Reporting tool / Excel | CSV |
| Browser preview | HTML |
| Older enterprise system | XML |

Without content negotiation, separate endpoints could be needed:

```text
/products/json
/products/csv
/products/xml
/products/html
```

With content negotiation, one endpoint is enough:

```text
/api/v1/products
```

The response format is selected using the HTTP `Accept` header.

---

## Technology Stack

- Node.js
- Express.js
- JavaScript
- dotenv
- helmet
- cors
- Swagger UI / OpenAPI
- Jest
- Supertest

---

## Architecture Overview

The project uses a simple layered structure:

```text
src/
├── app.js
├── server.js
├── controllers/
│   └── productController.js
├── routes/
│   └── productRoutes.js
├── services/
│   └── productService.js
├── utils/
│   ├── csvFormatter.js
│   ├── htmlFormatter.js
│   └── xmlFormatter.js
├── middleware/
│   └── errorHandler.js
└── docs/
    └── openapi.yaml
```

### Responsibilities

| Layer | Responsibility |
|---|---|
| Routes | Define API endpoints |
| Controller | Handle request and response logic |
| Service | Provide product data |
| Utils | Convert product data into CSV, HTML, and XML |
| Middleware | Handle errors |
| Docs | OpenAPI / Swagger documentation |

---

## Setup Instructions

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

Example:

```env
PORT=3000
```

A sample file is also provided:

```text
.env.example
```

---

## Start the Project

For development:

```bash
npm run dev
```

For normal start:

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/api/v1/status` | Check if the API is running |
| GET | `/api/v1/products` | Get product list with content negotiation |
| GET | unknown route | Returns 404 error |

---

## Content Negotiation

The main endpoint is:

```text
GET /api/v1/products
```

This endpoint supports different response formats.

The client selects the format using the `Accept` header.

Supported formats:

```text
application/json
text/csv
text/html
application/xml
```

Unsupported formats return:

```text
406 Not Acceptable
```

---

## Example Requests

### JSON Response

Request:

```bash
curl -H "Accept: application/json" http://localhost:3000/api/v1/products
```

Example response:

```json
[
  {
    "id": 1,
    "name": "Laptop",
    "category": "Electronics",
    "price": 999
  },
  {
    "id": 2,
    "name": "Book",
    "category": "Education",
    "price": 29
  }
]
```

---

### CSV Response

Request:

```bash
curl -H "Accept: text/csv" http://localhost:3000/api/v1/products
```

Example response:

```csv
id,name,category,price
1,Laptop,Electronics,999
2,Book,Education,29
3,Headphones,Electronics,79
4,Coffee Mug,Kitchen,12
```

---

### HTML Response

Request:

```bash
curl -H "Accept: text/html" http://localhost:3000/api/v1/products
```

The API returns an HTML table that can be displayed in a browser.

---

### XML Response

Request:

```bash
curl -H "Accept: application/xml" http://localhost:3000/api/v1/products
```

Example response:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<products>
  <product>
    <id>1</id>
    <name>Laptop</name>
    <category>Electronics</category>
    <price>999</price>
  </product>
</products>
```

---

### Unsupported Format

Request:

```bash
curl -i -H "Accept: application/pdf" http://localhost:3000/api/v1/products
```

Example response:

```text
HTTP/1.1 406 Not Acceptable
```

```json
{
  "error": "Not Acceptable",
  "message": "Requested response format is not supported.",
  "supportedFormats": [
    "application/json",
    "text/csv",
    "text/html",
    "application/xml"
  ]
}
```

---

## Error Handling

The API returns clear JSON error messages.

### 404 Not Found

Request:

```bash
curl -i http://localhost:3000/api/v1/unknown
```

Example response:

```json
{
  "error": "Not Found",
  "message": "The requested endpoint does not exist"
}
```

---

### 406 Not Acceptable

This happens when the client requests a response format that is not supported.

Example:

```bash
curl -i -H "Accept: application/pdf" http://localhost:3000/api/v1/products
```

---

## Swagger / OpenAPI Documentation

Swagger UI is available at:

```text
http://localhost:3000/api-docs
```

The OpenAPI file is located here:

```text
src/docs/openapi.yaml
```

---

## Testing

The project uses Jest and Supertest.

Run all tests:

```bash
npm test
```

The tests check:

- Status endpoint
- JSON response
- CSV response
- HTML response
- XML response
- 406 error for unsupported formats
- 404 error for unknown routes

Current test result:

```text
7 tests passed
```

---

## Demo Scenario

A possible live demo flow:

1. Start the server:

```bash
npm run dev
```

2. Open Swagger UI:

```text
http://localhost:3000/api-docs
```

3. Show JSON response:

```bash
curl -H "Accept: application/json" http://localhost:3000/api/v1/products
```

4. Show CSV response:

```bash
curl -H "Accept: text/csv" http://localhost:3000/api/v1/products
```

5. Show HTML response:

```bash
curl -H "Accept: text/html" http://localhost:3000/api/v1/products
```

6. Show XML response:

```bash
curl -H "Accept: application/xml" http://localhost:3000/api/v1/products
```

7. Show unsupported format:

```bash
curl -i -H "Accept: application/pdf" http://localhost:3000/api/v1/products
```

8. Run tests:

```bash
npm test
```

---

## Key Learning Points

This TechDemo shows:

- How HTTP content negotiation works
- How the `Accept` header is used
- How one REST endpoint can return different representations
- How to return correct HTTP status codes
- How to document an API with Swagger / OpenAPI
- How to test REST API behavior with Jest and Supertest

---

## Conclusion

Content negotiation makes REST APIs more flexible.

The resource stays the same, but the representation can change depending on the client request.

In this project, the product list is always the same resource, but it can be returned as JSON, CSV, HTML, or XML.