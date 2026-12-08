import express from "express";
import collegeRoutes, { resetColleges } from "../Routes/collegeRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/colleges", collegeRoutes);

let server;
let baseUrl;

async function apiRequest(path = "", options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  const body = await response.json();
  return { status: response.status, body };
}

beforeAll(async () => {
  await new Promise((resolve) => {
    server = app.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}/api/colleges`;
      resolve();
    });
  });
});

afterAll(async () => {
  await new Promise((resolve) => server.close(resolve));
});

beforeEach(() => {
  resetColleges();
});

describe("College REST API (/api/colleges)", () => {
  test("GET /api/colleges returns an empty array initially", async () => {
    const res = await apiRequest();

    expect(res.status).toBe(200);
    expect(res.body).toEqual([]);
  });

  test("POST /api/colleges creates a new college record", async () => {
    const payload = { name: "  MIT  ", location: "Cambridge" };
    const res = await apiRequest("", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    expect(res.status).toBe(201);
    expect(res.body).toEqual({
      id: 1,
      name: "MIT",
      location: "Cambridge",
    });

    const listRes = await apiRequest();
    expect(listRes.status).toBe(200);
    expect(listRes.body).toHaveLength(1);
    expect(listRes.body[0]).toEqual(res.body);
  });

  test("POST /api/colleges rejects missing or blank fields with 400", async () => {
    const res = await apiRequest("", {
      method: "POST",
      body: JSON.stringify({ name: "   ", location: "" }),
    });

    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty("message");

    const listRes = await apiRequest();
    expect(listRes.body).toEqual([]);
  });

  test("PUT /api/colleges/:id updates an existing college record", async () => {
    const created = await apiRequest("", {
      method: "POST",
      body: JSON.stringify({ name: "Stanford", location: "California" }),
    });

    const res = await apiRequest(`/${created.body.id}`, {
      method: "PUT",
      body: JSON.stringify({ name: "Stanford University" }),
    });

    expect(res.status).toBe(200);
    expect(res.body).toEqual({
      id: created.body.id,
      name: "Stanford University",
      location: "California",
    });
  });

  test("PUT /api/colleges/:id returns 404 for unknown ID and 400 for invalid body", async () => {
    const notFound = await apiRequest("/999", {
      method: "PUT",
      body: JSON.stringify({ name: "Oxford" }),
    });
    expect(notFound.status).toBe(404);

    const created = await apiRequest("", {
      method: "POST",
      body: JSON.stringify({ name: "Oxford", location: "UK" }),
    });

    const badUpdate = await apiRequest(`/${created.body.id}`, {
      method: "PUT",
      body: JSON.stringify({ name: "   " }),
    });
    expect(badUpdate.status).toBe(400);
  });

  test("DELETE /api/colleges/:id deletes an existing college record", async () => {
    const created = await apiRequest("", {
      method: "POST",
      body: JSON.stringify({ name: "Harvard", location: "Cambridge" }),
    });

    const res = await apiRequest(`/${created.body.id}`, {
      method: "DELETE",
    });

    expect(res.status).toBe(200);
    expect(res.body.college).toEqual(created.body);

    const listRes = await apiRequest();
    expect(listRes.body).toEqual([]);
  });

  test("DELETE /api/colleges/:id returns 404 for non-existent ID", async () => {
    const res = await apiRequest("/999", {
      method: "DELETE",
    });

    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty("message");
  });
});
