import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { X, Upload, File, CheckCircle, Loader, AlertCircle } from 'lucide-react'

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export default function UploadModal({ onClose, onUpload }) {
  const [selectedFiles, setSelectedFiles] = useState([])
  const [uploadStatus, setUploadStatus] = useState({})
  // uploadStatus shape: { filename: 'idle' | 'uploading' | 'done' | 'error' }

  const onDrop = useCallback((acceptedFiles) => {
    setSelectedFiles(prev => {
      const existing = prev.map(f => f.name)
      const newFiles = acceptedFiles.filter(f => !existing.includes(f.name))
      return [...prev, ...newFiles]
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true
  })

  const removeFile = (name) => {
    setSelectedFiles(prev => prev.filter(f => f.name !== name))
    setUploadStatus(prev => {
      const copy = { ...prev }
      delete copy[name]
      return copy
    })
  }

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return

    for (const file of selectedFiles) {
      setUploadStatus(prev => ({ ...prev, [file.name]: 'uploading' }))
      try {
        await onUpload(file)
        setUploadStatus(prev => ({ ...prev, [file.name]: 'done' }))
      } catch (err) {
        setUploadStatus(prev => ({ ...prev, [file.name]: 'error' }))
      }
    }
  }

  const allDone = selectedFiles.length > 0 &&
    selectedFiles.every(f => uploadStatus[f.name] === 'done')

  const isUploading = selectedFiles.some(f => uploadStatus[f.name] === 'uploading')

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg">

        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-800">Upload Files</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition duration-200"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">

          {/* Dropzone */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition duration-200
              ${isDragActive
                ? 'border-indigo-500 bg-indigo-50'
                : 'border-gray-300 hover:border-indigo-400 hover:bg-gray-50'
              }`}
          >
            <input {...getInputProps()} />
            <Upload className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
            {isDragActive
              ? <p className="text-indigo-600 font-medium">Drop files here...</p>
              : (
                <>
                  <p className="text-gray-600 font-medium">Drag & drop files here</p>
                  <p className="text-gray-400 text-sm mt-1">or click to browse</p>
                </>
              )
            }
          </div>

          {/* Selected Files List */}
          {selectedFiles.length > 0 && (
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {selectedFiles.map(file => (
                <div
                  key={file.name}
                  className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-3 py-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <File className="w-4 h-4 text-gray-400 flex-shrink-0" />
                    <span className="text-sm text-gray-700 truncate">{file.name}</span>
                    <span className="text-xs text-gray-400 flex-shrink-0">
                      {formatSize(file.size)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                    {uploadStatus[file.name] === 'uploading' && (
                      <Loader className="w-4 h-4 text-indigo-500 animate-spin" />
                    )}
                    {uploadStatus[file.name] === 'done' && (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    )}
                    {uploadStatus[file.name] === 'error' && (
                      <AlertCircle className="w-4 h-4 text-red-500" />
                    )}
                    {!uploadStatus[file.name] && (
                      <button
                        onClick={() => removeFile(file.name)}
                        className="p-1 hover:bg-gray-200 rounded transition duration-200"
                      >
                        <X className="w-3 h-3 text-gray-500" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={onClose}
              className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition duration-200"
            >
              {allDone ? 'Close' : 'Cancel'}
            </button>
            {!allDone && (
              <button
                onClick={handleUpload}
                disabled={selectedFiles.length === 0 || isUploading}
                className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white rounded-lg text-sm font-medium transition duration-200 flex items-center justify-center gap-2"
              >
                {isUploading && <Loader className="w-4 h-4 animate-spin" />}
                {isUploading ? 'Uploading...' : `Upload ${selectedFiles.length > 0 ? `(${selectedFiles.length})` : ''}`}
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}