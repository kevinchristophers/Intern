import { jest } from "@jest/globals";
import express from "express";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import request from "supertest";

process.env.JWT_SECRET = "pulseworks-test-secret";

function createQueryMock(result) {
  const query = {
    select: jest.fn(() => query),
    sort: jest.fn(() => query),
    limit: jest.fn(() => query),
    populate: jest.fn(() => query),
    then: (resolve, reject) => Promise.resolve(result).then(resolve, reject),
  };
  return query;
}

const mockUserModel = {
  findOne: jest.fn(),
  findById: jest.fn(),
  exists: jest.fn(),
  create: jest.fn(),
};

const mockTaskModel = {
  find: jest.fn(),
};

const mockActivityLogModel = {
  find: jest.fn(),
};

const mockLogger = {
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};

jest.unstable_mockModule("../models/User.js", () => ({ default: mockUserModel }));
jest.unstable_mockModule("../models/Task.js", () => ({ default: mockTaskModel }));
jest.unstable_mockModule("../models/ActivityLog.js", () => ({
  default: mockActivityLogModel,
}));
jest.unstable_mockModule("../utils/logger.js", () => ({ default: mockLogger }));

const { default: authRoutes } = await import("../routes/authRoutes.js");
const { default: taskRoutes } = await import("../routes/taskRoutes.js");
const { default: errorMiddleware } = await import(
  "../middlewares/errorMiddleware.js"
);

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use(errorMiddleware);

function makeAuthCookie(userId) {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });
  return `token=${token}`;
}

beforeEach(() => {
  jest.clearAllMocks();
});

