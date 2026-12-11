import type { Config } from "@netlify/functions";
import { getTutorPin, jsonResponse } from "../lib/db.mts";

export default async (req: Request) => {
  let data: Record<string, unknown>;
  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return jsonResponse({ error: "Invalid JSON body" }, 400);
    }
    data = parsed as Record<string, unknown>;
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400);
  }

  const pin = String(data.pin ?? "").trim();
  const storedPin = await getTutorPin();
  return jsonResponse({ valid: pin !== "" && pin === storedPin });
};

export const config: Config = {
  path: "/api/auth/verify",
  method: "POST",
};
