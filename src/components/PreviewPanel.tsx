'use client'

interface PreviewPanelProps {
    code: string
    isLoading: boolean
}

export default function PreviewPanel({ code, isLoading }: PreviewPanelProps) {
    if (isLoading) {
        return (
            <div className="h-full bg-white flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
                    <p className="text-gray-600">Generating your website...</p>
                </div>
            </div>
        )
    }

    if (!code) {
        return (
            <div className="h-full bg-white flex items-center justify-center">
                <div className="text-center text-gray-500">
                    <div className="text-6xl mb-4">👋</div>
                    <h2 className="text-2xl font-semibold mb-2">Welcome to Cloud IDE</h2>
                    <p className="text-lg">Start chatting to generate your first website!</p>
                </div>
            </div>
        )
    }

    return (
        <div className="h-full bg-white flex flex-col">
            {/* Header */}
            <div className="bg-gray-50 border-b border-gray-200 p-4">
                <h2 className="text-lg font-semibold text-gray-800">Live Preview</h2>
                <p className="text-sm text-gray-600">Your generated website appears below</p>
            </div>

            {/* Preview Area */}
            <div className="flex-1 p-4">
                <div className="w-full h-full border border-gray-200 rounded-lg overflow-hidden">
                    <iframe
                        srcDoc={code}
                        className="w-full h-full border-0"
                        title="Generated Website Preview"
                        sandbox="allow-scripts allow-same-origin"
                    />
                </div>
            </div>

            {/* Code Info */}
            <div className="bg-gray-50 border-t border-gray-200 p-4">
                <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Generated HTML/CSS</span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                        Live
                    </span>
                </div>
            </div>
        </div>
    )
}
