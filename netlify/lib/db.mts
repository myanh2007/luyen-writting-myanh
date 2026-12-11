import { getDatabase } from "@netlify/database";

export const db = getDatabase();

export function jsonResponse(payload: unknown, status = 200): Response {
  return Response.json(payload, {
    status,
    headers: {
      "cache-control": "no-store",
    },
  });
}

export function ieltsRound(value: number): number {
  return Math.floor(value * 2 + 0.5) / 2;
}

export function parseBandScore(value: unknown): number | null {
  if (value === null || value === undefined || value === "") {
    return null;
  }
  const num = Number(value);
  if (Number.isNaN(num) || num < 0 || num > 9) {
    return null;
  }
  return ieltsRound(num);
}

function toIsoStringOrNull(val: unknown): string | null {
  if (val === null || val === undefined || val === "") {
    return null;
  }
  if (val instanceof Date) {
    return val.toISOString();
  }
  return String(val);
}

function toNullableNumber(val: unknown): number | null {
  if (val === null || val === undefined || val === "") {
    return null;
  }
  const num = Number(val);
  return Number.isNaN(num) ? null : num;
}

export interface SubmissionRow {
  id: number;
  student_name: string;
  writing_type_id: string;
  writing_type_label: string;
  task_part: string;
  exercise_title: string;
  guided_answers_json: string;
  essay_text: string;
  word_count: number;
  status: string;
  score_ta: number | null;
  score_cc: number | null;
  score_lr: number | null;
  score_gra: number | null;
  score_overall: number | null;
  tutor_feedback: string | null;
  corrected_essay: string | null;
  created_at: Date | string;
  graded_at: Date | string | null;
}

export function rowToSubmission(row: SubmissionRow) {
  let guidedAnswers: unknown[] = [];
  try {
    const parsed = JSON.parse(row.guided_answers_json || "[]");
    if (Array.isArray(parsed)) {
      guidedAnswers = parsed;
    }
  } catch {
    guidedAnswers = [];
  }

  return {
    id: Number(row.id),
    student_name: row.student_name,
    writing_type_id: row.writing_type_id,
    writing_type_label: row.writing_type_label,
    task_part: row.task_part,
    exercise_title: row.exercise_title,
    guided_answers: guidedAnswers,
    essay_text: row.essay_text,
    word_count: Number(row.word_count),
    status: row.status,
    score_ta: toNullableNumber(row.score_ta),
    score_cc: toNullableNumber(row.score_cc),
    score_lr: toNullableNumber(row.score_lr),
    score_gra: toNullableNumber(row.score_gra),
    score_overall: toNullableNumber(row.score_overall),
    tutor_feedback: row.tutor_feedback ?? "",
    corrected_essay: row.corrected_essay ?? "",
    created_at: toIsoStringOrNull(row.created_at) ?? new Date().toISOString(),
    graded_at: toIsoStringOrNull(row.graded_at),
  };
}

export async function getTutorPin(): Promise<string> {
  const rows = await db.sql<{ value: string }>`
    SELECT value FROM settings WHERE key = 'tutor_pin' LIMIT 1
  `;
  return rows[0]?.value ?? "1234";
}

export async function checkPinHeader(req: Request): Promise<boolean> {
  const pin = (req.headers.get("x-tutor-pin") ?? "").trim();
  if (!pin) return false;
  const stored = await getTutorPin();
  return pin === stored;
}
