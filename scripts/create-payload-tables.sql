-- Create tables for Payload CMS integration

-- Schedule table for SOD events
CREATE TABLE IF NOT EXISTS schedule (
  id SERIAL PRIMARY KEY,
  day VARCHAR(50) NOT NULL,
  date VARCHAR(20) NOT NULL,
  day_order INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sessions table for individual sessions within each day
CREATE TABLE IF NOT EXISTS sessions (
  id SERIAL PRIMARY KEY,
  schedule_id INTEGER REFERENCES schedule(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL, -- 'Morning Session' or 'Evening Session'
  time VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  speaker VARCHAR(255) NOT NULL,
  description TEXT,
  session_order INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  avatar_url VARCHAR(500),
  is_featured BOOLEAN DEFAULT false,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_schedule_day_order ON schedule(day_order);
CREATE INDEX IF NOT EXISTS idx_sessions_schedule_id ON sessions(schedule_id);
CREATE INDEX IF NOT EXISTS idx_sessions_order ON sessions(session_order);
CREATE INDEX IF NOT EXISTS idx_testimonials_featured ON testimonials(is_featured);
CREATE INDEX IF NOT EXISTS idx_testimonials_order ON testimonials(display_order);
