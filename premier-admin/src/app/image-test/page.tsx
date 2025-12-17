'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import ImageUpload from '@/components/ImageUpload'

export default function ImageTest() {
  const [uploadedImage, setUploadedImage] = useState('')
  const [message, setMessage] = useState('')

  const handleImageUploaded = (imagePath: string) => {
    setUploadedImage(imagePath)
    setMessage(`Image uploaded successfully: ${imagePath}`)
    setTimeout(() => setMessage(''), 5000)
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      
      <div className="flex-1 p-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-2xl font-bold mb-8 text-gray-900">
            Image Upload Test
          </h1>
          
          {message && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-md">
              <p className="text-green-700">{message}</p>
            </div>
          )}
          
          <div className="bg-white shadow rounded-lg p-6">
            <ImageUpload
              label="Test Image Upload"
              currentImage={uploadedImage}
              onImageUploaded={handleImageUploaded}
            />
            
            {uploadedImage && (
              <div className="mt-6 p-4 bg-gray-50 rounded-md">
                <h3 className="text-sm font-medium text-gray-700 mb-2">
                  Upload Result:
                </h3>
                <p className="text-sm text-gray-600 font-mono">
                  {uploadedImage}
                </p>
              </div>
            )}
            
            <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-md">
              <h3 className="text-sm font-medium text-blue-800 mb-2">
                Upload Instructions:
              </h3>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Click the upload area to select an image</li>
                <li>• Supported formats: JPEG, PNG, GIF, WebP</li>
                <li>• Maximum file size: 5MB</li>
                <li>• Image will be stored in /uploads/ folder</li>
                <li>• Database will save the file path</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}