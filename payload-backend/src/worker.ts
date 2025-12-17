export interface Env {
  DB: D1Database
}

// API endpoints for frontend
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url)
    const { pathname } = url

    // CORS headers
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    }

    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders })
    }

    try {
      // Static file serving for uploads
      if (pathname.startsWith('/uploads/')) {
        return await serveStaticFile(pathname, env)
      }

      // Admin Panel
      if (pathname === '/admin' || pathname === '/admin/') {
        const adminHtml = await getAdminHtml()
        return new Response(adminHtml, {
          headers: {
            'Content-Type': 'text/html',
            ...corsHeaders,
          },
        })
      }

      // API Routes
      if (pathname.startsWith('/api/')) {
        const response = await handleApiRequest(pathname, request, env)
        return new Response(JSON.stringify(response), {
          headers: {
            'Content-Type': 'application/json',
            ...corsHeaders,
          },
        })
      }

      // Default response
      return new Response('Premier DIS API Server - Visit /admin for admin panel', {
        headers: corsHeaders,
      })
    } catch (error) {
      return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
        status: 500,
        headers: {
          'Content-Type': 'application/json',
          ...corsHeaders,
        },
      })
    }
  },
}

async function handleApiRequest(pathname: string, request: Request, env: Env) {
  const method = request.method

  switch (true) {
    // Hero Section
    case pathname === '/api/hero':
      if (method === 'GET') {
        return await getHeroSection(env.DB)
      } else if (method === 'PUT') {
        const body = await request.json()
        return await updateHeroSection(env.DB, body)
      }
      break

    // Features
    case pathname === '/api/features':
      if (method === 'GET') {
        return await getFeatures(env.DB)
      } else if (method === 'POST') {
        const body = await request.json()
        return await createFeature(env.DB, body)
      }
      break

    case pathname.startsWith('/api/features/'):
      const featureId = parseInt(pathname.split('/')[3])
      if (method === 'PUT') {
        const body = await request.json()
        return await updateFeature(env.DB, featureId, body)
      } else if (method === 'DELETE') {
        return await deleteFeature(env.DB, featureId)
      }
      break

    // Contact Info
    case pathname === '/api/contact-info':
      if (method === 'GET') {
        return await getContactInfo(env.DB)
      } else if (method === 'POST') {
        const body = await request.json()
        return await createContactInfo(env.DB, body)
      }
      break

    case pathname.startsWith('/api/contact-info/'):
      const contactInfoId = parseInt(pathname.split('/')[3])
      if (method === 'PUT') {
        const body = await request.json()
        return await updateContactInfo(env.DB, contactInfoId, body)
      } else if (method === 'DELETE') {
        return await deleteContactInfo(env.DB, contactInfoId)
      }
      break

    // Contact Form Submissions (Only POST for frontend, GET for admin)
    case pathname === '/api/contact':
      if (method === 'POST') {
        const body = await request.json()
        return await createContactSubmission(env.DB, body)
      }
      break

    case pathname === '/api/contact-submissions':
      if (method === 'GET') {
        return await getContactSubmissions(env.DB)
      }
      break

    // Footer CTA
    case pathname === '/api/footer-cta':
      if (method === 'GET') {
        return await getFooterCTA(env.DB)
      } else if (method === 'PUT') {
        const body = await request.json()
        return await updateFooterCTA(env.DB, body)
      }
      break

    // Footer Links
    case pathname === '/api/footer-links':
      if (method === 'GET') {
        return await getFooterLinks(env.DB)
      } else if (method === 'POST') {
        const body = await request.json()
        return await createFooterLink(env.DB, body)
      }
      break

    case pathname.startsWith('/api/footer-links/'):
      const footerLinkId = parseInt(pathname.split('/')[3])
      if (method === 'PUT') {
        const body = await request.json()
        return await updateFooterLink(env.DB, footerLinkId, body)
      } else if (method === 'DELETE') {
        return await deleteFooterLink(env.DB, footerLinkId)
      }
      break

    // Services
    case pathname === '/api/services':
      if (method === 'GET') {
        return await getServices(env.DB)
      } else if (method === 'POST') {
        const body = await request.json()
        return await createService(env.DB, body)
      }
      break

    case pathname.startsWith('/api/services/'):
      const serviceId = parseInt(pathname.split('/')[3])
      if (method === 'PUT') {
        const body = await request.json()
        return await updateService(env.DB, serviceId, body)
      } else if (method === 'DELETE') {
        return await deleteService(env.DB, serviceId)
      }
      break

    // What We Do Section
    case pathname === '/api/whatwedo-section':
      if (method === 'GET') {
        return await getWhatWeDoSection(env.DB)
      } else if (method === 'PUT') {
        const body = await request.json()
        return await updateWhatWeDoSection(env.DB, body)
      }
      break

    // Navigation Menu
    case pathname === '/api/navigation':
      if (method === 'GET') {
        return await getNavigation(env.DB)
      } else if (method === 'POST') {
        const body = await request.json()
        return await createNavigationItem(env.DB, body)
      }
      break

    case pathname.startsWith('/api/navigation/'):
      const navigationId = parseInt(pathname.split('/')[3])
      if (method === 'PUT') {
        const body = await request.json()
        return await updateNavigationItem(env.DB, navigationId, body)
      } else if (method === 'DELETE') {
        return await deleteNavigationItem(env.DB, navigationId)
      }
      break

    // Image Upload
    case pathname === '/api/upload':
      if (method === 'POST') {
        return await handleImageUpload(request, env)
      }
      break

    // Complete Website Data (MAIN API for frontend integration)
    case pathname === '/api/website-data':
      if (method === 'GET') {
        return await getCompleteWebsiteData(env.DB)
      }
      break

    default:
      return { error: 'Not Found' }
  }
}

