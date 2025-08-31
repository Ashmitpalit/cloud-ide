'use client'

import { useState } from 'react'

interface Message {
    id: string
    text: string
    isUser: boolean
    timestamp: Date
}

interface ChatPanelProps {
    onGenerateCode: (request: string) => void
    isLoading: boolean
}

export default function ChatPanel({ onGenerateCode, isLoading }: ChatPanelProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: 'Hi! I\'m your AI coding assistant. Describe what you want to build and I\'ll generate it for you. Try saying something like "build me a hello world website"',
            isUser: false,
            timestamp: new Date()
        }
    ])
    const [inputText, setInputText] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!inputText.trim() || isLoading) return

        const userMessage: Message = {
            id: Date.now().toString(),
            text: inputText,
            isUser: true,
            timestamp: new Date()
        }

        setMessages(prev => [...prev, userMessage])
        onGenerateCode(inputText)
        setInputText('')
    }

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4">
                <h1 className="text-xl font-semibold text-gray-800">Cloud IDE</h1>
                <p className="text-sm text-gray-600">AI-Powered Code Generation</p>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                    >
                        <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${message.isUser
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-white border border-gray-200 text-gray-800'
                                }`}
                        >
                            <p className="text-sm">{message.text}</p>
                            <p className="text-xs opacity-70 mt-1">
                                {message.timestamp.toLocaleTimeString()}
                            </p>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex justify-start">
                        <div className="bg-white border border-gray-200 px-4 py-2 rounded-lg">
                            <p className="text-sm text-gray-600">Generating code...</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Form */}
            <div className="bg-white border-t border-gray-200 p-4">
                <form onSubmit={handleSubmit} className="flex space-x-2">
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        placeholder="Describe what you want to build..."
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={!inputText.trim() || isLoading}
                        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Send
                    </button>
                </form>
            </div>
        </div>
    )
}
