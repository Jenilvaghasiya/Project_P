'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import ImageUpload from '@/components/ImageUpload'
import { Plus, Edit, Trash2, Settings } from 'lucide-react'

interface Service {
  id: number
  title: string
  subtitle: string
  icon: string
  colorClass: string
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

interface WhatWeDoSection {
  id: number
  label: string
  title: string
  description: string
  ctaText: string
  buttonText: string
  buttonLink: string
  videoUrl: string
  videoTitle: string
  isActive: boolean
}

export default function ServicesManagement() {
  const [services, setServices] = useState<Service[]>([])
  const [whatWeDoSection, setWhatWeDoSection] = useState<WhatWeDoSection | null>(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showSectionForm, setShowSectionForm] = useState(false)
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    icon: '',
    colorClass: 'blue',
    order: 0,
    isActive: true
  })

  const colorOptions = [
    { value: 'blue', label: 'Blue', class: 'bg-blue-500' },
    { value: 'pink', label: 'Pink', class: 'bg-pink-500' },
    { value: 'orange', label: 'Orange', class: 'bg-orange-500' },
    { value: 'cyan', label: 'Cyan', class: 'bg-cyan-500' },
    { value: 'green', label: 'Green', class: 'bg-green-500' },
    { value: 'purple', label: 'Purple', class: 'bg-purple-500' },
    { value: 'red', label: 'Red', class: 'bg-red-500' },
    { value: 'yellow', label: 'Yellow', class: 'bg-yellow-500' },
  ]

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [servicesRes, sectionRes] = await Promise.all([
        fetch('http://localhost:8787/api/services'),
        fetch('http://localhost:8787/api/whatwedo-section')
      ])
      
      const servicesData = await servicesRes.json()
      const sectionData = await sectionRes.json()
      
      setServices(servicesData.services || [])
      setWhatWeDoSection(sectionData.whatWeDoSection)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  function handleEdit(service: Service) {
    setEditingService(service)
    setFormData({
      title: service.title,
      subtitle: service.subtitle,
      icon: service.icon || '',
      colorClass: service.colorClass,
      order: service.order,
      isActive: service.isActive
    })
    setShowForm(true)
  }

  function handleAdd() {
    setEditingService(null)
    setFormData({
      title: '',
      subtitle: '',
      icon: '',
      colorClass: 'blue',
      order: services.length + 1,
      isActive: true
    })
    setShowForm(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    try {
      const url = editingService 
        ? `http://localhost:8787/api/services/${editingService.id}`
        : 'http://localhost:8787/api/services'
      
      const method = editingService ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await response.json()
      if (result.success) {
        setShowForm(false)
        loadData()
        setMessage('Service saved successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving service:', error)
      setMessage('Error saving service')
    }
  }

  async function handleDelete(id: number) {
    if (confirm('Are you sure you want to delete this service?')) {
      try {
        const response = await fetch(`http://localhost:8787/api/services/${id}`, {
          method: 'DELETE'
        })
        
        const result = await response.json()
        if (result.success) {
          loadData()
          setMessage('Service deleted successfully!')
          setTimeout(() => setMessage(''), 3000)
        }
      } catch (error) {
        console.error('Error deleting service:', error)
      }
    }
  }

  async function handleSectionUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!whatWeDoSection) return

    try {
      const response = await fetch('http://localhost:8787/api/whatwedo-section', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(whatWeDoSection)
      })

      const result = await response.json()
      if (result.success) {
        setShowSectionForm(false)
        setMessage('What We Do section updated successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error updating section:', error)
    }
  }

  const getColorClass = (colorClass: string) => {
    const colorMap: Record<string, string> = {
      blue: 'bg-blue-500',
      pink: 'bg-pink-500',
      orange: 'bg-orange-500',
      cyan: 'bg-cyan-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      red: 'bg-red-500',
      yellow: 'bg-yellow-500',
    }
    return colorMap[colorClass] || 'bg-blue-500'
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
          title="Services Management" 
          subtitle="Manage services and What We Do section"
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

          {/* What We Do Section Settings */}
          <div className="mb-6 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">What We Do Section</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Main content and video settings for the What We Do page
                </p>
              </div>
              <button
                onClick={() => setShowSectionForm(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                <Settings className="h-4 w-4 inline mr-2" />
                Edit Section
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Label</p>
                  <p className="font-medium text-blue-600">{whatWeDoSection?.label}</p>
                  
                  <p className="text-sm text-gray-500 mb-1 mt-4">Title</p>
                  <h4 className="text-xl font-semibold text-gray-900">{whatWeDoSection?.title}</h4>
                  
                  <p className="text-sm text-gray-500 mb-1 mt-4">Description</p>
                  <p className="text-gray-600">{whatWeDoSection?.description}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-500 mb-1">CTA Text</p>
                  <p className="font-medium text-gray-900">{whatWeDoSection?.ctaText}</p>
                  
                  <p className="text-sm text-gray-500 mb-1 mt-4">Button</p>
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
                    {whatWeDoSection?.buttonText}
                  </button>
                  
                  <p className="text-sm text-gray-500 mb-1 mt-4">Video</p>
                  <p className="text-sm text-gray-600">{whatWeDoSection?.videoTitle}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Add Service Button */}
          <div className="mb-6">
            <button
              onClick={handleAdd}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Service
            </button>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {services.map((service) => (
              <div key={service.id} className="bg-white shadow rounded-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 rounded-lg ${getColorClass(service.colorClass)} flex items-center justify-center mr-4`}>
                      {service.icon ? (
                        <span className="text-white text-sm">{service.icon}</span>
                      ) : (
                        <Settings className="h-6 w-6 text-white" />
                      )}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{service.title}</h3>
                      <p className="text-gray-600">{service.subtitle}</p>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500">Order: {service.order}</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        service.isActive 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {service.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(service)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(service.id)}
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

          {/* Service Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {editingService ? 'Edit Service' : 'Add New Service'}
                  </h3>
                  
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Subtitle</label>
                        <input
                          type="text"
                          value={formData.subtitle}
                          onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Icon Filename</label>
                        <input
                          type="text"
                          value={formData.icon}
                          onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., person_icon.png"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Color</label>
                        <select
                          value={formData.colorClass}
                          onChange={(e) => setFormData({ ...formData, colorClass: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          {colorOptions.map(color => (
                            <option key={color.value} value={color.value}>
                              {color.label}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                      
                      <div className="flex items-center mt-6">
                        <input
                          type="checkbox"
                          checked={formData.isActive}
                          onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label className="ml-2 block text-sm text-gray-900">
                          Active
                        </label>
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
                        {editingService ? 'Update' : 'Create'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Section Form Modal */}
          {showSectionForm && whatWeDoSection && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-10 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Edit What We Do Section
                  </h3>
                  
                  <form onSubmit={handleSectionUpdate} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Label</label>
                        <input
                          type="text"
                          value={whatWeDoSection.label}
                          onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, label: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input
                          type="text"
                          value={whatWeDoSection.title}
                          onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, title: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <textarea
                        value={whatWeDoSection.description}
                        onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, description: e.target.value })}
                        rows={3}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">CTA Text</label>
                      <input
                        type="text"
                        value={whatWeDoSection.ctaText}
                        onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, ctaText: e.target.value })}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Button Text</label>
                        <input
                          type="text"
                          value={whatWeDoSection.buttonText}
                          onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, buttonText: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Button Link</label>
                        <input
                          type="text"
                          value={whatWeDoSection.buttonLink}
                          onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, buttonLink: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Video URL</label>
                        <input
                          type="url"
                          value={whatWeDoSection.videoUrl}
                          onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, videoUrl: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="https://www.youtube.com/embed/..."
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Video Title</label>
                        <input
                          type="text"
                          value={whatWeDoSection.videoTitle}
                          onChange={(e) => setWhatWeDoSection({ ...whatWeDoSection, videoTitle: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          required
                        />
                      </div>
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