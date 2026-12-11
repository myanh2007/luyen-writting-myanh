import type { Config, Context } from "@netlify/functions";
import {
  checkPinHeader,
  db,
  ieltsRound,
  jsonResponse,
  parseBandScore,
  rowToSubmission,
  type SubmissionRow,
} from "../lib/db.mts";

export default async (req: Request, context: Context) => {
  const idRaw = String(context.params.id ?? "").trim();
  if (!/^\d+$/.test(idRaw)) {
    return jsonResponse({ error: "Invalid submission ID" }, 400);
  }
  const subId = Number(idRaw);

  if (req.method === "GET") {
    const rows = await db.sql<SubmissionRow>`
      SELECT * FROM submissions WHERE id = ${subId} LIMIT 1
    `;
    if (!rows[0]) {
      return jsonResponse({ error: "Submission not found" }, 404);
    }
    return jsonResponse({ submission: rowToSubmission(rows[0]) });
  }

  if (req.method === "PUT") {
    if (!(await checkPinHeader(req))) {
      return jsonResponse({ error: "Sai mã PIN gia sư." }, 401);
    }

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

    const existing = await db.sql<{ id: number }>`
      SELECT id FROM submissions WHERE id = ${subId} LIMIT 1
    `;
    if (!existing[0]) {
      return jsonResponse({ error: "Submission not found" }, 404);
    }

    const scoreTa = parseBandScore(data.score_ta);
    const scoreCc = parseBandScore(data.score_cc);
    const scoreLr = parseBandScore(data.score_lr);
    const scoreGra = parseBandScore(data.score_gra);

    const scores = [scoreTa, scoreCc, scoreLr, scoreGra].filter(
      (s): s is number => s !== null
    );

    let scoreOverall: number | null = null;
    if (scores.length === 4) {
      scoreOverall = ieltsRound(scores.reduce((a, b) => a + b, 0) / 4);
    } else if (data.score_overall !== undefined && data.score_overall !== null) {
      scoreOverall = parseBandScore(data.score_overall);
    } else if (scores.length > 0) {
      scoreOverall = ieltsRound(scores.reduce((a, b) => a + b, 0) / scores.length);
    }

    const tutorFeedback = String(data.tutor_feedback ?? "");
    const correctedEssay = String(data.corrected_essay ?? "");
    const rawStatus = String(data.status ?? "graded").trim();
    const status = rawStatus === "pending" || rawStatus === "graded" ? rawStatus : "graded";
    const gradedAt = status === "graded" ? new Date().toISOString() : null;

    const [updated] = await db.sql<SubmissionRow>`
      UPDATE submissions
      SET score_ta = ${scoreTa},
          score_cc = ${scoreCc},
          score_lr = ${scoreLr},
          score_gra = ${scoreGra},
          score_overall = ${scoreOverall},
          tutor_feedback = ${tutorFeedback},
          corrected_essay = ${correctedEssay},
          status = ${status},
          graded_at = ${gradedAt}
      WHERE id = ${subId}
      RETURNING *
    `;

    return jsonResponse({ submission: rowToSubmission(updated) });
  }

  if (req.method === "DELETE") {
    if (!(await checkPinHeader(req))) {
      return jsonResponse({ error: "Sai mã PIN gia sư." }, 401);
    }

    const deleted = await db.sql<{ id: number }>`
      DELETE FROM submissions WHERE id = ${subId} RETURNING id
    `;
    if (!deleted[0]) {
      return jsonResponse({ error: "Submission not found" }, 404);
    }
    return jsonResponse({ deleted: true });
  }

  return jsonResponse({ error: "Method not allowed" }, 405);
};

export const config: Config = {
  path: "/api/submissions/:id",
  method: ["GET", "PUT", "DELETE"],
};
