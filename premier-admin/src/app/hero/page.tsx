'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import ImageUpload from '@/components/ImageUpload'

interface HeroData {
  id: number
  title: string
  subtitle: string
  buttonText: string
  buttonLink: string
  heroImage: string
}

export default function HeroManagement() {
  const [hero, setHero] = useState<HeroData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    loadHero()
  }, [])

  async function loadHero() {
    try {
      const response = await fetch('http://localhost:8787/api/hero')
      const data = await response.json()
      setHero(data.hero)
    } catch (error) {
      console.error('Error loading hero:', error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!hero) return

    setSaving(true)
    try {
      const response = await fetch('http://localhost:8787/api/hero', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hero)
      })

      const result = await response.json()
      if (result.success) {
        setMessage('Hero section updated successfully!')
        setTimeout(() => setMessage(''), 3000)
      }
    } catch (error) {
      console.error('Error updating hero:', error)
      setMessage('Error updating hero section')
    } finally {
      setSaving(false)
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
          title="Hero Section" 
          subtitle="Manage the main hero section of your website"
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Hero Section Settings</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Update the main hero section that appears at the top of your homepage.
                </p>
              </div>
              
              {message && (
                <div className={`mx-6 mt-4 p-4 rounded-md ${
                  message.includes('Error') 
                    ? 'bg-red-50 text-red-700 border border-red-200' 
                    : 'bg-green-50 text-green-700 border border-green-200'
                }`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="p-6 space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Main Title
                  </label>
                  <input
                    type="text"
                    value={hero?.title || ''}
                    onChange={(e) => setHero(prev => prev ? {...prev, title: e.target.value} : null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    style={{ color: '#111827', backgroundColor: '#ffffff' }}
                    placeholder="Enter main title"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    value={hero?.subtitle || ''}
                    onChange={(e) => setHero(prev => prev ? {...prev, subtitle: e.target.value} : null)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    style={{ color: '#111827', backgroundColor: '#ffffff' }}
                    placeholder="Enter subtitle"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Button Text
                    </label>
                    <input
                      type="text"
                      value={hero?.buttonText || ''}
                      onChange={(e) => setHero(prev => prev ? {...prev, buttonText: e.target.value} : null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      style={{ color: '#111827', backgroundColor: '#ffffff' }}
                      placeholder="Enter button text"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Button Link
                    </label>
                    <input
                      type="text"
                      value={hero?.buttonLink || ''}
                      onChange={(e) => setHero(prev => prev ? {...prev, buttonLink: e.target.value} : null)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      style={{ color: '#111827', backgroundColor: '#ffffff' }}
                      placeholder="Enter button link"
                    />
                  </div>
                </div>

                <div>
                  <ImageUpload
                    label="Hero Image"
                    currentImage={hero?.heroImage || ''}
                    onImageUploaded={(imagePath) => setHero(prev => prev ? {...prev, heroImage: imagePath} : null)}
                  />
                  <p className="mt-2 text-sm text-gray-500">
                    Upload an image for the hero section. Recommended size: 800x600px or larger.
                  </p>
                </div>

                <div className="flex justify-end pt-4 border-t border-gray-200">
                  <button
                    type="submit"
                    disabled={saving}
                    className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {saving ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>

            {/* Preview Section */}
            <div className="mt-8 bg-white shadow rounded-lg">
              <div className="px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-medium text-gray-900">Preview</h3>
                <p className="mt-1 text-sm text-gray-500">
                  This is how your hero section will look on the website.
                </p>
              </div>
              
              <div className="p-6">
                <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white">
                  <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex-1">
                      <h1 className="text-4xl font-bold mb-4">
                        {hero?.title || 'Your Title Here'}
                      </h1>
                      <p className="text-xl mb-6 opacity-90">
                        {hero?.subtitle || 'Your subtitle here'}
                      </p>
                      <button className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                        {hero?.buttonText || 'Button Text'}
                      </button>
                    </div>
                    <div className="ml-8">
                      <div className="w-64 h-48 bg-white/20 rounded-lg flex items-center justify-center">
                        <span className="text-white/60">
                          {hero?.heroImage || 'Hero Image'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}