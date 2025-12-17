'use client'

import { useState, useRef } from 'react'
import { Upload, X, Image as ImageIcon } from 'lucide-react'

interface ImageUploadProps {
  onImageUploaded: (imagePath: string) => void
  currentImage?: string
  label?: string
  accept?: string
}

export default function ImageUpload({ 
  onImageUploaded, 
  currentImage, 
  label = "Upload Image",
  accept = "image/*"
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState<string | null>(currentImage || null)
  const [error, setError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setError('Invalid file type. Only JPEG, PNG, GIF, and WebP are allowed.')
      return
    }

    // Validate file size (5MB max)
    const maxSize = 5 * 1024 * 1024 // 5MB
    if (file.size > maxSize) {
      setError('File too large. Maximum size is 5MB.')
      return
    }

    setError('')
    setUploading(true)

    try {
      // Create preview
      const reader = new FileReader()
      reader.onload = (e) => {
        setPreview(e.target?.result as string)
      }
      reader.readAsDataURL(file)

      // Upload file
      const formData = new FormData()
      formData.append('image', file)

      const response = await fetch('http://localhost:8787/api/upload', {
        method: 'POST',
        body: formData
      })

      const result = await response.json()

      if (result.success) {
        onImageUploaded(result.path)
      } else {
        setError(result.error || 'Upload failed')
        setPreview(null)
      }
    } catch (error) {
      console.error('Upload error:', error)
      setError('Upload failed. Please try again.')
      setPreview(null)
    } finally {
      setUploading(false)
    }
  }

  const handleRemove = () => {
    setPreview(null)
    onImageUploaded('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-md">
          <p className="text-sm text-red-600">{error}</p>
        </div>
      )}

      <div className="flex items-start space-x-4">
        {/* Upload Area */}
        <div 
          onClick={handleClick}
          className={`
            relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors
            ${uploading ? 'border-blue-300 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}
            ${preview ? 'w-32 h-32' : 'w-full'}
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
            disabled={uploading}
          />

          {uploading ? (
            <div className="flex flex-col items-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="mt-2 text-sm text-blue-600">Uploading...</p>
            </div>
          ) : preview ? (
            <div className="relative">
              <img 
                src={preview} 
                alt="Preview" 
                className="w-20 h-20 object-cover rounded-md mx-auto"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  handleRemove()
                }}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <Upload className="h-8 w-8 text-gray-400" />
              <p className="mt-2 text-sm text-gray-600">
                Click to upload image
              </p>
              <p className="text-xs text-gray-500 mt-1">
                PNG, JPG, GIF up to 5MB
              </p>
            </div>
          )}
        </div>

        {/* Preview and Info */}
        {preview && (
          <div className="flex-1">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <ImageIcon className="h-4 w-4 text-gray-500" />
                <span className="text-sm font-medium text-gray-700">Image Preview</span>
              </div>
              
              <img 
                src={preview} 
                alt="Full preview" 
                className="w-full max-w-xs h-32 object-cover rounded-md border"
              />
              
              <div className="mt-3 space-y-1">
                <p className="text-xs text-gray-500">
                  Click the upload area to change image
                </p>
                <button
                  onClick={handleRemove}
                  className="text-xs text-red-600 hover:text-red-800"
                >
                  Remove image
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Current Image Path Display */}
      {currentImage && (
        <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
          <strong>Current:</strong> {currentImage}
        </div>
      )}
    </div>
  )
}