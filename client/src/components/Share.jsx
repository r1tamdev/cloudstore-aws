import { useState } from 'react'
import { X, Copy, CheckCheck, Link, Loader } from 'lucide-react'

export default function ShareModal({ filename, onClose, onGetShareURL }) {
  const [shareURL, setShareURL] = useState('')
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    setLoading(true)
    setError('')
    try {
      const url = await onGetShareURL(filename)
      setShareURL(url)
    } catch (err) {
      setError('Failed to generate link. Try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(shareURL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Share File</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition duration-200"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">

          {/* Filename */}
          <div className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-3">
            <p className="text-xs text-gray-400 mb-1">File</p>
            <p className="text-sm font-medium text-gray-700 truncate">{filename}</p>
          </div>

          {/* Info */}
          <p className="text-sm text-gray-500">
            Generate a secure shareable link valid for <span className="font-medium text-gray-700">1 hour</span>.
            Anyone with the link can download this file.
          </p>

          {/* Error */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">
              {error}
            </div>
          )}

          {/* Generated URL */}
          {shareURL && (
            <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-xl px-4 py-3">
              <Link className="w-4 h-4 text-indigo-500 flex-shrink-0" />
              <p className="text-sm text-indigo-700 truncate flex-1">{shareURL}</p>
              <button
                onClick={handleCopy}
                className="flex-shrink-0 flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800 transition duration-200"
              >
                {copied
                  ? <><CheckCheck className="w-4 h-4 text-green-500" /> Copied</>
                  : <><Copy className="w-4 h-4" /> Copy</>
                }
              </button>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition duration-200"
            >
              Close
            </button>
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white rounded-lg text-sm font-medium transition duration-200 flex items-center justify-center gap-2"
            >
              {loading && <Loader className="w-4 h-4 animate-spin" />}
              {loading ? 'Generating...' : shareURL ? 'Regenerate' : 'Generate Link'}
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}