'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { Plus, Edit, Trash2, MapPin, Mail, Phone } from 'lucide-react'

interface ContactInfo {
  id: number
  type: 'location' | 'email' | 'phone'
  title: string
  content: string
  icon: string
  linkText: string
  linkUrl: string
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

interface ContactSection {
  id: number
  headerTitle: string
  headerSubtitle: string
  formTitle: string
  termsText: string
  isActive: boolean
}

export default function ContactInfoManagement() {
  const [contactInfo, setContactInfo] = useState<ContactInfo[]>([])
  const [contactSection, setContactSection] = useState<ContactSection | null>(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showSectionForm, setShowSectionForm] = useState(false)
  const [editingInfo, setEditingInfo] = useState<ContactInfo | null>(null)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    type: 'location' as 'location' | 'email' | 'phone',
    title: '',
    content: '',
    icon: '',
    linkText: '',
    linkUrl: '',
    order: 0
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [infoRes, sectionRes] = await Promise.all([
        fetch('http://localhost:8787/api/contact-info'),
        fetch('http://localhost:8787/api/contact-section')
      ])
      
      const infoData = await infoRes.json()
      const sectionData = await sectionRes.json()
      
      setContactInfo(infoData.contactInfo || [])
      setContactSection(sectionData.contactSection)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  function handleEdit(info: ContactInfo) {
    setEditingInfo(info)
    setFormData({
      type: info.type,
      title: info.title,
      content: info.content,
      icon: info.icon || '',
      linkText: info.linkText || '',
      linkUrl: info.linkUrl || '',
      order: info.order
    })
    setShowForm(true)
  }

  function handleAdd() {
    setEditingInfo(null)
    setFormData({
      type: 'location',
      title: '',
      content: '',
      icon: '',
      linkText: '',
      linkUrl: '',
      order: contactInfo.length + 1
    })
    setShowForm(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    try {
      const url = editingInfo 
        ? `http://localhost:8787/api/contact-info/${editingInfo.id}`
        : 'http://localhost:8787/api/contact-info'
      
      const method = editingInfo ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await response.json()
      if (result.success) {
        setShowForm(false)
        loadData()
        setMessage('Contact info saved successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving contact info:', error)
      setMessage('Error saving contact info')
    }
  }

  async function handleDelete(id: number) {
    if (confirm('Are you sure you want to delete this contact info?')) {
      try {
        const response = await fetch(`http://localhost:8787/api/contact-info/${id}`, {
          method: 'DELETE'
        })
        
        const result = await response.json()
        if (result.success) {
          loadData()
          setMessage('Contact info deleted successfully!')
          setTimeout(() => setMessage(''), 3000)
        }
      } catch (error) {
        console.error('Error deleting contact info:', error)
      }
    }
  }

  async function handleSectionUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!contactSection) return

    try {
      const response = await fetch('http://localhost:8787/api/contact-section', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactSection)
      })

      const result = await response.json()
      if (result.success) {
        setShowSectionForm(false)
        setMessage('Contact section updated successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error updating section:', error)
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'location': return <MapPin className="h-5 w-5" />
      case 'email': return <Mail className="h-5 w-5" />
      case 'phone': return <Phone className="h-5 w-5" />
      default: return <MapPin className="h-5 w-5" />
    }
  }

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
          title="Contact Information" 
          subtitle="Manage contact details and section settings"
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

          {/* Contact Section Settings */}
          <div className="mb-6 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Contact Section Settings</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Header and form settings for the contact section
                </p>
              </div>
              <button
                onClick={() => setShowSectionForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Edit Section
              </button>
            </div>
            
            <div className="p-6">
              <h4 className="text-xl font-semibold text-gray-900 mb-2">
                {contactSection?.headerTitle || 'Loading...'}
              </h4>
              <p className="text-gray-600 mb-4">
                {contactSection?.headerSubtitle || 'Loading...'}
              </p>
              <p className="text-sm text-gray-500">
                Form Title: {contactSection?.formTitle || 'Loading...'}
              </p>
            </div>
          </div>

          {/* Add Contact Info Button */}
          <div className="mb-6">
            <button
              onClick={handleAdd}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Contact Info
            </button>
          </div>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {contactInfo.map((info) => (
              <div key={info.id} className="bg-white shadow rounded-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 mr-3 text-blue-600">
                      {getTypeIcon(info.type)}
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{info.title}</h3>
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {info.type}
                      </span>
                    </div>
                  </div>
                  
                  <div className="text-sm text-gray-600 mb-4 whitespace-pre-line">
                    {info.content}
                  </div>
                  
                  {info.linkText && (
                    <div className="text-sm text-blue-600 mb-4">
                      Link: {info.linkText}
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">Order: {info.order}</span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(info)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(info.id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Info Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {editingInfo ? 'Edit Contact Info' : 'Add Contact Info'}
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Type</label>
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value as 'location' | 'email' | 'phone' })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="location">Location</option>
                          <option value="email">Email</option>
                          <option value="phone">Phone</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input
                          type="text"
                          value={formData.title}
                          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Content</label>
                      <textarea
                        value={formData.content}
                        onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                        rows={4}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter contact details (use \n for line breaks)"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Icon Filename</label>
                        <input
                          type="text"
                          value={formData.icon}
                          onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., location_logo.png"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Order</label>
                        <input
                          type="number"
                          value={formData.order}
                          onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          min="1"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Link Text</label>
                        <input
                          type="text"
                          value={formData.linkText}
                          onChange={(e) => setFormData({ ...formData, linkText: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., See Map, Call now"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Link URL</label>
                        <input
                          type="text"
                          value={formData.linkUrl}
                          onChange={(e) => setFormData({ ...formData, linkUrl: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., #map, tel:+1234567890"
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                      >
                        {editingInfo ? 'Update' : 'Create'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Section Form Modal */}
          {showSectionForm && contactSection && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-3xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Edit Contact Section
                  </h3>
                  
                  <form onSubmit={handleSectionUpdate} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Header Title</label>
                      <input
                        type="text"
                        value={contactSection.headerTitle}
                        onChange={(e) => setContactSection({ ...contactSection, headerTitle: e.target.value })}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Header Subtitle</label>
                      <textarea
                        value={contactSection.headerSubtitle}
                        onChange={(e) => setContactSection({ ...contactSection, headerSubtitle: e.target.value })}
                        rows={3}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Form Title</label>
                      <input
                        type="text"
                        value={contactSection.formTitle}
                        onChange={(e) => setContactSection({ ...contactSection, formTitle: e.target.value })}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Terms Text</label>
                      <textarea
                        value={contactSection.termsText}
                        onChange={(e) => setContactSection({ ...contactSection, termsText: e.target.value })}
                        rows={3}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div className="flex justify-end space-x-3 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowSectionForm(false)}
                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
                      >
                        Update Section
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