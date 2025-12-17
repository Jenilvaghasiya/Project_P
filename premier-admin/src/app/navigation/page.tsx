'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { Plus, Edit, Trash2, Menu, ExternalLink } from 'lucide-react'
import { API_ENDPOINTS } from '@/config/api'

interface NavigationItem {
  id: number
  title: string
  url: string
  type: 'link' | 'button'
  order: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export default function NavigationManagement() {
  const [navigation, setNavigation] = useState<NavigationItem[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [editingItem, setEditingItem] = useState<NavigationItem | null>(null)
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    title: '',
    url: '',
    type: 'link' as 'link' | 'button',
    order: 0,
    isActive: true
  })

  useEffect(() => {
    loadNavigation()
  }, [])

  async function loadNavigation() {
    try {
      const response = await fetch(API_ENDPOINTS.navigation)
      const data = await response.json()
      setNavigation(data.navigation || [])
    } catch (error) {
      console.error('Error loading navigation:', error)
    } finally {
      setLoading(false)
    }
  }

  function handleEdit(item: NavigationItem) {
    setEditingItem(item)
    setFormData({
      title: item.title,
      url: item.url,
      type: item.type,
      order: item.order,
      isActive: item.isActive
    })
    setShowForm(true)
  }

  function handleAdd() {
    setEditingItem(null)
    setFormData({
      title: '',
      url: '',
      type: 'link',
      order: navigation.length + 1,
      isActive: true
    })
    setShowForm(true)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    
    try {
      const url = editingItem 
        ? `${API_ENDPOINTS.navigation}/${editingItem.id}`
        : API_ENDPOINTS.navigation
      
      const method = editingItem ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      const result = await response.json()
      if (result.success) {
        setShowForm(false)
        loadNavigation()
        setMessage('Navigation item saved successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error saving navigation item:', error)
      setMessage('Error saving navigation item')
    }
  }

  async function handleDelete(id: number) {
    if (confirm('Are you sure you want to delete this navigation item?')) {
      try {
        const response = await fetch(`${API_ENDPOINTS.navigation}/${id}`, {
          method: 'DELETE'
        })
        
        const result = await response.json()
        if (result.success) {
          loadNavigation()
          setMessage('Navigation item deleted successfully!')
          setTimeout(() => setMessage(''), 3000)
        }
      } catch (error) {
        console.error('Error deleting navigation item:', error)
      }
    }
  }

  const getTypeIcon = (type: string) => {
    return type === 'button' ? <ExternalLink className="h-4 w-4" /> : <Menu className="h-4 w-4" />
  }

  const getTypeColor = (type: string) => {
    return type === 'button' 
      ? 'bg-blue-100 text-blue-800' 
      : 'bg-gray-100 text-gray-800'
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
          title="Navigation Management" 
          subtitle="Manage header navigation menu items"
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

          {/* Add Navigation Item Button */}
          <div className="mb-6">
            <button
              onClick={handleAdd}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Navigation Item
            </button>
          </div>

          {/* Navigation Preview */}
          <div className="mb-8 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Navigation Preview</h3>
              <p className="mt-1 text-sm text-gray-500">
                This is how your navigation will look on the website
              </p>
            </div>
            
            <div className="p-6">
              <div className="bg-blue-600 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="text-white font-bold text-lg">Premier DIS</div>
                  <nav className="flex items-center space-x-6">
                    {navigation
                      .filter(item => item.isActive)
                      .sort((a, b) => a.order - b.order)
                      .map((item) => (
                      <div key={item.id}>
                        {item.type === 'button' ? (
                          <button className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors">
                            {item.title}
                          </button>
                        ) : (
                          <a href="#" className="text-white hover:text-blue-200 transition-colors">
                            {item.title}
                          </a>
                        )}
                      </div>
                    ))}
                  </nav>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Items Table */}
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">Navigation Items</h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                Manage your header navigation menu items and their order.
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
                        URL
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Type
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
                    {navigation
                      .sort((a, b) => a.order - b.order)
                      .map((item) => (
                      <tr key={item.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {item.order}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getTypeIcon(item.type)}
                            <div className="ml-3">
                              <div className="text-sm font-medium text-gray-900">{item.title}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500 font-mono">{item.url}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(item.type)}`}>
                            {item.type}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            item.isActive 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {item.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <div className="flex justify-end space-x-2">
                            <button
                              onClick={() => handleEdit(item)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <Edit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(item.id)}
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

          {/* Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
              <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
                <div className="mt-3">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    {editingItem ? 'Edit Navigation Item' : 'Add Navigation Item'}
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
                          placeholder="e.g., Home, About Us"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700">URL</label>
                        <input
                          type="text"
                          value={formData.url}
                          onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          placeholder="e.g., /, /about, /contact"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700">Type</label>
                        <select
                          value={formData.type}
                          onChange={(e) => setFormData({ ...formData, type: e.target.value as 'link' | 'button' })}
                          className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="link">Link</option>
                          <option value="button">Button</option>
                        </select>
                        <p className="mt-1 text-sm text-gray-500">
                          Links appear as text, buttons appear as styled buttons
                        </p>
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
                        <p className="mt-1 text-sm text-gray-500">
                          Lower numbers appear first
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                        className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                      />
                      <label className="ml-2 block text-sm text-gray-900">
                        Active (visible in navigation)
                      </label>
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
                        {editingItem ? 'Update' : 'Create'}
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