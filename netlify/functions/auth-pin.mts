import type { Config } from "@netlify/functions";
import { checkPinHeader, db, jsonResponse } from "../lib/db.mts";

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

  const newPin = String(data.newPin ?? "").trim();
  if (!/^\d{4,8}$/.test(newPin)) {
    return jsonResponse(
      { error: "Mã PIN mới phải gồm từ 4 đến 8 chữ số." },
      400
    );
  }

  if (!(await checkPinHeader(req))) {
    return jsonResponse({ error: "Sai mã PIN gia sư." }, 401);
  }

  await db.sql`
    INSERT INTO settings (key, value)
    VALUES ('tutor_pin', ${newPin})
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
  `;

  return jsonResponse({ updated: true });
};

export const config: Config = {
  path: "/api/auth/pin",
  method: "PUT",
};
