'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'

export default function TestForm() {
  const [formData, setFormData] = useState({
    title: 'Test Title - Can you see this text?',
    description: 'This is a test description to check text visibility in form fields.',
    email: 'test@example.com',
    number: '123'
  })

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 p-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold mb-8 text-gray-900">
            Text Visibility Test Form
          </h1>
          
          <div className="bg-white shadow rounded-lg p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title (Should be dark text on white background)
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  style={{ color: '#111827', backgroundColor: '#ffffff' }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description (Textarea test)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  style={{ color: '#111827', backgroundColor: '#ffffff' }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email (With placeholder)
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="Enter your email here"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  style={{ color: '#111827', backgroundColor: '#ffffff' }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number Input
                </label>
                <input
                  type="number"
                  value={formData.number}
                  onChange={(e) => setFormData({...formData, number: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  style={{ color: '#111827', backgroundColor: '#ffffff' }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Dropdown
                </label>
                <select 
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  style={{ color: '#111827', backgroundColor: '#ffffff' }}
                >
                  <option value="">Choose an option</option>
                  <option value="1">Option 1 - Can you see this?</option>
                  <option value="2">Option 2 - Text should be dark</option>
                </select>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
                <h3 className="text-sm font-medium text-yellow-800 mb-2">
                  Text Visibility Checklist:
                </h3>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>✓ Input text should be dark gray/black (#111827)</li>
                  <li>✓ Background should be white (#ffffff)</li>
                  <li>✓ Placeholder text should be lighter gray (#6b7280)</li>
                  <li>✓ Text should be clearly readable</li>
                  <li>✓ No light gray text on white background</li>
                </ul>
              </div>

              <button 
                type="button"
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Test Button (White text on blue background)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}