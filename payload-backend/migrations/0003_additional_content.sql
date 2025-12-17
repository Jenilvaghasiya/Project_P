-- Services Section (What We Do page)
CREATE TABLE IF NOT EXISTS services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  icon TEXT,
  colorClass TEXT DEFAULT 'blue',
  "order" INTEGER DEFAULT 0,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- What We Do Section Settings
CREATE TABLE IF NOT EXISTS whatwedo_section (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  label TEXT DEFAULT 'ONE-STOP SOLUTION',
  title TEXT DEFAULT 'What we do',
  description TEXT DEFAULT 'Our web-based service allows you to scan your documents and file them with us for safe storage and easy retrieval from any internet enabled device.',
  ctaText TEXT DEFAULT 'Call us for a guided demonstration',
  buttonText TEXT DEFAULT 'Check out our live demo site',
  buttonLink TEXT DEFAULT '#demo',
  videoUrl TEXT DEFAULT 'https://www.youtube.com/embed/A0hbkovu_F8',
  videoTitle TEXT DEFAULT 'How we can help your business',
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Navigation Menu Items
CREATE TABLE IF NOT EXISTS navigation_menu (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  type TEXT DEFAULT 'link', -- 'link' or 'button'
  "order" INTEGER DEFAULT 0,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert Services Data
INSERT OR IGNORE INTO services (id, title, subtitle, icon, colorClass, "order", isActive) VALUES
(1, 'Version', 'Control', 'person_icon.png', 'pink', 1, 1),
(2, 'Data', 'Security', 'security_icon.png', 'orange', 2, 1),
(3, 'Collaboration', 'Made Easy', 'collaboration_icon.png', 'cyan', 3, 1);

-- Insert What We Do Section Settings
INSERT OR IGNORE INTO whatwedo_section (id, label, title, description, ctaText, buttonText, buttonLink, videoUrl, videoTitle) VALUES
(1, 'ONE-STOP SOLUTION', 'What we do', 'Our web-based service allows you to scan your documents and file them with us for safe storage and easy retrieval from any internet enabled device.', 'Call us for a guided demonstration', 'Check out our live demo site', '#demo', 'https://www.youtube.com/embed/A0hbkovu_F8', 'How we can help your business');

-- Insert Navigation Menu Items
INSERT OR IGNORE INTO navigation_menu (id, title, url, type, "order", isActive) VALUES
(1, 'Home', '/', 'link', 1, 1),
(2, 'What We DO', '/what-we-do', 'link', 2, 1),
(3, 'Contact Us', '/contact-us', 'link', 3, 1),
(4, 'Login', '/login', 'link', 4, 1),
(5, 'Free Trial', '/free-trial', 'button', 5, 1);

-- Update contact_section with missing data
UPDATE contact_section SET 
  headerTitle = 'Let''s have a conversation',
  headerSubtitle = 'We''re open to talking to good people. Just say hello, and we''ll start productive cooperation. Start your own success story.',
  formTitle = 'We''d love to hear from you',
  termsText = 'All the fields are required. By sending the form you agree to the Terms & Conditions and Privacy Policy.'
WHERE id = 1;