const request = require("supertest");
const app = require("../src/app");

describe("Content Negotiation Product API", () => {
  test("GET /api/v1/status should return API status", async () => {
    const response = await request(app).get("/api/v1/status");

    expect(response.statusCode).toBe(200);
    expect(response.body.status).toBe("ok");
  });

  test("GET /api/v1/products should return JSON when Accept is application/json", async () => {
    const response = await request(app)
      .get("/api/v1/products")
      .set("Accept", "application/json");

    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toMatch(/application\/json/);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body[0]).toHaveProperty("name");
  });

  test("GET /api/v1/products should return CSV when Accept is text/csv", async () => {
    const response = await request(app)
      .get("/api/v1/products")
      .set("Accept", "text/csv");

    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toMatch(/text\/csv/);
    expect(response.text).toContain("id,name,category,price");
    expect(response.text).toContain("Laptop");
  });

  test("GET /api/v1/products should return HTML when Accept is text/html", async () => {
    const response = await request(app)
      .get("/api/v1/products")
      .set("Accept", "text/html");

    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toMatch(/text\/html/);
    expect(response.text).toContain("<html>");
    expect(response.text).toContain("Product List");
  });

  test("GET /api/v1/products should return XML when Accept is application/xml", async () => {
    const response = await request(app)
      .get("/api/v1/products")
      .set("Accept", "application/xml");

    expect(response.statusCode).toBe(200);
    expect(response.headers["content-type"]).toMatch(/application\/xml/);
    expect(response.text).toContain("<?xml");
    expect(response.text).toContain("<products>");
  });

  test("GET /api/v1/products should return 406 for unsupported Accept header", async () => {
    const response = await request(app)
      .get("/api/v1/products")
      .set("Accept", "application/pdf");

    expect(response.statusCode).toBe(406);
    expect(response.body.error).toBe("Not Acceptable");
  });

  test("Unknown route should return 404", async () => {
    const response = await request(app).get("/api/v1/unknown");

    expect(response.statusCode).toBe(404);
    expect(response.body.error).toBe("Not Found");
  });
});