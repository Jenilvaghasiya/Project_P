'use client'

import { useEffect, useState } from 'react'
import Sidebar from '@/components/Sidebar'
import Header from '@/components/Header'
import { CheckCircle, XCircle, Clock, Database, Globe, Server } from 'lucide-react'
import { API_BASE_URL, API_ENDPOINTS } from '@/config/api'

interface APIEndpoint {
  name: string
  url: string
  method: string
  status: 'online' | 'offline' | 'checking'
  responseTime?: number
  lastChecked?: Date
}

export default function APIStatus() {
  const [endpoints, setEndpoints] = useState<APIEndpoint[]>([
    { name: 'Hero Section', url: '/api/hero', method: 'GET', status: 'checking' },
    { name: 'Features', url: '/api/features', method: 'GET', status: 'checking' },
    { name: 'Features Section', url: '/api/features-section', method: 'GET', status: 'checking' },
    { name: 'Contact Info', url: '/api/contact-info', method: 'GET', status: 'checking' },
    { name: 'Contact Section', url: '/api/contact-section', method: 'GET', status: 'checking' },
    { name: 'Footer CTA', url: '/api/footer-cta', method: 'GET', status: 'checking' },
    { name: 'Footer Links', url: '/api/footer-links', method: 'GET', status: 'checking' },
    { name: 'Site Settings', url: '/api/site-settings', method: 'GET', status: 'checking' },
    { name: 'Complete Website Data', url: '/api/website-data', method: 'GET', status: 'checking' },
    { name: 'Contact Submissions', url: '/api/contact-submissions', method: 'GET', status: 'checking' },
  ])
  
  const [systemInfo, setSystemInfo] = useState({
    backend: API_BASE_URL,
    production: 'https://premier-payload-backend.vaghasiyajenil29.workers.dev',
    database: 'Cloudflare D1',
    lastFullCheck: new Date()
  })

  useEffect(() => {
    checkAllEndpoints()
    const interval = setInterval(checkAllEndpoints, 30000) // Check every 30 seconds
    return () => clearInterval(interval)
  }, [checkAllEndpoints])

  async function checkEndpoint(endpoint: APIEndpoint): Promise<APIEndpoint> {
    const startTime = Date.now()
    
    try {
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000)
      
      const response = await fetch(`${API_BASE_URL}${endpoint.url}`, {
        method: endpoint.method,
        signal: controller.signal
      })
      
      clearTimeout(timeoutId)
      
      const endTime = Date.now()
      const responseTime = endTime - startTime
      
      return {
        ...endpoint,
        status: response.ok ? 'online' : 'offline',
        responseTime,
        lastChecked: new Date()
      }
    } catch (error) {
      return {
        ...endpoint,
        status: 'offline',
        responseTime: undefined,
        lastChecked: new Date()
      }
    }
  }

  async function checkAllEndpoints() {
    const updatedEndpoints = await Promise.all(
      endpoints.map(endpoint => checkEndpoint(endpoint))
    )
    
    setEndpoints(updatedEndpoints)
    setSystemInfo(prev => ({ ...prev, lastFullCheck: new Date() }))
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'offline':
        return <XCircle className="h-5 w-5 text-red-500" />
      case 'checking':
        return <Clock className="h-5 w-5 text-yellow-500 animate-spin" />
      default:
        return <Clock className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online':
        return 'bg-green-100 text-green-800'
      case 'offline':
        return 'bg-red-100 text-red-800'
      case 'checking':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const onlineCount = endpoints.filter(e => e.status === 'online').length
  const offlineCount = endpoints.filter(e => e.status === 'offline').length
  const averageResponseTime = endpoints
    .filter(e => e.responseTime)
    .reduce((acc, e) => acc + (e.responseTime || 0), 0) / endpoints.filter(e => e.responseTime).length

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          title="API Status" 
          subtitle="Monitor backend API endpoints and system health"
        />
        
        <main className="flex-1 overflow-y-auto p-6">
          {/* System Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-green-100">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Online</p>
                  <p className="text-2xl font-semibold text-gray-900">{onlineCount}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-red-100">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Offline</p>
                  <p className="text-2xl font-semibold text-gray-900">{offlineCount}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-blue-100">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Avg Response</p>
                  <p className="text-2xl font-semibold text-gray-900">
                    {isNaN(averageResponseTime) ? '-' : `${Math.round(averageResponseTime)}ms`}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className="p-3 rounded-full bg-purple-100">
                  <Database className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Database</p>
                  <p className="text-lg font-semibold text-gray-900">D1</p>
                </div>
              </div>
            </div>
          </div>

          {/* System Information */}
          <div className="bg-white shadow rounded-lg mb-8">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">System Information</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Server className="h-4 w-4 mr-2" />
                    Local Backend
                  </h4>
                  <p className="text-sm text-gray-600 font-mono bg-gray-50 p-2 rounded">
                    {systemInfo.backend}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Globe className="h-4 w-4 mr-2" />
                    Production Backend
                  </h4>
                  <p className="text-sm text-gray-600 font-mono bg-gray-50 p-2 rounded break-all">
                    {systemInfo.production}
                  </p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Database className="h-4 w-4 mr-2" />
                    Database
                  </h4>
                  <p className="text-sm text-gray-600">{systemInfo.database}</p>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    Last Check
                  </h4>
                  <p className="text-sm text-gray-600">
                    {systemInfo.lastFullCheck.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* API Endpoints Status */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium text-gray-900">API Endpoints</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Real-time status of all backend API endpoints
                </p>
              </div>
              <button
                onClick={checkAllEndpoints}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                Refresh All
              </button>
            </div>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Endpoint
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Method
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Response Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Last Checked
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {endpoints.map((endpoint, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          {getStatusIcon(endpoint.status)}
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">
                              {endpoint.name}
                            </div>
                            <div className="text-sm text-gray-500 font-mono">
                              {endpoint.url}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                          {endpoint.method}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(endpoint.status)}`}>
                          {endpoint.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {endpoint.responseTime ? `${endpoint.responseTime}ms` : '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {endpoint.lastChecked ? endpoint.lastChecked.toLocaleTimeString() : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8 bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Quick Actions</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => window.open(API_ENDPOINTS.websiteData, '_blank')}
                  className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Globe className="h-8 w-8 text-blue-500 mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Test Complete API</p>
                    <p className="text-sm text-gray-500">View all website data</p>
                  </div>
                </button>

                <button
                  onClick={() => window.open(API_ENDPOINTS.admin, '_blank')}
                  className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Server className="h-8 w-8 text-green-500 mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Backend Admin</p>
                    <p className="text-sm text-gray-500">Simple API interface</p>
                  </div>
                </button>

                <button
                  onClick={() => window.open(systemInfo.production + '/api/website-data', '_blank')}
                  className="flex items-center p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Database className="h-8 w-8 text-purple-500 mr-3" />
                  <div className="text-left">
                    <p className="font-medium text-gray-900">Production API</p>
                    <p className="text-sm text-gray-500">Test live deployment</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}