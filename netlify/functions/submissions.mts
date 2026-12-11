import type { Config } from "@netlify/functions";
import { db, jsonResponse, rowToSubmission, type SubmissionRow } from "../lib/db.mts";

export default async (req: Request) => {
  if (req.method === "GET") {
    const url = new URL(req.url);
    const student = (url.searchParams.get("student") ?? "").trim();
    const writingType = (url.searchParams.get("type") ?? "").trim();
    const status = (url.searchParams.get("status") ?? "").trim();

    const studentPattern = student ? `%${student}%` : null;
    const typeFilter = writingType && writingType !== "all" ? writingType : null;
    const statusFilter = status && status !== "all" ? status : null;

    const rows = await db.sql<SubmissionRow>`
      SELECT *
      FROM submissions
      WHERE (${studentPattern}::text IS NULL OR LOWER(student_name) LIKE LOWER(${studentPattern}))
        AND (${typeFilter}::text IS NULL OR writing_type_id = ${typeFilter})
        AND (${statusFilter}::text IS NULL OR status = ${statusFilter})
      ORDER BY created_at DESC, id DESC
    `;

    return jsonResponse({
      submissions: rows.map(rowToSubmission),
    });
  }

  if (req.method === "POST") {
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

    const studentName = String(data.student_name ?? "").trim();
    const writingTypeId = String(data.writing_type_id ?? "").trim();
    const writingTypeLabel = String(data.writing_type_label ?? writingTypeId).trim();
    const taskPart = String(data.task_part ?? "Task 1").trim();
    const exerciseTitle = String(data.exercise_title ?? "").trim();
    const essayText = String(data.essay_text ?? "").trim();
    const guidedAnswers = Array.isArray(data.guided_answers) ? data.guided_answers : [];

    if (!studentName || !writingTypeId || !essayText) {
      return jsonResponse(
        { error: "Vui lòng nhập đầy đủ tên học sinh, dạng bài và bài viết." },
        400
      );
    }

    const wordCount = essayText.split(/\s+/).filter(Boolean).length;
    const guidedJson = JSON.stringify(guidedAnswers);
    const createdAt = new Date().toISOString();

    const [created] = await db.sql<SubmissionRow>`
      INSERT INTO submissions (
        student_name,
        writing_type_id,
        writing_type_label,
        task_part,
        exercise_title,
        guided_answers_json,
        essay_text,
        word_count,
        status,
        created_at
      )
      VALUES (
        ${studentName},
        ${writingTypeId},
        ${writingTypeLabel},
        ${taskPart},
        ${exerciseTitle},
        ${guidedJson},
        ${essayText},
        ${wordCount},
        'pending',
        ${createdAt}
      )
      RETURNING *
    `;

    return jsonResponse({ submission: rowToSubmission(created) }, 201);
  }

  return jsonResponse({ error: "Method not allowed" }, 405);
};

export const config: Config = {
  path: "/api/submissions",
  method: ["GET", "POST"],
};
