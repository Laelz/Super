CREATE EXTENSION IF NOT EXISTS "pgcrypto";

CREATE TABLE IF NOT EXISTS clinics (
  id text PRIMARY KEY DEFAULT encode(gen_random_bytes(12), 'hex'),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  document text,
  phone text,
  email text,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS users (
  id text PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE,
  email_verified boolean NOT NULL DEFAULT false,
  image text,
  clinic_id text NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  role text NOT NULL DEFAULT 'collaborator',
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS sessions (
  id text PRIMARY KEY,
  expires_at timestamp NOT NULL,
  token text NOT NULL UNIQUE,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now(),
  ip_address text,
  user_agent text,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS accounts (
  id text PRIMARY KEY,
  account_id text NOT NULL,
  provider_id text NOT NULL,
  user_id text NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  access_token text,
  refresh_token text,
  id_token text,
  access_token_expires_at timestamp,
  refresh_token_expires_at timestamp,
  scope text,
  password text,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS accounts_user_id_idx ON accounts(user_id);
CREATE INDEX IF NOT EXISTS accounts_provider_idx ON accounts(provider_id, account_id);

CREATE TABLE IF NOT EXISTS verifications (
  id text PRIMARY KEY,
  identifier text NOT NULL,
  value text NOT NULL,
  expires_at timestamp NOT NULL,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS verifications_identifier_idx ON verifications(identifier);

CREATE TABLE IF NOT EXISTS patients (
  id text PRIMARY KEY DEFAULT encode(gen_random_bytes(12), 'hex'),
  clinic_id text NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  name text NOT NULL,
  email text,
  phone text,
  document text,
  birth_date date,
  notes text,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS patients_clinic_idx ON patients(clinic_id);

CREATE TABLE IF NOT EXISTS professionals (
  id text PRIMARY KEY DEFAULT encode(gen_random_bytes(12), 'hex'),
  clinic_id text NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  name text NOT NULL,
  specialty text NOT NULL,
  email text,
  phone text,
  active boolean NOT NULL DEFAULT true,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS professionals_clinic_idx ON professionals(clinic_id);

CREATE TABLE IF NOT EXISTS appointments (
  id text PRIMARY KEY DEFAULT encode(gen_random_bytes(12), 'hex'),
  clinic_id text NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  patient_id text NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  professional_id text NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
  starts_at timestamp NOT NULL,
  ends_at timestamp,
  status text NOT NULL DEFAULT 'scheduled',
  reason text,
  price numeric(10,2) NOT NULL DEFAULT 0,
  notes text,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS appointments_clinic_idx ON appointments(clinic_id, starts_at);

CREATE TABLE IF NOT EXISTS medical_records (
  id text PRIMARY KEY DEFAULT encode(gen_random_bytes(12), 'hex'),
  clinic_id text NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  appointment_id text NOT NULL UNIQUE REFERENCES appointments(id) ON DELETE CASCADE,
  patient_id text NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  professional_id text NOT NULL REFERENCES professionals(id) ON DELETE CASCADE,
  summary text NOT NULL,
  recommendations text,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS medical_records_clinic_idx ON medical_records(clinic_id);

CREATE TABLE IF NOT EXISTS payments (
  id text PRIMARY KEY DEFAULT encode(gen_random_bytes(12), 'hex'),
  clinic_id text NOT NULL REFERENCES clinics(id) ON DELETE CASCADE,
  appointment_id text REFERENCES appointments(id) ON DELETE SET NULL,
  patient_id text NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
  amount numeric(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  method text,
  due_date date,
  paid_at timestamp,
  notes text,
  created_at timestamp NOT NULL DEFAULT now(),
  updated_at timestamp NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS payments_clinic_idx ON payments(clinic_id, status);