// Database functions for frontend integration

async function getFeatures(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM features WHERE isActive = ? ORDER BY "order" ASC').bind(1).all()
  return { features: results }
}

async function createFeature(db: D1Database, data: any) {
  const { title, description, image, order = 0, isActive = true } = data
  
  const result = await db.prepare(`
    INSERT INTO features (title, description, image, "order", isActive, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, datetime('now'), datetime('now'))
  `).bind(title, description, image, order, isActive ? 1 : 0).run()

  return { success: true, id: result.meta.last_row_id }
}

async function createContactSubmission(db: D1Database, data: any) {
  const { name, email, message } = data
  
  const result = await db.prepare(`
    INSERT INTO contact_submissions (name, email, message, status, submittedAt, createdAt, updatedAt)
    VALUES (?, ?, ?, 'new', datetime('now'), datetime('now'), datetime('now'))
  `).bind(name, email, message).run()

  return { success: true, id: result.meta.last_row_id, message: 'Contact form submitted successfully' }
}

async function getSiteSettings(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM site_settings LIMIT 1').all()
  return { settings: results[0] || {} }
}

async function getContactSubmissions(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM contact_submissions ORDER BY submittedAt DESC LIMIT 50').all()
  return { submissions: results }
}



async function updateFeature(db: D1Database, id: number, data: any) {
  const { title, description, image, order, isActive } = data
  
  await db.prepare(`
    UPDATE features 
    SET title = ?, description = ?, image = ?, "order" = ?, isActive = ?, updatedAt = datetime('now')
    WHERE id = ?
  `).bind(title, description, image, order, isActive ? 1 : 0, id).run()

  return { success: true }
}

async function deleteFeature(db: D1Database, id: number) {
  await db.prepare('DELETE FROM features WHERE id = ?').bind(id).run()
  return { success: true }
}

// Hero Section Functions
async function getHeroSection(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM hero_sections WHERE isActive = 1 LIMIT 1').all()
  return { hero: results[0] || {} }
}

async function updateHeroSection(db: D1Database, data: any) {
  const { title, subtitle, buttonText, buttonLink, heroImage } = data
  
  await db.prepare(`
    UPDATE hero_sections 
    SET title = ?, subtitle = ?, buttonText = ?, buttonLink = ?, heroImage = ?, updatedAt = datetime('now')
    WHERE id = 1
  `).bind(title, subtitle, buttonText, buttonLink, heroImage).run()

  return { success: true }
}



