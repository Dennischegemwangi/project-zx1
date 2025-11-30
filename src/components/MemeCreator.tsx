'use client'

import { useState, useRef } from 'react'

interface MemeText {
  topText: string
  bottomText: string
  fontSize: number
  textColor: string
  strokeColor: string
  strokeWidth: number
}

export default function MemeCreator() {
  const [memeText, setMemeText] = useState<MemeText>({
    topText: '',
    bottomText: '',
    fontSize: 32,
    textColor: '#FFFFFF',
    strokeColor: '#000000',
    strokeWidth: 2
  })
  
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle file upload
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      processImageFile(file)
    }
  }

  // Drag and drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const files = e.dataTransfer.files
    if (files.length > 0) {
      processImageFile(files[0])
    }
  }

  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      setSelectedImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  // Text handlers
  const handleTextChange = (field: keyof MemeText, value: string | number) => {
    setMemeText(prev => ({
      ...prev,
      [field]: value
    }))
  }

  // Meme templates
  const memeTemplates = [
    { name: 'Drake Hotline', url: 'https://i.imgflip.com/30b1gx.jpg' },
    { name: 'Two Buttons', url: 'https://i.imgflip.com/1g8my4.jpg' },
    { name: 'Distracted Boyfriend', url: 'https://i.imgflip.com/1ur9b0.jpg' },
    { name: 'Expanding Brain', url: 'https://i.imgflip.com/1jwhww.jpg' },
  ]

  const useTemplate = (url: string) => {
    setSelectedImage(url)
  }

  // Download meme
  const downloadMeme = () => {
    if (!selectedImage) return
    
    const link = document.createElement('a')
    link.download = 'zx1-meme.png'
    link.href = selectedImage
    link.click()
  }

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-6">
      <div className="flex items-center space-x-2 mb-6">
        <div className="w-2 h-6 bg-blue-500 rounded-full"></div>
        <h2 className="text-xl font-semibold text-white">ZX1 Advanced Meme Generator</h2>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Left Column - Controls */}
        <div className="xl:col-span-1 space-y-6">
          {/* Image Upload with Drag & Drop */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              📸 Upload Image
            </label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                isDragging 
                  ? 'border-blue-500 bg-blue-500/10' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageUpload}
                accept="image/*"
                className="hidden"
              />
              <div className="text-gray-400">
                <div className="text-2xl mb-2">📁</div>
                <p>Drag & drop an image</p>
                <p className="text-sm">or click to browse</p>
              </div>
            </div>
          </div>

          {/* Meme Templates */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              🎭 Popular Templates
            </label>
            <div className="grid grid-cols-2 gap-2">
              {memeTemplates.map((template, index) => (
                <button
                  key={index}
                  onClick={() => useTemplate(template.url)}
                  className="bg-gray-700 hover:bg-gray-600 rounded-lg p-2 transition-colors"
                >
                  <img 
                    src={template.url} 
                    alt={template.name}
                    className="w-full h-16 object-cover rounded-md mb-1"
                  />
                  <p className="text-xs text-gray-300 truncate">{template.name}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Text Inputs */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                🔤 Top Text
              </label>
              <input
                type="text"
                value={memeText.topText}
                onChange={(e) => handleTextChange('topText', e.target.value)}
                placeholder="When the code finally works..."
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                🔤 Bottom Text
              </label>
              <input
                type="text"
                value={memeText.bottomText}
                onChange={(e) => handleTextChange('bottomText', e.target.value)}
                placeholder="But you don't know why"
                className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Text Styling Controls */}
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-300">Text Styling</h3>
            
            {/* Font Size */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Font Size: {memeText.fontSize}px
              </label>
              <input
                type="range"
                min="16"
                max="72"
                value={memeText.fontSize}
                onChange={(e) => handleTextChange('fontSize', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Text Color */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Text Color</label>
              <input
                type="color"
                value={memeText.textColor}
                onChange={(e) => handleTextChange('textColor', e.target.value)}
                className="w-full h-10 bg-gray-700 rounded-lg cursor-pointer"
              />
            </div>

            {/* Stroke Color */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">Stroke Color</label>
              <input
                type="color"
                value={memeText.strokeColor}
                onChange={(e) => handleTextChange('strokeColor', e.target.value)}
                className="w-full h-10 bg-gray-700 rounded-lg cursor-pointer"
              />
            </div>

            {/* Stroke Width */}
            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Stroke Width: {memeText.strokeWidth}px
              </label>
              <input
                type="range"
                min="0"
                max="5"
                value={memeText.strokeWidth}
                onChange={(e) => handleTextChange('strokeWidth', parseInt(e.target.value))}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <button
              onClick={() => console.log('Creating meme:', { memeText, selectedImage })}
              disabled={!selectedImage}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed transition-all duration-200 font-semibold"
            >
              🚀 Generate ZX1 Meme
            </button>
            
            <button
              onClick={downloadMeme}
              disabled={!selectedImage}
              className="w-full bg-gradient-to-r from-green-600 to-teal-600 text-white py-3 px-4 rounded-lg hover:from-green-700 hover:to-teal-700 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed transition-all duration-200 font-semibold"
            >
              💾 Download Meme
            </button>
          </div>
        </div>

        {/* Right Column - Preview */}
        <div className="xl:col-span-2">
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-medium text-white mb-4">ZX1 Live Preview</h3>
            <div className="relative bg-gray-900 rounded-xl border-2 border-gray-700 p-6 min-h-[500px] w-full flex items-center justify-center">
              {selectedImage ? (
                <div className="relative max-w-full max-h-[450px]">
                  <img 
                    src={selectedImage} 
                    alt="ZX1 Meme preview" 
                    className="max-w-full max-h-[450px] rounded-lg shadow-2xl"
                  />
                  
                  {/* Top Text */}
                  {memeText.topText && (
                    <div className="absolute top-4 left-0 right-0 text-center">
                      <p 
                        className="font-bold mx-auto"
                        style={{
                          fontSize: `${memeText.fontSize}px`,
                          color: memeText.textColor,
                          textShadow: `
                            ${memeText.strokeWidth}px ${memeText.strokeWidth}px 0 ${memeText.strokeColor},
                            -${memeText.strokeWidth}px -${memeText.strokeWidth}px 0 ${memeText.strokeColor},
                            ${memeText.strokeWidth}px -${memeText.strokeWidth}px 0 ${memeText.strokeColor},
                            -${memeText.strokeWidth}px ${memeText.strokeWidth}px 0 ${memeText.strokeColor}
                          `,
                          lineHeight: 1.2,
                          padding: '0 10px',
                          maxWidth: '90%',
                          margin: '0 auto'
                        }}
                      >
                        {memeText.topText}
                      </p>
                    </div>
                  )}
                  
                  {/* Bottom Text */}
                  {memeText.bottomText && (
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <p 
                        className="font-bold mx-auto"
                        style={{
                          fontSize: `${memeText.fontSize}px`,
                          color: memeText.textColor,
                          textShadow: `
                            ${memeText.strokeWidth}px ${memeText.strokeWidth}px 0 ${memeText.strokeColor},
                            -${memeText.strokeWidth}px -${memeText.strokeWidth}px 0 ${memeText.strokeColor},
                            ${memeText.strokeWidth}px -${memeText.strokeWidth}px 0 ${memeText.strokeColor},
                            -${memeText.strokeWidth}px ${memeText.strokeWidth}px 0 ${memeText.strokeColor}
                          `,
                          lineHeight: 1.2,
                          padding: '0 10px',
                          maxWidth: '90%',
                          margin: '0 auto'
                        }}
                      >
                        {memeText.bottomText}
                      </p>
                    </div>
                  )}
                  
                  {/* ZX1 Badge */}
                  <div className="absolute top-2 left-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-xs px-2 py-1 rounded-full">
                    ZX1
                  </div>
                </div>
              ) : (
                <div className="text-center text-gray-500">
                  <div className="text-6xl mb-4">🎭</div>
                  <p className="text-xl mb-2">No image selected</p>
                  <p className="text-sm">Upload an image or choose a template to start creating</p>
                  <p className="text-xs mt-4 text-gray-600">Project ZX1 Ready</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}