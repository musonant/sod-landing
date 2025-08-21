-- Seed schedule data for SOD 2025

-- Insert schedule days
INSERT INTO schedule (day, date, day_order) VALUES
('Day 1 - Mon', 'Dec 15', 1),
('Day 2 - Tue', 'Dec 16', 2),
('Day 3 - Wed', 'Dec 17', 3),
('Day 4 - Thu', 'Dec 18', 4),
('Day 5 - Fri', 'Dec 19', 5),
('Day 6 - Sat', 'Dec 20', 6),
('Day 7 - Sun', 'Dec 21', 7);

-- Insert sessions for Day 1
INSERT INTO sessions (schedule_id, type, time, title, speaker, description, session_order) VALUES
(1, 'Morning Session', '9:00 AM - 12:00 PM', 'Opening Ceremony & Prophetic Activation', 'Pastor Olumide Adebayo', 'Join us for the grand opening of SOD 2025 with powerful prophetic activation and divine alignment for the week ahead.', 1),
(1, 'Evening Session', '6:00 PM - 9:00 PM', 'The Call to Destiny', 'Prophet Joseph Akanya', 'Discover your divine calling and learn how to step into your God-ordained destiny with confidence and purpose.', 2);

-- Insert sessions for Day 2
INSERT INTO sessions (schedule_id, type, time, title, speaker, description, session_order) VALUES
(2, 'Morning Session', '9:00 AM - 12:00 PM', 'Breaking Generational Limitations', 'Apostle Brandon Bailey', 'Learn how to break free from generational curses and step into generational blessings that will impact your lineage.', 1),
(2, 'Evening Session', '6:00 PM - 9:00 PM', 'Prophetic Worship & Impartation', 'Pastor Adunola Adebayo', 'Experience powerful worship and receive prophetic impartations that will accelerate your spiritual journey.', 2);

-- Insert sessions for Day 3
INSERT INTO sessions (schedule_id, type, time, title, speaker, description, session_order) VALUES
(3, 'Morning Session', '9:00 AM - 12:00 PM', 'Walking in Divine Authority', 'Prophet Kym Joji', 'Understand your spiritual authority and learn how to operate in the power and dominion God has given you.', 1),
(3, 'Evening Session', '6:00 PM - 9:00 PM', 'Marketplace Ministry', 'Pastor Olumide Adebayo', 'Discover how to be a kingdom ambassador in your workplace and business ventures.', 2);

-- Insert sessions for Day 4
INSERT INTO sessions (schedule_id, type, time, title, speaker, description, session_order) VALUES
(4, 'Morning Session', '9:00 AM - 12:00 PM', 'Prophetic Intercession', 'Pastor Adunola Adebayo', 'Learn the art of prophetic intercession and how to pray with divine insight and supernatural results.', 1),
(4, 'Evening Session', '6:00 PM - 9:00 PM', 'Signs, Wonders & Miracles', 'Apostle Brandon Bailey', 'Step into the supernatural realm and learn how to operate in signs, wonders, and miraculous demonstrations.', 2);

-- Insert sessions for Day 5
INSERT INTO sessions (schedule_id, type, time, title, speaker, description, session_order) VALUES
(5, 'Morning Session', '9:00 AM - 12:00 PM', 'Kingdom Finances', 'Prophet Joseph Akanya', 'Understand God''s principles for financial prosperity and learn how to steward kingdom resources effectively.', 1),
(5, 'Evening Session', '6:00 PM - 9:00 PM', 'Healing & Deliverance', 'Prophet Kym Joji', 'Experience powerful healing and deliverance ministry that will set you free from every limitation and bondage.', 2);

-- Insert sessions for Day 6
INSERT INTO sessions (schedule_id, type, time, title, speaker, description, session_order) VALUES
(6, 'Morning Session', '9:00 AM - 12:00 PM', 'Leadership in the Kingdom', 'Pastor Olumide Adebayo', 'Develop kingdom leadership skills and learn how to influence others for the advancement of God''s kingdom.', 1),
(6, 'Evening Session', '6:00 PM - 9:00 PM', 'Prophetic Declarations', 'Pastor Adunola Adebayo', 'Learn the power of prophetic declarations and how to speak God''s will into existence over your life.', 2);

-- Insert sessions for Day 7
INSERT INTO sessions (schedule_id, type, time, title, speaker, description, session_order) VALUES
(7, 'Morning Session', '9:00 AM - 12:00 PM', 'Commissioning Service', 'All Ministers', 'Receive your divine commission and be sent forth with apostolic blessing and prophetic covering.', 1),
(7, 'Evening Session', '6:00 PM - 9:00 PM', 'Closing Celebration', 'All Ministers', 'Celebrate the transformation and testimonies from the week with worship, thanksgiving, and final impartations.', 2);
