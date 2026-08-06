CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS simulation_runs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  status TEXT NOT NULL,
  attack_success_rate FLOAT,
  detection_delay INT,
  started_at TIMESTAMPTZ DEFAULT now(),
  ended_at TIMESTAMPTZ
);

INSERT INTO simulation_runs (status, attack_success_rate, detection_delay)
VALUES ('Running', 68, 234)
ON CONFLICT DO NOTHING;
