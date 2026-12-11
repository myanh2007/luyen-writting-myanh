import type { Config } from "@netlify/functions";
import { jsonResponse } from "../lib/db.mts";

export default async () => {
  return jsonResponse({ ok: true });
};

export const config: Config = {
  path: "/api/health",
  method: "GET",
};
