import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { fetchAuthSession, getCurrentUser } from 'aws-amplify/auth'
import { Upload, Search, FolderOpen, Loader } from 'lucide-react'
import Navbar from '../components/Navbar'
import FileCard from '../components/FileCard'
import UploadModal from '../components/Upload'
import ShareModal from '../components/Share'
import { listFiles, getUploadURL, getDownloadURL, deleteFile, getShareURL } from '../services/api'

export default function Dashboard() {
  const navigate = useNavigate()
  const [userEmail, setUserEmail] = useState('')
  const [files, setFiles] = useState([])
  const [filteredFiles, setFilteredFiles] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [showUpload, setShowUpload] = useState(false)
  const [shareFile, setShareFile] = useState(null) // filename string or null


  useEffect(() => {
    const init = async () => {
      try {
        const user = await getCurrentUser()
        setUserEmail(user.signInDetails?.loginId || user.username)
        await loadFiles()
      } catch (err) {
        navigate('/login')
      }
    }
    init()
  }, [])

  
  useEffect(() => {
    if (!search.trim()) {
      setFilteredFiles(files)
    } else {
      setFilteredFiles(
        files.filter(f => f.name.toLowerCase().includes(search.toLowerCase()))
      )
    }
  }, [search, files])

  const loadFiles = async () => {
    setLoading(true)
    try {
      const data = await listFiles()
      setFiles(data)
      setFilteredFiles(data)
    } catch (err) {
      console.error('Failed to load files:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleUpload = async (file) => {
    // 1. Get presigned URL from backend
    const { uploadURL, key } = await getUploadURL(file.name, file.type)
    // 2. PUT file directly to S3
    await fetch(uploadURL, {
      method: 'PUT',
      headers: { 'Content-Type': file.type },
      body: file
    })
    // 3. Refresh file list
    await loadFiles()
  }

  const handleDownload = async (filename) => {
    try {
      const { downloadURL } = await getDownloadURL(filename)
      window.open(downloadURL, '_blank')
    } catch (err) {
      console.error('Download failed:', err)
    }
  }

  const handleDelete = async (filename) => {
    if (!window.confirm(`Delete "${filename}"?`)) return
    try {
      await deleteFile(filename)
      await loadFiles()
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }

  const handleGetShareURL = async (filename) => {
    const { shareURL } = await getShareURL(filename)
    return shareURL
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userEmail={userEmail} />

      <main className="max-w-4xl mx-auto px-4 py-8">

        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">My Files</h2>
            <p className="text-sm text-gray-500 mt-1">{files.length} file{files.length !== 1 ? 's' : ''} stored</p>
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition duration-200 shadow-sm"
          >
            <Upload className="w-4 h-4" />
            Upload Files
          </button>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search files..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm"
          />
        </div>

        {/* File List */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <Loader className="w-8 h-8 animate-spin mb-3" />
            <p className="text-sm">Loading files...</p>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-gray-400">
            <FolderOpen className="w-14 h-14 mb-4 text-gray-300" />
            <p className="text-lg font-medium text-gray-500">
              {search ? 'No files match your search' : 'No files uploaded yet'}
            </p>
            <p className="text-sm mt-1">
              {search ? 'Try a different search term' : 'Click "Upload Files" to get started'}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredFiles.map(file => (
              <FileCard
                key={file.name}
                file={file}
                onDownload={handleDownload}
                onDelete={handleDelete}
                onShare={(name) => setShareFile(name)}
              />
            ))}
          </div>
        )}

      </main>

      {/* Upload Modal */}
      {showUpload && (
        <UploadModal
          onClose={() => {
            setShowUpload(false)
            loadFiles()
          }}
          onUpload={handleUpload}
        />
      )}

      {/* Share Modal */}
      {shareFile && (
        <ShareModal
          filename={shareFile}
          onClose={() => setShareFile(null)}
          onGetShareURL={handleGetShareURL}
        />
      )}

    </div>
  )
}