'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import ImageUpload from '@/components/ImageUpload'
import { Plus, Edit, Trash2, ArrowUp, ArrowDown } from 'lucide-react'

interface Feature {
  id: number
  title: string
  description: string
  image: string
  imageAlt: string
  layout: 'left' | 'right'
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

interface FeaturesSection {
  id: number
  mainTitle: string
  mainSubtitle: string
  isActive: boolean
}

export default function FeaturesManagement() {
  const [features, setFeatures] = useState<Feature[]>([])
  const [featuresSection, setFeaturesSection] = useState<FeaturesSection | null>(null)
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [showSectionForm, setShowSectionForm] = useState(false)
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image: '',
    imageAlt: '',
    layout: 'left' as 'left' | 'right',
    order: 0,
    isActive: true
  })

  useEffect(() => {
    loadData()
  }, [])

  async function loadData() {
    try {
      const [featuresRes, sectionRes] = await Promise.all([
        fetch('http://localhost:8787/api/features'),
        fetch('http://localhost:8787/api/features-section')
      ])
      
      const featuresData = await featuresRes.json()
      const sectionData = await sectionRes.json()
      
      setFeatures(featuresData.features || [])
      setFeaturesSection(sectionData.featuresSection)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  function handleEdit(feature: Feature) {
    setEditingFeature(feature)
    setFormData({
      title: feature.title,
      description: feature.description,
      image: feature.image || '',
      imageAlt: feature.imageAlt || '',
      layout: feature.layout,
      order: feature.order,
      isActive: feature.isActive
    })
    setShowForm(true)
  }

  function handleAdd() {
    setEditingFeature(null)
    setFormData({
      title: '',
      description: '',
      image: '',
      imageAlt: '',
      layout: 'left',
      order: features.length + 1,
      isActive: true
    })
    setShowForm(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    try {
      const url = editingFeature 
        ? `http://localhost:8787/api/features/${editingFeature.id}`
        : 'http://localhost:8787/api/features'
      
      const method = editingFeature ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await response.json()
      if (result.success) {
        setShowForm(false)
        loadData()
        setMessage('Feature saved successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving feature:', error)
      setMessage('Error saving feature')
    }
  }

  async function handleDelete(id: number) {
    if (confirm('Are you sure you want to delete this feature?')) {
      try {
        const response = await fetch(`http://localhost:8787/api/features/${id}`, {
          method: 'DELETE'
        })
        
        const result = await response.json()
        if (result.success) {
          loadData()
          setMessage('Feature deleted successfully!')
          setTimeout(() => setMessage(''), 3000)
        }
      } catch (error) {
        console.error('Error deleting feature:', error)
      }
    }
  }

  async function handleSectionUpdate(e: React.FormEvent) {
    e.preventDefault()
    if (!featuresSection) return

    try {
      const response = await fetch('http://localhost:8787/api/features-section', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(featuresSection)
      })

      const result = await response.json()
      if (result.success) {
        setShowSectionForm(false)
        setMessage('Features section updated successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error updating section:', error)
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
          title="Features Management" 
          subtitle="Manage your website features and section settings"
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

          {/* Features Section Settings */}
          <div className="mb-6 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Features Section Settings</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Main title and subtitle for the features section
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
                {featuresSection?.mainTitle || 'Loading...'}
              </h4>
              <p className="text-gray-600">
                {featuresSection?.mainSubtitle || 'Loading...'}
              </p>
            </div>
          </div>

          {/* Add Feature Button */}
          <div className="mb-6">
            <button
              onClick={handleAdd}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add New Feature
            </button>
          </div>

          {/* Features List */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">All Features</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Manage your website features with layout and ordering.
              </p>
            </div>
            
            <div className="border-t border-gray-200">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Order
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Title
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Layout
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {features.map((feature) => (
                      <tr key={feature.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {feature.order}
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm font-medium text-gray-900">{feature.title}</div>
                          <div className="text-sm text-gray-500 truncate max-w-xs">
                            {feature.description}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            feature.layout === 'left' 
                              ? 'bg-blue-100 text-blue-800' 
                              : 'bg-purple-100 text-purple-800'
                          }`}>
                            {feature.layout}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            feature.isActive 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {feature.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleEdit(feature)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(feature.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Feature Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-3xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {editingFeature ? 'Edit Feature' : 'Add New Feature'}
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
                        <label className="block text-sm font-medium text-gray-700">Layout</label>
                        <select
                          value={formData.layout}
                          onChange={(e) => setFormData({ ...formData, layout: e.target.value as 'left' | 'right' })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="left">Left</option>
                          <option value="right">Right</option>
                        </select>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <textarea
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        rows={4}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div className="space-y-4">
                      <ImageUpload
                        label="Feature Image"
                        currentImage={formData.image}
                        onImageUploaded={(imagePath) => setFormData({ ...formData, image: imagePath })}
                      />
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Image Alt Text</label>
                        <input
                          type="text"
                          value={formData.imageAlt}
                          onChange={(e) => setFormData({ ...formData, imageAlt: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          style={{ color: '#111827', backgroundColor: '#ffffff' }}
                          placeholder="Alt text for accessibility"
                        />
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
                        {editingFeature ? 'Update' : 'Create'}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* Section Form Modal */}
          {showSectionForm && featuresSection && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Edit Features Section
                  </h3>
                  
                  <form onSubmit={handleSectionUpdate} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Main Title</label>
                      <input
                        type="text"
                        value={featuresSection.mainTitle}
                        onChange={(e) => setFeaturesSection({ ...featuresSection, mainTitle: e.target.value })}
                        className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Main Subtitle</label>
                      <input
                        type="text"
                        value={featuresSection.mainSubtitle}
                        onChange={(e) => setFeaturesSection({ ...featuresSection, mainSubtitle: e.target.value })}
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