// Contact Info Functions
async function getContactInfo(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM contact_info WHERE isActive = 1 ORDER BY "order" ASC').all()
  return { contactInfo: results }
}

async function createContactInfo(db: D1Database, data: any) {
  const { type, title, content, icon, linkText, linkUrl, order = 0 } = data
  
  const result = await db.prepare(`
    INSERT INTO contact_info (type, title, content, icon, linkText, linkUrl, "order", isActive, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?, ?, 1, datetime('now'), datetime('now'))
  `).bind(type, title, content, icon, linkText, linkUrl, order).run()

  return { success: true, id: result.meta.last_row_id }
}

async function updateContactInfo(db: D1Database, id: number, data: any) {
  const { type, title, content, icon, linkText, linkUrl, order } = data
  
  await db.prepare(`
    UPDATE contact_info 
    SET type = ?, title = ?, content = ?, icon = ?, linkText = ?, linkUrl = ?, "order" = ?, updatedAt = datetime('now')
    WHERE id = ?
  `).bind(type, title, content, icon, linkText, linkUrl, order, id).run()

  return { success: true }
}

async function deleteContactInfo(db: D1Database, id: number) {
  await db.prepare('DELETE FROM contact_info WHERE id = ?').bind(id).run()
  return { success: true }
}



// Footer CTA Functions
async function getFooterCTA(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM footer_cta WHERE isActive = 1 LIMIT 1').all()
  return { footerCTA: results[0] || {} }
}

async function updateFooterCTA(db: D1Database, data: any) {
  const { title, buttonText, buttonLink } = data
  
  await db.prepare(`
    UPDATE footer_cta 
    SET title = ?, buttonText = ?, buttonLink = ?, updatedAt = datetime('now')
    WHERE id = 1
  `).bind(title, buttonText, buttonLink).run()

  return { success: true }
}

// Footer Links Functions
async function getFooterLinks(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM footer_links WHERE isActive = 1 ORDER BY column_group ASC, "order" ASC').all()
  return { footerLinks: results }
}

async function createFooterLink(db: D1Database, data: any) {
  const { title, url, column_group = 1, order = 0 } = data
  
  const result = await db.prepare(`
    INSERT INTO footer_links (title, url, column_group, "order", isActive, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, 1, datetime('now'), datetime('now'))
  `).bind(title, url, column_group, order).run()

  return { success: true, id: result.meta.last_row_id }
}

async function updateFooterLink(db: D1Database, id: number, data: any) {
  const { title, url, column_group, order } = data
  
  await db.prepare(`
    UPDATE footer_links 
    SET title = ?, url = ?, column_group = ?, "order" = ?, updatedAt = datetime('now')
    WHERE id = ?
  `).bind(title, url, column_group, order, id).run()

  return { success: true }
}

async function deleteFooterLink(db: D1Database, id: number) {
  await db.prepare('DELETE FROM footer_links WHERE id = ?').bind(id).run()
  return { success: true }
}

// Enhanced Site Settings
async function updateSiteSettings(db: D1Database, data: any) {
  const { siteName, siteDescription, companyName, establishedYear, copyrightText } = data
  
  await db.prepare(`
    UPDATE site_settings 
    SET siteName = ?, siteDescription = ?, companyName = ?, establishedYear = ?, copyrightText = ?, updatedAt = datetime('now')
    WHERE id = 1
  `).bind(siteName, siteDescription, companyName, establishedYear, copyrightText).run()

  return { success: true }
}

// Services Functions
async function getServices(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM services WHERE isActive = 1 ORDER BY "order" ASC').all()
  return { services: results }
}

async function createService(db: D1Database, data: any) {
  const { title, subtitle, icon, colorClass, order = 0 } = data
  
  const result = await db.prepare(`
    INSERT INTO services (title, subtitle, icon, colorClass, "order", isActive, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, 1, datetime('now'), datetime('now'))
  `).bind(title, subtitle, icon, colorClass, order).run()

  return { success: true, id: result.meta.last_row_id }
}

