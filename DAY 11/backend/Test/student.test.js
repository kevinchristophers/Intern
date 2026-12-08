import request from "supertest";
import app from "../index.js";

//TEST GET API 
test("GET /api/students - success", async () => {
  const response = await request(app).get("/api/students");

  expect(response.statusCode).toBe(200);

  expect(response.body).toEqual([]);
});

//TEST POST API
test("POST /api/students - success", async () => {
  const newStudent = {
    name: "John Doe",
    email: "john.doe@example.com"
  };

  const response = await request(app).post("/api/students").send(newStudent);

  expect(response.statusCode).toBe(201);
  expect(response.body.student).toHaveProperty("id");
  expect(response.body.student.name).toBe(newStudent.name);
  expect(response.body.student.email).toBe(newStudent.email);
});