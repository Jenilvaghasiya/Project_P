'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { Plus, Edit, Trash2 } from 'lucide-react'

interface FooterCTA {
  id: number
  title: string
  buttonText: string
  buttonLink: string
  isActive: boolean
}

interface FooterLink {
  id: number
  title: string
  url: string
  column_group: number
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export default function FooterManagement() {
  const [footerCTA, setFooterCTA] = useState<FooterCTA | null>(null)
  const [footerLinks, setFooterLinks] = useState<FooterLink[]>([])
  const [loading, setLoading] = useState(true)
  const [showCTAForm, setShowCTAForm] = useState(false)
  const [showLinkForm, setShowLinkForm] = useState(false)
  const [editingLink, setEditingLink] = useState<FooterLink | null>(null)
  const [message, setMessage] = useState('')
  const [linkFormData, setLinkFormData] = useState({
    title: '',
    url: '',
    column_group: 1,
    order: 0
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [ctaRes, linksRes] = await Promise.all([
        fetch('http://localhost:8787/api/footer-cta'),
        fetch('http://localhost:8787/api/footer-links')
      ])
      
      const ctaData = await ctaRes.json()
      const linksData = await linksRes.json()
      
      setFooterCTA(ctaData.footerCTA)
      setFooterLinks(linksData.footerLinks || [])
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleCTAUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!footerCTA) return

    try {
      const response = await fetch('http://localhost:8787/api/footer-cta', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(footerCTA)
      })

      const result = await response.json()
      if (result.success) {
        setShowCTAForm(false)
        setMessage('Footer CTA updated successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error updating CTA:', error)
    }
  }

  function handleEditLink(link: FooterLink) {
    setEditingLink(link)
    setLinkFormData({
      title: link.title,
      url: link.url,
      column_group: link.column_group,
      order: link.order
    })
    setShowLinkForm(true)
  }

  function handleAddLink() {
    setEditingLink(null)
    setLinkFormData({
      title: '',
      url: '',
      column_group: 1,
      order: footerLinks.length + 1
    })
    setShowLinkForm(true)
  }

  async function handleLinkSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    try {
      const url = editingLink 
        ? `http://localhost:8787/api/footer-links/${editingLink.id}`
        : 'http://localhost:8787/api/footer-links'
      
      const method = editingLink ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(linkFormData)
      })

      const result = await response.json()
      if (result.success) {
        setShowLinkForm(false)
        loadData()
        setMessage('Footer link saved successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving link:', error)
      setMessage('Error saving footer link')
    }
  }

  async function handleDeleteLink(id: number) {
    if (confirm('Are you sure you want to delete this footer link?')) {
      try {
        const response = await fetch(`http://localhost:8787/api/footer-links/${id}`, {
          method: 'DELETE'
        })
        
        const result = await response.json()
        if (result.success) {
          loadData()
          setMessage('Footer link deleted successfully!')
          setTimeout(() => setMessage(''), 3000)
        }
      } catch (error) {
        console.error('Error deleting link:', error)
      }
    }
  }

  const groupedLinks = footerLinks.reduce((acc, link) => {
    if (!acc[link.column_group]) {
      acc[link.column_group] = []
    }
    acc[link.column_group].push(link)
    return acc
  }, {} as Record<number, FooterLink[]>)

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-lg">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Footer Management" 
          subtitle="Manage footer CTA and navigation links"
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {message && (
            <div className={`mb-4 p-4 rounded-md ${
              message.includes('Error') 
                ? 'bg-red-50 text-red-700 border border-red-200' 
                : 'bg-green-50 text-green-700 border border-green-200'
            }`}>
              {message}
            </div>
          )}

          {/* Footer CTA Section */}
          <div className="mb-8 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Footer Call-to-Action</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Main CTA section at the top of the footer
                </p>
              </div>
              <button
                onClick={() => setShowCTAForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Edit CTA
              </button>
            </div>
            
            <div className="p-6">
              <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-6 text-white">
                <h4 className="text-2xl font-bold mb-4">
                  {footerCTA?.title || 'Loading...'}
                </h4>
                <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  {footerCTA?.buttonText || 'Button Text'}
                </button>
              </div>
            </div>
          </div>

          {/* Footer Links Section */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Footer Navigation Links</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Manage footer navigation organized in columns
                </p>
              </div>
              <button
                onClick={handleAddLink}
                className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Link
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[1, 2].map(columnGroup => (
                  <div key={columnGroup}>
                    <h4 className="text-lg font-semibold text-gray-900 mb-4">
                      Column {columnGroup}
                    </h4>
                    <div className="space-y-3">
                      {(groupedLinks[columnGroup] || [])
                        .sort((a, b) => a.order - b.order)
                        .map((link) => (
                        <div key={link.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                          <div>
                            <div className="font-medium text-gray-900">{link.title}</div>
                            <div className="text-sm text-gray-500">{link.url}</div>
                            <div className="text-xs text-gray-400">Order: {link.order}</div>
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditLink(link)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteLink(link.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                      
                      {(!groupedLinks[columnGroup] || groupedLinks[columnGroup].length === 0) && (
                        <div className="text-gray-500 text-center py-4">
                          No links in this column
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Form Modal */}
          {showCTAForm && footerCTA && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Edit Footer CTA
                  </h3>
                  
                  <form onSubmit={handleCTAUpdate} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Title</label>
                      <input
                        type="text"
                        value={footerCTA.title}
                        onChange={(e) => setFooterCTA({ ...footerCTA, title: e.target.value })}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Button Text</label>
                        <input
                          type="text"
                          value={footerCTA.buttonText}
                          onChange={(e) => setFooterCTA({ ...footerCTA, buttonText: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Button Link</label>
                        <input
                          type="text"
                          value={footerCTA.buttonLink}
                          onChange={(e) => setFooterCTA({ ...footerCTA, buttonLink: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowCTAForm(false)}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                      >
                        Update CTA
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Link Form Modal */}
          {showLinkForm && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {editingLink ? 'Edit Footer Link' : 'Add Footer Link'}
                  </h3>
                  
                  <form onSubmit={handleLinkSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input
                          type="text"
                          value={linkFormData.title}
                          onChange={(e) => setLinkFormData({ ...linkFormData, title: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">URL</label>
                        <input
                          type="text"
                          value={linkFormData.url}
                          onChange={(e) => setLinkFormData({ ...linkFormData, url: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., /about, https://example.com"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Column</label>
                        <select
                          value={linkFormData.column_group}
                          onChange={(e) => setLinkFormData({ ...linkFormData, column_group: parseInt(e.target.value) })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value={1}>Column 1</option>
                          <option value={2}>Column 2</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Order</label>
                        <input
                          type="number"
                          value={linkFormData.order}
                          onChange={(e) => setLinkFormData({ ...linkFormData, order: parseInt(e.target.value) })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          min="1"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowLinkForm(false)}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                      >
                        {editingLink ? 'Update' : 'Create'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}