describe("PulseWorks API Tests", () => {
  describe("Register API (POST /api/auth/register)", () => {
    test("registers the first user as Admin with valid data", async () => {
      mockUserModel.findOne.mockReturnValue(createQueryMock(null));
      mockUserModel.exists.mockResolvedValue(null);
      mockUserModel.create.mockResolvedValue({
        _id: "user-1",
        name: "Alice Admin",
        email: "alice@example.com",
        role: "Admin",
      });

      const res = await request(app).post("/api/auth/register").send({
        name: "Alice Admin",
        email: "ALICE@example.com",
        password: "Password123",
      });

      expect(res.statusCode).toBe(201);
      expect(res.body.message).toBe("Registration successful");
      expect(res.body.user).toEqual({
        _id: "user-1",
        name: "Alice Admin",
        email: "alice@example.com",
        role: "Admin",
      });
      expect(mockUserModel.create).toHaveBeenCalledWith(
        expect.objectContaining({
          name: "Alice Admin",
          email: "alice@example.com",
          role: "Admin",
        })
      );
    });

    test("registers subsequent users as Member when an Admin already exists", async () => {
      mockUserModel.findOne.mockReturnValue(createQueryMock(null));
      mockUserModel.exists.mockResolvedValue({ _id: "user-1" });
      mockUserModel.create.mockResolvedValue({
        _id: "user-2",
        name: "Bob Member",
        email: "bob@example.com",
        role: "Member",
      });

      const res = await request(app).post("/api/auth/register").send({
        name: "Bob Member",
        email: "bob@example.com",
        password: "Password123",
      });

      expect(res.statusCode).toBe(201);
      expect(res.body.user.role).toBe("Member");
    });

    test("returns 400 when required registration fields are missing", async () => {
      const res = await request(app).post("/api/auth/register").send({
        email: "incomplete@example.com",
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("All fields are required");
    });

    test("returns 400 when password is shorter than 8 characters", async () => {
      const res = await request(app).post("/api/auth/register").send({
        name: "Short Pass",
        email: "short@example.com",
        password: "short",
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe(
        "Password must contain at least 8 characters"
      );
    });

    test("returns 409 when email is already registered", async () => {
      mockUserModel.findOne.mockReturnValue(
        createQueryMock({ _id: "existing-id", email: "taken@example.com" })
      );

      const res = await request(app).post("/api/auth/register").send({
        name: "Duplicate User",
        email: "taken@example.com",
        password: "Password123",
      });

      expect(res.statusCode).toBe(409);
      expect(res.body.message).toBe("Email already registered");
    });
  });

  describe("Login API (POST /api/auth/login)", () => {
    test("logs in an active user with valid credentials", async () => {
      const passwordHash = await bcrypt.hash("Password123", 4);
      mockUserModel.findOne.mockReturnValue(
        createQueryMock({
          _id: "user-1",
          name: "Alice Admin",
          email: "alice@example.com",
          password: passwordHash,
          role: "Admin",
          isActive: true,
        })
      );

      const res = await request(app).post("/api/auth/login").send({
        email: "alice@example.com",
        password: "Password123",
      });

      expect(res.statusCode).toBe(200);
      expect(res.body.message).toBe("Login successful");
      expect(res.body.user).toEqual({
        _id: "user-1",
        name: "Alice Admin",
        email: "alice@example.com",
        role: "Admin",
      });
    });

    test("returns 400 when email or password is missing", async () => {
      const res = await request(app).post("/api/auth/login").send({
        email: "alice@example.com",
      });

      expect(res.statusCode).toBe(400);
      expect(res.body.message).toBe("Email and password required");
    });

    test("returns 401 when credentials are invalid", async () => {
      const passwordHash = await bcrypt.hash("CorrectPass1", 4);
      mockUserModel.findOne.mockReturnValue(
        createQueryMock({
          _id: "user-1",
          email: "alice@example.com",
          password: passwordHash,
          isActive: true,
        })
      );

      const res = await request(app).post("/api/auth/login").send({
        email: "alice@example.com",
        password: "WrongPassword",
      });

      expect(res.statusCode).toBe(401);
      expect(res.body.message).toBe("Invalid email or password");
    });

    test("returns 403 when user account is deactivated", async () => {
      const passwordHash = await bcrypt.hash("Password123", 4);
      mockUserModel.findOne.mockReturnValue(
        createQueryMock({
          _id: "user-2",
          email: "inactive@example.com",
          password: passwordHash,
          role: "Member",
          isActive: false,
        })
      );

      const res = await request(app).post("/api/auth/login").send({
        email: "inactive@example.com",
        password: "Password123",
      });

      expect(res.statusCode).toBe(403);
      expect(res.body.message).toBe("Account is deactivated");
    });
  });

  describe("Dashboard API (GET /api/tasks/stats)", () => {
    test("returns dashboard statistics for an authenticated Admin", async () => {
      const adminUser = {
        _id: "admin-1",
        name: "Alice Admin",
        role: "Admin",
        isActive: true,
      };
      const allTasks = [
        { _id: "t1", title: "Task 1", status: "Pending" },
        { _id: "t2", title: "Task 2", status: "In Progress" },
        { _id: "t3", title: "Task 3", status: "Completed" },
        { _id: "t4", title: "Task 4", status: "Completed" },
      ];

      mockUserModel.findById.mockReturnValue(createQueryMock(adminUser));
      mockTaskModel.find
        .mockReturnValueOnce(createQueryMock(allTasks))
        .mockReturnValueOnce(createQueryMock(allTasks.slice(0, 2)));

      const res = await request(app)
        .get("/api/tasks/stats")
        .set("Cookie", [makeAuthCookie("admin-1")]);

      expect(res.statusCode).toBe(200);
      expect(res.body).toEqual({
        total: 4,
        pending: 1,
        inProgress: 1,
        completed: 2,
        recent: allTasks.slice(0, 2),
      });
      expect(mockTaskModel.find).toHaveBeenCalledWith({});
    });

    test("scopes dashboard statistics to assigned tasks for a Member", async () => {
      const memberUser = {
        _id: "member-1",
        name: "Bob Member",
        role: "Member",
        isActive: true,
      };
      const memberTasks = [{ _id: "t5", title: "My Task", status: "Pending" }];

      mockUserModel.findById.mockReturnValue(createQueryMock(memberUser));
      mockTaskModel.find
        .mockReturnValueOnce(createQueryMock(memberTasks))
        .mockReturnValueOnce(createQueryMock(memberTasks));

      const res = await request(app)
        .get("/api/tasks/stats")
        .set("Cookie", [makeAuthCookie("member-1")]);

      expect(res.statusCode).toBe(200);
      expect(res.body.total).toBe(1);
      expect(res.body.pending).toBe(1);
      expect(mockTaskModel.find).toHaveBeenCalledWith({
        assignedTo: "member-1",
      });
    });

    test("returns 401 when accessing dashboard stats without authentication", async () => {
      const res = await request(app).get("/api/tasks/stats");

      expect(res.statusCode).toBe(401);
      expect(res.body.message).toBe("Authentication required");
    });

    test("returns 401 when auth cookie contains an invalid token", async () => {
      const res = await request(app)
        .get("/api/tasks/stats")
        .set("Cookie", ["token=invalid.jwt.token"]);

      expect(res.statusCode).toBe(401);
      expect(res.body.message).toBe("Invalid authentication token");
    });
  });

  describe("Analytics / Activity Feed API (GET /api/tasks/activity)", () => {
    test("returns workspace activity logs for an authenticated Admin", async () => {
      const adminUser = {
        _id: "admin-1",
        name: "Alice Admin",
        role: "Admin",
        isActive: true,
      };
      const logs = [
        { _id: "a1", action: "TASK_CREATED", details: "Created task: Setup CI" },
        { _id: "a2", action: "TASK_UPDATED", details: "Updated task: Setup CI" },
      ];

      mockUserModel.findById.mockReturnValue(createQueryMock(adminUser));
      mockActivityLogModel.find.mockReturnValue(createQueryMock(logs));

      const res = await request(app)
        .get("/api/tasks/activity")
        .set("Cookie", [makeAuthCookie("admin-1")]);

      expect(res.statusCode).toBe(200);
      expect(res.body).toEqual(logs);
      expect(mockActivityLogModel.find).toHaveBeenCalledWith({});
    });

    test("scopes activity logs to the authenticated Member", async () => {
      const memberUser = {
        _id: "member-1",
        name: "Bob Member",
        role: "Member",
        isActive: true,
      };
      const memberLogs = [
        { _id: "a3", action: "TASK_UPDATED", details: "Completed assigned task" },
      ];

      mockUserModel.findById.mockReturnValue(createQueryMock(memberUser));
      mockActivityLogModel.find.mockReturnValue(createQueryMock(memberLogs));

      const res = await request(app)
        .get("/api/tasks/activity")
        .set("Cookie", [makeAuthCookie("member-1")]);

      expect(res.statusCode).toBe(200);
      expect(res.body).toEqual(memberLogs);
      expect(mockActivityLogModel.find).toHaveBeenCalledWith({
        user: "member-1",
      });
    });

    test("returns 401 when accessing activity logs without authentication", async () => {
      const res = await request(app).get("/api/tasks/activity");

      expect(res.statusCode).toBe(401);
      expect(res.body.message).toBe("Authentication required");
    });
  });
});
