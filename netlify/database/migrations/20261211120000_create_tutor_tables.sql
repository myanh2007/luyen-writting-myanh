-- Initial schema for GreenWrite 1-1 IELTS Writing Tutor on Netlify Database

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS submissions (
  id SERIAL PRIMARY KEY,
  student_name TEXT NOT NULL,
  writing_type_id TEXT NOT NULL,
  writing_type_label TEXT NOT NULL,
  task_part TEXT NOT NULL,
  exercise_title TEXT NOT NULL,
  guided_answers_json TEXT NOT NULL,
  essay_text TEXT NOT NULL,
  word_count INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  score_ta DOUBLE PRECISION,
  score_cc DOUBLE PRECISION,
  score_lr DOUBLE PRECISION,
  score_gra DOUBLE PRECISION,
  score_overall DOUBLE PRECISION,
  tutor_feedback TEXT NOT NULL DEFAULT '',
  corrected_essay TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  graded_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_submissions_created_at
  ON submissions (created_at DESC, id DESC);

INSERT INTO settings (key, value)
VALUES ('tutor_pin', '1234')
ON CONFLICT (key) DO NOTHING;
