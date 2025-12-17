-- Create pages table
CREATE TABLE IF NOT EXISTS pages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  metaTitle TEXT,
  metaDescription TEXT,
  status TEXT DEFAULT 'draft',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create features table
CREATE TABLE IF NOT EXISTS features (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image TEXT,
  "order" INTEGER DEFAULT 0,
  isActive INTEGER DEFAULT 1,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Create contact_submissions table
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

-- Create site_settings table
CREATE TABLE IF NOT EXISTS site_settings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  siteName TEXT DEFAULT 'Premier Document Imaging Solutions',
  siteDescription TEXT DEFAULT 'The best way to store and retrieve your documents',
  contactEmail TEXT DEFAULT 'contact@premierdis.com',
  contactPhone TEXT DEFAULT '(816) 399-5434',
  contactTollFree TEXT DEFAULT '(888) 799-7473',
  contactAddress TEXT DEFAULT 'Premier Document Imaging Solutions\nP.O. Box 10300\nKansas City, MO 64190',
  socialFacebook TEXT,
  socialTwitter TEXT,
  socialLinkedin TEXT,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert default site settings
INSERT OR IGNORE INTO site_settings (id, siteName, siteDescription, contactEmail, contactPhone, contactTollFree, contactAddress)
VALUES (1, 'Premier Document Imaging Solutions', 'The best way to store and retrieve your documents', 'contact@premierdis.com', '(816) 399-5434', '(888) 799-7473', 'Premier Document Imaging Solutions\nP.O. Box 10300\nKansas City, MO 64190');

-- Insert sample features
INSERT OR IGNORE INTO features (id, title, description, "order", isActive) VALUES
(1, 'Envision The Extraordinary', 'Premier employs the latest SSL encryption using the SHA256 hash. The entire website is SSL encrypted at the highest extended validation that banks use. Even the PDF files themselves are stored encrypted with their own unique key for each file.', 1, 1),
(2, 'Your Data, Secured Within U.S. Borders', 'We block ALL internet traffic outside the United States. This means no one in other countries can even see what we exist! They can''t access our systems at all.', 2, 1),
(3, 'Fully Private Storage', 'Also, we don''t use any public cloud storage service like Amazon, Google Cloud, IBM Cloud, or Rackspace. These services are fine services but they are targets for hackers. We own all of the storage in our private cloud.', 3, 1),
(4, 'Officially Government-Approved', 'We''ve even obtained government-level security verification. This certifies us to do business with government agencies anywhere in the nation.', 4, 1);

-- Insert sample pages
INSERT OR IGNORE INTO pages (id, title, slug, content, status) VALUES
(1, 'Home', 'home', 'Welcome to Premier Document Imaging Solutions - The best way to store and retrieve your documents', 'published'),
(2, 'About Us', 'about', 'Premier Document Imaging Solutions provides secure document storage and imaging services.', 'published'),
(3, 'Services', 'services', 'Our comprehensive document management services include secure storage, retrieval, and imaging solutions.', 'published');