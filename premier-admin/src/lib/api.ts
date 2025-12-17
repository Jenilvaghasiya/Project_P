const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8787'

export interface Page {
  id: number
  title: string
  slug: string
  content: string
  metaTitle?: string
  metaDescription?: string
  status: 'draft' | 'published'
  createdAt: string
  updatedAt: string
}

export interface Feature {
  id: number
  title: string
  description: string
  image?: string
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ContactSubmission {
  id: number
  name: string
  email: string
  message: string
  status: 'new' | 'in-progress' | 'resolved'
  submittedAt: string
  createdAt: string
  updatedAt: string
}

export interface SiteSettings {
  id: number
  siteName: string
  siteDescription: string
  contactEmail: string
  contactPhone: string
  contactTollFree: string
  contactAddress: string
  socialFacebook?: string
  socialTwitter?: string
  socialLinkedin?: string
}

// API Functions
export const api = {
  // Pages
  async getPages(): Promise<Page[]> {
    const response = await fetch(`${API_BASE_URL}/api/pages`)
    const data = await response.json()
    return data.pages || []
  },

  async createPage(page: Omit<Page, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ success: boolean; id?: number }> {
    const response = await fetch(`${API_BASE_URL}/api/pages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(page)
    })
    return response.json()
  },

  async updatePage(id: number, page: Partial<Page>): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}/api/pages/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(page)
    })
    return response.json()
  },

  async deletePage(id: number): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}/api/pages/${id}`, {
      method: 'DELETE'
    })
    return response.json()
  },

  // Features
  async getFeatures(): Promise<Feature[]> {
    const response = await fetch(`${API_BASE_URL}/api/features`)
    const data = await response.json()
    return data.features || []
  },

  async createFeature(feature: Omit<Feature, 'id' | 'createdAt' | 'updatedAt'>): Promise<{ success: boolean; id?: number }> {
    const response = await fetch(`${API_BASE_URL}/api/features`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feature)
    })
    return response.json()
  },

  async updateFeature(id: number, feature: Partial<Feature>): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}/api/features/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(feature)
    })
    return response.json()
  },

  async deleteFeature(id: number): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}/api/features/${id}`, {
      method: 'DELETE'
    })
    return response.json()
  },

  // Contact Submissions
  async getContactSubmissions(): Promise<ContactSubmission[]> {
    const response = await fetch(`${API_BASE_URL}/api/contact-submissions`)
    const data = await response.json()
    return data.submissions || []
  },

  async updateContactStatus(id: number, status: ContactSubmission['status']): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}/api/contact-submissions/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    })
    return response.json()
  },

  // Site Settings
  async getSiteSettings(): Promise<SiteSettings | null> {
    const response = await fetch(`${API_BASE_URL}/api/site-settings`)
    const data = await response.json()
    return data.settings || null
  },

  async updateSiteSettings(settings: Partial<SiteSettings>): Promise<{ success: boolean }> {
    const response = await fetch(`${API_BASE_URL}/api/site-settings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settings)
    })
    return response.json()
  }
}