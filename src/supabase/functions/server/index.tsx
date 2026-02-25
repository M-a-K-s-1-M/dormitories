import { Hono } from "npm:hono@4";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";

const app = new Hono();

app.use("*", cors());
app.use("*", logger(console.log));

// Get all dormitories
app.get("/make-server-aff250ea/dormitories", async (c) => {
  try {
    const dormitories = await kv.getByPrefix("dormitory:");
    return c.json({ success: true, data: dormitories });
  } catch (error) {
    console.error("Error fetching dormitories:", error);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get dormitory by ID
app.get("/make-server-aff250ea/dormitories/:id", async (c) => {
  try {
    const id = c.req.param("id");
    const dormitory = await kv.get(`dormitory:${id}`);
    
    if (!dormitory) {
      return c.json({ success: false, error: "Dormitory not found" }, 404);
    }
    
    return c.json({ success: true, data: dormitory });
  } catch (error) {
    console.error(`Error fetching dormitory: ${error}`);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Get reviews for dormitory
app.get("/make-server-aff250ea/dormitories/:id/reviews", async (c) => {
  try {
    const dormitoryId = c.req.param("id");
    const allReviews = await kv.getByPrefix("review:");
    const reviews = allReviews.filter((review: any) => review.dormitoryId === Number(dormitoryId));
    
    return c.json({ success: true, data: reviews });
  } catch (error) {
    console.error(`Error fetching reviews: ${error}`);
    return c.json({ success: false, error: String(error) }, 500);
  }
});

// Health check
app.get("/make-server-aff250ea/health", (c) => {
  return c.json({ status: "ok", message: "Server is running" });
});

Deno.serve(app.fetch);
