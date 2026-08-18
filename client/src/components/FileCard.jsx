import { Download, Trash2, Share2, Clock, File, Image, FileText, Music, Video } from 'lucide-react'

function getFileIcon(filename) {
  const ext = filename.split('.').pop().toLowerCase()
  if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext))
    return <Image className="w-6 h-6 text-purple-500" />
  if (['mp4', 'avi', 'mov', 'mkv'].includes(ext))
    return <Video className="w-6 h-6 text-pink-500" />
  if (['mp3', 'wav', 'ogg'].includes(ext))
    return <Music className="w-6 h-6 text-yellow-500" />
  if (['pdf', 'doc', 'docx', 'txt'].includes(ext))
    return <FileText className="w-6 h-6 text-blue-500" />
  return <File className="w-6 h-6 text-gray-500" />
}

function formatSize(bytes) {
  if (!bytes) return 'Unknown'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric'
  })
}

export default function FileCard({ file, onDownload, onDelete, onShare }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex items-center justify-between hover:shadow-md transition duration-200 group">

      {/* Left - Icon + Info */}
      <div className="flex items-center gap-4 min-w-0">
        <div className="bg-gray-50 border border-gray-200 p-3 rounded-xl flex-shrink-0">
          {getFileIcon(file.name)}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-gray-800 truncate max-w-[200px] sm:max-w-[300px]">
            {file.name}
          </p>
          <div className="flex items-center gap-3 mt-1">
            <span className="text-xs text-gray-400">{formatSize(file.size)}</span>
            <span className="text-gray-300">•</span>
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Clock className="w-3 h-3" />
              {formatDate(file.lastModified)}
            </span>
          </div>
        </div>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-2 flex-shrink-0 ml-4">
        <button
          onClick={() => onDownload(file.name)}
          title="Download"
          className="p-2 rounded-lg text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 transition duration-200"
        >
          <Download className="w-4 h-4" />
        </button>
        <button
          onClick={() => onShare(file.name)}
          title="Share"
          className="p-2 rounded-lg text-gray-500 hover:text-green-600 hover:bg-green-50 transition duration-200"
        >
          <Share2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(file.name)}
          title="Delete"
          className="p-2 rounded-lg text-gray-500 hover:text-red-600 hover:bg-red-50 transition duration-200"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>

    </div>
  )
}