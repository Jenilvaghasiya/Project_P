'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { api, Page, Feature, ContactSubmission } from '@/lib/api'
import { FileText, Star, Mail, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    pages: 0,
    features: 0,
    contacts: 0,
    loading: true
  })

  useEffect(() => {
    async function loadStats() {
      try {
        const [pages, features, contacts] = await Promise.all([
          api.getPages(),
          api.getFeatures(),
          api.getContactSubmissions()
        ])
        
        setStats({
          pages: pages.length,
          features: features.length,
          contacts: contacts.length,
          loading: false
        })
      } catch (error) {
        console.error('Error loading stats:', error)
        setStats(prev => ({ ...prev, loading: false }))
      }
    }

    loadStats()
  }, [])

  const statCards = [
    {
      name: 'Total Pages',
      value: stats.pages,
      icon: FileText,
      color: 'bg-blue-500',
      href: '/pages'
    },
    {
      name: 'Features',
      value: stats.features,
      icon: Star,
      color: 'bg-yellow-500',
      href: '/features'
    },
    {
      name: 'Contact Submissions',
      value: stats.contacts,
      icon: Mail,
      color: 'bg-green-500',
      href: '/contact'
    },
    {
      name: 'API Status',
      value: 'Online',
      icon: TrendingUp,
      color: 'bg-purple-500',
      href: '/api-status'
    }
  ]

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="Dashboard" 
          subtitle="Welcome to Premier DIS Admin Panel"
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {statCards.map((stat) => (
              <div
                key={stat.name}
                className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => window.location.href = stat.href}
              >
                <div className="p-5">
                  <div className="flex items-center">
                    <div className="flex-shrink-0">
                      <div className={`${stat.color} p-3 rounded-md`}>
                        <stat.icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="ml-5 w-0 flex-1">
                      <dl>
                        <dt className="text-sm font-medium text-gray-500 truncate">
                          {stat.name}
                        </dt>
                        <dd className="text-lg font-medium text-gray-900">
                          {stats.loading ? '...' : stat.value}
                        </dd>
                      </dl>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <button
                  onClick={() => window.location.href = '/pages'}
                  className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-8 w-8 text-blue-500 mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Manage Pages</p>
                    <p className="text-sm text-gray-500">Add, edit, or delete pages</p>
                  </div>
                </button>

                <button
                  onClick={() => window.location.href = '/features'}
                  className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Star className="h-8 w-8 text-yellow-500 mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Manage Features</p>
                    <p className="text-sm text-gray-500">Update feature content</p>
                  </div>
                </button>

                <button
                  onClick={() => window.location.href = '/contact'}
                  className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Mail className="h-8 w-8 text-green-500 mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">View Messages</p>
                    <p className="text-sm text-gray-500">Check contact submissions</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-8 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">System Status</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Backend API</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Online
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Database Connection</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Connected
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Cloudflare D1</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}