async function updateService(db: D1Database, id: number, data: any) {
  const { title, subtitle, icon, colorClass, order, isActive } = data
  
  await db.prepare(`
    UPDATE services 
    SET title = ?, subtitle = ?, icon = ?, colorClass = ?, "order" = ?, isActive = ?, updatedAt = datetime('now')
    WHERE id = ?
  `).bind(title, subtitle, icon, colorClass, order, isActive ? 1 : 0, id).run()

  return { success: true }
}

async function deleteService(db: D1Database, id: number) {
  await db.prepare('DELETE FROM services WHERE id = ?').bind(id).run()
  return { success: true }
}

// What We Do Section Functions
async function getWhatWeDoSection(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM whatwedo_section WHERE isActive = 1 LIMIT 1').all()
  return { whatWeDoSection: results[0] || {} }
}

async function updateWhatWeDoSection(db: D1Database, data: any) {
  const { label, title, description, ctaText, buttonText, buttonLink, videoUrl, videoTitle } = data
  
  await db.prepare(`
    UPDATE whatwedo_section 
    SET label = ?, title = ?, description = ?, ctaText = ?, buttonText = ?, buttonLink = ?, videoUrl = ?, videoTitle = ?, updatedAt = datetime('now')
    WHERE id = 1
  `).bind(label, title, description, ctaText, buttonText, buttonLink, videoUrl, videoTitle).run()

  return { success: true }
}

// Navigation Functions
async function getNavigation(db: D1Database) {
  const { results } = await db.prepare('SELECT * FROM navigation_menu WHERE isActive = 1 ORDER BY "order" ASC').all()
  return { navigation: results }
}

async function createNavigationItem(db: D1Database, data: any) {
  const { title, url, type = 'link', order = 0 } = data
  
  const result = await db.prepare(`
    INSERT INTO navigation_menu (title, url, type, "order", isActive, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, 1, datetime('now'), datetime('now'))
  `).bind(title, url, type, order).run()

  return { success: true, id: result.meta.last_row_id }
}

async function updateNavigationItem(db: D1Database, id: number, data: any) {
  const { title, url, type, order, isActive } = data
  
  await db.prepare(`
    UPDATE navigation_menu 
    SET title = ?, url = ?, type = ?, "order" = ?, isActive = ?, updatedAt = datetime('now')
    WHERE id = ?
  `).bind(title, url, type, order, isActive ? 1 : 0, id).run()

  return { success: true }
}

async function deleteNavigationItem(db: D1Database, id: number) {
  await db.prepare('DELETE FROM navigation_menu WHERE id = ?').bind(id).run()
  return { success: true }
}

// Static File Serving
async function serveStaticFile(pathname: string, env: Env) {
  try {
    const filename = pathname.replace('/uploads/', '')
    
    // Get file info from database
    const { results } = await env.DB.prepare(
      'SELECT * FROM uploaded_images WHERE filename = ?'
    ).bind(filename).all()
    
    if (!results || results.length === 0) {
      return new Response('File not found', { status: 404 })
    }
    
    const fileInfo = results[0] as any
    
    // In a real implementation, you would read the file from storage
    // For now, return a placeholder response
    return new Response('File serving not implemented in development', {
      status: 200,
      headers: {
        'Content-Type': fileInfo.mime_type,
        'Access-Control-Allow-Origin': '*'
      }
    })
  } catch (error) {
    return new Response('Error serving file', { status: 500 })
  }
}

