'use client'

import { useState } from 'react'
import ChatPanel from '../components/ChatPanel'
import PreviewPanel from '../components/PreviewPanel'

export default function Home() {
  const [generatedCode, setGeneratedCode] = useState<string>('')
  const [isLoading, setIsLoading] = useState(false)

  const handleCodeGeneration = async (userRequest: string) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: userRequest }),
      })

      const data = await response.json()
      if (data.code) {
        setGeneratedCode(data.code)
      }
    } catch (error) {
      console.error('Error generating code:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="flex h-screen bg-gray-50">
      {/* Left Panel - Chat Interface */}
      <div className="w-1/2 border-r border-gray-200">
        <ChatPanel onGenerateCode={handleCodeGeneration} isLoading={isLoading} />
      </div>

      {/* Right Panel - Live Preview */}
      <div className="w-1/2">
        <PreviewPanel code={generatedCode} isLoading={isLoading} />
      </div>
    </main>
  )
}
