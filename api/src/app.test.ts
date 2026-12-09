import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./app.js";

describe("Get /health", () => {
  it("responde 200 com status ok", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });
});