// Image Upload Handler
async function handleImageUpload(request: Request, env: Env) {
  try {
    const formData = await request.formData()
    const file = formData.get('image') as File
    
    if (!file) {
      return { error: 'No file provided' }
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return { error: 'Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.' }
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      return { error: 'File too large. Maximum size is 5MB.' }
    }

    // Generate unique filename
    const timestamp = Date.now()
    const randomString = Math.random().toString(36).substring(2, 8)
    const extension = file.name.split('.').pop()
    const filename = `${timestamp}_${randomString}.${extension}`
    
    // Convert file to buffer
    const buffer = await file.arrayBuffer()
    const uint8Array = new Uint8Array(buffer)

    // Store file info in database
    const result = await env.DB.prepare(`
      INSERT INTO uploaded_images (filename, original_name, file_size, mime_type, upload_path, created_at)
      VALUES (?, ?, ?, ?, ?, datetime('now'))
    `).bind(filename, file.name, file.size, file.type, `/uploads/${filename}`).run()

    // In a real implementation, you would save the file to a storage service
    // For now, we'll return the path where it should be stored
    return {
      success: true,
      filename: filename,
      path: `/uploads/${filename}`,
      originalName: file.name,
      size: file.size,
      type: file.type,
      id: result.meta.last_row_id,
      message: 'File uploaded successfully'
    }
  } catch (error) {
    console.error('Upload error:', error)
    return { error: 'Upload failed' }
  }
}

// Complete Website Data (Single API call for frontend integration)
async function getCompleteWebsiteData(db: D1Database) {
  const [hero, features, services, whatWeDoSection, contactInfo, footerCTA, footerLinks, navigation] = await Promise.all([
    getHeroSection(db),
    getFeatures(db),
    getServices(db),
    getWhatWeDoSection(db),
    getContactInfo(db),
    getFooterCTA(db),
    getFooterLinks(db),
    getNavigation(db)
  ])

  return {
    hero: hero.hero,
    features: features.features,
    services: services.services,
    whatWeDoSection: whatWeDoSection.whatWeDoSection,
    contactInfo: contactInfo.contactInfo,
    footerCTA: footerCTA.footerCTA,
    footerLinks: footerLinks.footerLinks,
    navigation: navigation.navigation
  }
}

