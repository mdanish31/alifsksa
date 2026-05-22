
/*
  # Alifs Business Setup Consultancy - Initial Schema

  ## Overview
  Creates all core tables for the Alifs consultancy platform.

  ## Tables

  ### 1. leads
  Stores proposal/get-started form submissions from potential clients.
  - Captures full investor profile (type, sector, structure, region)
  - Stores required services as an array
  - Default status 'new' for CRM-style tracking

  ### 2. contact_messages
  General contact form submissions from the contact page.

  ### 3. newsletter_subscribers
  Email subscriptions with unique constraint to prevent duplicates.

  ### 4. ai_chat_logs
  Logs AI chatbot interactions for analytics and follow-up.

  ## Security
  - RLS enabled on all tables
  - INSERT allowed for anonymous users (public form submissions)
  - No SELECT/UPDATE/DELETE for anonymous (admin panel can use service role)
*/

-- 1. leads table
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text,
  email text,
  phone text,
  whatsapp_number text,
  country text,
  investor_type text,
  business_sector text,
  company_structure text,
  region text,
  required_services text[],
  message text,
  status text DEFAULT 'new',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert a lead"
  ON leads FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);

-- 2. contact_messages table
CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text,
  email text,
  phone text,
  message text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert contact message"
  ON contact_messages FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view contact messages"
  ON contact_messages FOR SELECT
  TO authenticated
  USING (true);

-- 3. newsletter_subscribers table
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can subscribe to newsletter"
  ON newsletter_subscribers FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view subscribers"
  ON newsletter_subscribers FOR SELECT
  TO authenticated
  USING (true);

-- 4. ai_chat_logs table
CREATE TABLE IF NOT EXISTS ai_chat_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_question text,
  bot_answer text,
  user_email text,
  user_phone text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE ai_chat_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert chat log"
  ON ai_chat_logs FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view chat logs"
  ON ai_chat_logs FOR SELECT
  TO authenticated
  USING (true);
