-- Drop existing tables to recreate with enhanced schema
DROP TABLE IF EXISTS pages;
DROP TABLE IF EXISTS features;
DROP TABLE IF EXISTS contact_submissions;
DROP TABLE IF EXISTS site_settings;

-- Enhanced Hero Section table
CREATE TABLE IF NOT EXISTS hero_sections (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  subtitle TEXT,
  buttonText TEXT,
  buttonLink TEXT,
  heroImage TEXT,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Enhanced Features table with layout support
CREATE TABLE IF NOT EXISTS features (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  imageAlt TEXT,
  layout TEXT DEFAULT 'left', -- 'left' or 'right'
  "order" INTEGER DEFAULT 0,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Features Section Settings
CREATE TABLE IF NOT EXISTS features_section (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  mainTitle TEXT DEFAULT 'Everything in One Place',
  mainSubtitle TEXT DEFAULT 'We go further than all of our competitors.',
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Enhanced Contact Information
CREATE TABLE IF NOT EXISTS contact_info (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  type TEXT NOT NULL, -- 'location', 'email', 'phone'
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  icon TEXT,
  linkText TEXT,
  linkUrl TEXT,
  "order" INTEGER DEFAULT 0,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Contact Form Submissions
CREATE TABLE IF NOT EXISTS contact_submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  submittedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Contact Section Settings
CREATE TABLE IF NOT EXISTS contact_section (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  headerTitle TEXT DEFAULT 'Let''s have a conversation',
  headerSubtitle TEXT DEFAULT 'We''re open to talking to good people. Just say hello, and we''ll start productive cooperation. Start your own success story.',
  formTitle TEXT DEFAULT 'We''d love to hear from you',
  termsText TEXT DEFAULT 'All the fields are required. By sending the form you agree to the Terms & Conditions and Privacy Policy.',
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Footer CTA Section
CREATE TABLE IF NOT EXISTS footer_cta (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT DEFAULT 'Ready to get started with Premier?',
  buttonText TEXT DEFAULT 'Get a Consultation',
  buttonLink TEXT DEFAULT '#',
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Footer Navigation Links
CREATE TABLE IF NOT EXISTS footer_links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  column_group INTEGER DEFAULT 1, -- 1 or 2 for two columns
  "order" INTEGER DEFAULT 0,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- General Site Settings
CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  siteName TEXT DEFAULT 'Premier Document Imaging Solutions',
  siteDescription TEXT DEFAULT 'The best way to store and retrieve your documents',
  companyName TEXT DEFAULT 'JCAR LLC dba Premier Document Imaging Solutions',
  establishedYear INTEGER DEFAULT 2007,
  copyrightText TEXT DEFAULT 'Made with love for great people.',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert default Hero Section
INSERT OR IGNORE INTO hero_sections (id, title, subtitle, buttonText, buttonLink, heroImage) VALUES
(1, 'Premier Document Imaging Solutions', 'THE BEST WAY TO STORE AND RETRIEVE YOUR DOCUMENTS', 'Check out our live demo site', '#demo', 'hero_image.png');

-- Insert Features Section Settings
INSERT OR IGNORE INTO features_section (id, mainTitle, mainSubtitle) VALUES
(1, 'Everything in One Place', 'We go further than all of our competitors.');

-- Insert Features with layout
INSERT OR IGNORE INTO features (id, title, description, image, imageAlt, layout, "order", isActive) VALUES
(1, 'Envision The Extraordinary', 'Premier employs the latest SSL encryption using the SHA256 hash. The entire website is SSL encrypted at the highest extended validation that banks use. Even the PDF files themselves are stored encrypted with their own unique key for each file.', 'extraordinary_image.png', 'Envision The Extraordinary', 'left', 1, 1),
(2, 'Your Data, Secured Within U.S. Borders', 'We block ALL internet traffic outside the United States. This means no one in other countries can even see what we exist! They can''t access our systems at all.', 'secured_image.png', 'Your Data, Secured Within U.S. Borders', 'right', 2, 1),
(3, 'Fully Private Storage', 'Also, we don''t use any public cloud storage service like Amazon, Google Cloud, IBM Cloud, or Rackspace. These services are fine services but they are targets for hackers. We own all of the storage in our private cloud. You enter into an agreement with us and only us we another party (so you don''t have others).', 'fully_private_storage.png', 'Fully Private Storage', 'left', 3, 1),
(4, 'Officially Government-Approved', 'We''ve even obtained government-level security verification. This certifies us to do business with government agencies anywhere in the nation.', 'approved_image.png', 'Officially Government-Approved', 'right', 4, 1);

-- Insert Contact Information
INSERT OR IGNORE INTO contact_info (id, type, title, content, icon, linkText, "order", isActive) VALUES
(1, 'location', 'Drop us a line', 'Premier Document Imaging Solutions\nP.O. Box 10300\nKansas City, MO 64190', 'location_logo.png', 'See Map', 1, 1),
(2, 'email', 'Email', 'contact@premierdis.com', 'message_logo.png', 'Say Hello', 2, 1),
(3, 'phone', 'Call', '(816) 399-5434 (Local)\n(888) 799-7473 (Toll Free)', 'phone_logo.png', 'Call now', 3, 1);

-- Insert Contact Section Settings
INSERT OR IGNORE INTO contact_section (id, headerTitle, headerSubtitle, formTitle, termsText) VALUES
(1, 'Let''s have a conversation', 'We''re open to talking to good people. Just say hello, and we''ll start productive cooperation. Start your own success story.', 'We''d love to hear from you', 'All the fields are required. By sending the form you agree to the Terms & Conditions and Privacy Policy.');

-- Insert Footer CTA
INSERT OR IGNORE INTO footer_cta (id, title, buttonText, buttonLink) VALUES
(1, 'Ready to get started with Premier?', 'Get a Consultation', '#consultation');

-- Insert Footer Links
INSERT OR IGNORE INTO footer_links (id, title, url, column_group, "order", isActive) VALUES
(1, 'Home', '/', 1, 1, 1),
(2, 'What We DO', '/what-we-do', 1, 2, 1),
(3, 'Contact Us', '/contact-us', 1, 3, 1),
(4, 'Login', '/login', 1, 4, 1),
(5, 'Get A Free Trial', '/trial', 1, 5, 1),
(6, 'Privacy', '/privacy', 2, 1, 1),
(7, 'Compliance', '/compliance', 2, 2, 1),
(8, 'Network Policy', '/network-policy', 2, 3, 1),
(9, 'Government Capability Statement', '/government-capability', 2, 4, 1),
(10, 'Scanner Software', '/scanner-software', 2, 5, 1),
(11, 'Remote Support', '/remote-support', 2, 6, 1);

-- Insert Site Settings
INSERT OR IGNORE INTO site_settings (id, siteName, siteDescription, companyName, establishedYear, copyrightText) VALUES
(1, 'Premier Document Imaging Solutions', 'The best way to store and retrieve your documents', 'JCAR LLC dba Premier Document Imaging Solutions', 2007, 'Made with love for great people.');