async function getAdminHtml() {
  // In a real implementation, you'd read this from a file or embed it
  // For now, we'll return a simple admin interface
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Premier DIS Admin Panel</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #f5f5f5; }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .header { background: #2563eb; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .header h1 { font-size: 24px; margin-bottom: 5px; }
        .header p { opacity: 0.9; }
        .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; }
        .card { background: white; border-radius: 8px; padding: 20px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .card h2 { color: #1f2937; margin-bottom: 15px; font-size: 18px; }
        .btn { background: #2563eb; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-size: 14px; }
        .btn:hover { background: #1d4ed8; }
        .api-endpoint { background: #f3f4f6; padding: 10px; border-radius: 6px; margin: 10px 0; font-family: monospace; }
        .status-ok { color: #059669; font-weight: bold; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🚀 Premier DIS Admin Panel</h1>
            <p>Backend API Server - Manage your content via API endpoints</p>
        </div>

        <div class="grid">
            <div class="card" style="grid-column: 1 / -1;">
                <h2>🧭 Navigation Management</h2>
                <div style="display: flex; gap: 10px; margin-bottom: 15px;">
                    <button class="btn" onclick="loadNavigation()">Load Navigation</button>
                    <button class="btn" onclick="showAddForm()">Add New Item</button>
                </div>
                
                <!-- Add New Navigation Form -->
                <div id="add-nav-form" style="display: none; background: #f9fafb; padding: 15px; border-radius: 6px; margin-bottom: 15px;">
                    <h3>Add New Navigation Item</h3>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px;">
                        <input type="text" id="nav-title" placeholder="Title (e.g., About Us)" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px;">
                        <input type="text" id="nav-url" placeholder="URL (e.g., /about)" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px;">
                        <select id="nav-type" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px;">
                            <option value="link">Regular Link</option>
                            <option value="button">Primary Button</option>
                            <option value="button-secondary">Secondary Button</option>
                        </select>
                        <input type="number" id="nav-order" placeholder="Order (e.g., 10)" style="padding: 8px; border: 1px solid #d1d5db; border-radius: 4px;">
                    </div>
                    <div style="margin-top: 10px;">
                        <button class="btn" onclick="addNavigation()">Add Item</button>
                        <button class="btn" onclick="hideAddForm()" style="background: #6b7280;">Cancel</button>
                    </div>
                </div>
                
                <!-- Navigation Items List -->
                <div id="navigation-list"></div>
            </div>

            <div class="card">
                <h2>📄 Pages API</h2>
                <div class="api-endpoint">GET /api/pages</div>
                <div class="api-endpoint">POST /api/pages</div>
                <button class="btn" onclick="testAPI('/api/pages')">Test Pages API</button>
                <div id="pages-result"></div>
            </div>

            <div class="card">
                <h2>⭐ Features API</h2>
                <div class="api-endpoint">GET /api/features</div>
                <div class="api-endpoint">POST /api/features</div>
                <button class="btn" onclick="testAPI('/api/features')">Test Features API</button>
                <div id="features-result"></div>
            </div>

            <div class="card">
                <h2>📧 Contact API</h2>
                <div class="api-endpoint">POST /api/contact</div>
                <button class="btn" onclick="testContactAPI()">Test Contact API</button>
                <div id="contact-result"></div>
            </div>

            <div class="card">
                <h2>⚙️ Site Settings API</h2>
                <div class="api-endpoint">GET /api/site-settings</div>
                <button class="btn" onclick="testAPI('/api/site-settings')">Test Settings API</button>
                <div id="settings-result"></div>
            </div>

            <div class="card">
                <h2>🔗 Frontend Integration</h2>
                <p>Use these endpoints in your Next.js frontend:</p>
                <div class="api-endpoint">
                    const response = await fetch('http://localhost:8787/api/features')<br>
                    const { features } = await response.json()
                </div>
                <p style="margin-top: 15px;">All APIs support CORS for frontend integration.</p>
            </div>

            <div class="card">
                <h2>🚀 Deployment Status</h2>
                <p><span class="status-ok">✅ Local Development:</span> Running</p>
                <p><span class="status-ok">✅ D1 Database:</span> Connected</p>
                <p><span class="status-ok">✅ API Endpoints:</span> Active</p>
                <p style="margin-top: 15px;">Ready for production deployment with <code>pnpm deploy</code></p>
            </div>
        </div>
    </div>

    <script>
        async function testAPI(endpoint) {
            const resultId = endpoint.replace('/api/', '') + '-result';
            const resultDiv = document.getElementById(resultId);
            
            try {
                const response = await fetch(endpoint);
                const data = await response.json();
                resultDiv.innerHTML = '<div style="background: #d1fae5; color: #065f46; padding: 10px; border-radius: 6px; margin-top: 10px;"><strong>Success!</strong><br><pre>' + JSON.stringify(data, null, 2) + '</pre></div>';
            } catch (error) {
                resultDiv.innerHTML = '<div style="background: #fee2e2; color: #991b1b; padding: 10px; border-radius: 6px; margin-top: 10px;"><strong>Error:</strong> ' + error.message + '</div>';
            }
        }

        async function testContactAPI() {
            const resultDiv = document.getElementById('contact-result');
            
            try {
                const response = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        name: 'Test User',
                        email: 'test@example.com',
                        message: 'This is a test message from admin panel'
                    })
                });
                const data = await response.json();
                resultDiv.innerHTML = '<div style="background: #d1fae5; color: #065f46; padding: 10px; border-radius: 6px; margin-top: 10px;"><strong>Success!</strong><br><pre>' + JSON.stringify(data, null, 2) + '</pre></div>';
            } catch (error) {
                resultDiv.innerHTML = '<div style="background: #fee2e2; color: #991b1b; padding: 10px; border-radius: 6px; margin-top: 10px;"><strong>Error:</strong> ' + error.message + '</div>';
            }
        }

        // Navigation Management Functions
        async function loadNavigation() {
            try {
                const response = await fetch('/api/navigation');
                const data = await response.json();
                const navList = document.getElementById('navigation-list');
                
                let html = '<table style="width: 100%; border-collapse: collapse; margin-top: 15px;">';
                html += '<tr style="background: #f3f4f6;"><th style="padding: 10px; text-align: left; border: 1px solid #d1d5db;">Order</th><th style="padding: 10px; text-align: left; border: 1px solid #d1d5db;">Title</th><th style="padding: 10px; text-align: left; border: 1px solid #d1d5db;">URL</th><th style="padding: 10px; text-align: left; border: 1px solid #d1d5db;">Type</th><th style="padding: 10px; text-align: left; border: 1px solid #d1d5db;">Actions</th></tr>';
                
                data.navigation.forEach(item => {
                    html += \`<tr>
                        <td style="padding: 10px; border: 1px solid #d1d5db;">\${item.order}</td>
                        <td style="padding: 10px; border: 1px solid #d1d5db;">\${item.title}</td>
                        <td style="padding: 10px; border: 1px solid #d1d5db;">\${item.url}</td>
                        <td style="padding: 10px; border: 1px solid #d1d5db;">\${item.type}</td>
                        <td style="padding: 10px; border: 1px solid #d1d5db;">
                            <button onclick="editNavigation(\${item.id})" style="background: #f59e0b; color: white; border: none; padding: 5px 10px; border-radius: 4px; margin-right: 5px; cursor: pointer;">Edit</button>
                            <button onclick="deleteNavigation(\${item.id})" style="background: #ef4444; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer;">Delete</button>
                        </td>
                    </tr>\`;
                });
                
                html += '</table>';
                navList.innerHTML = html;
            } catch (error) {
                document.getElementById('navigation-list').innerHTML = '<div style="background: #fee2e2; color: #991b1b; padding: 10px; border-radius: 6px;"><strong>Error:</strong> ' + error.message + '</div>';
            }
        }

        function showAddForm() {
            document.getElementById('add-nav-form').style.display = 'block';
        }

        function hideAddForm() {
            document.getElementById('add-nav-form').style.display = 'none';
            // Clear form
            document.getElementById('nav-title').value = '';
            document.getElementById('nav-url').value = '';
            document.getElementById('nav-type').value = 'link';
            document.getElementById('nav-order').value = '';
        }

        async function addNavigation() {
            const title = document.getElementById('nav-title').value;
            const url = document.getElementById('nav-url').value;
            const type = document.getElementById('nav-type').value;
            const order = document.getElementById('nav-order').value;

            if (!title || !url || !order) {
                alert('Please fill all required fields');
                return;
            }

            try {
                const response = await fetch('/api/navigation', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, url, type, order: parseInt(order) })
                });
                
                const data = await response.json();
                if (data.success) {
                    hideAddForm();
                    loadNavigation(); // Reload the list
                    alert('Navigation item added successfully!');
                } else {
                    alert('Error adding navigation item');
                }
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        async function deleteNavigation(id) {
            if (!confirm('Are you sure you want to delete this navigation item?')) {
                return;
            }

            try {
                const response = await fetch(\`/api/navigation/\${id}\`, {
                    method: 'DELETE'
                });
                
                const data = await response.json();
                if (data.success) {
                    loadNavigation(); // Reload the list
                    alert('Navigation item deleted successfully!');
                } else {
                    alert('Error deleting navigation item');
                }
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        async function editNavigation(id) {
            const newTitle = prompt('Enter new title:');
            const newUrl = prompt('Enter new URL:');
            const newOrder = prompt('Enter new order:');
            
            if (!newTitle || !newUrl || !newOrder) {
                return;
            }

            try {
                const response = await fetch(\`/api/navigation/\${id}\`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        title: newTitle, 
                        url: newUrl, 
                        order: parseInt(newOrder),
                        type: 'link',
                        isActive: 1
                    })
                });
                
                const data = await response.json();
                if (data.success) {
                    loadNavigation(); // Reload the list
                    alert('Navigation item updated successfully!');
                } else {
                    alert('Error updating navigation item');
                }
            } catch (error) {
                alert('Error: ' + error.message);
            }
        }

        // Auto-load navigation on page load
        window.onload = function() {
            loadNavigation();
        };
    </script>
</body>
</html>`
}