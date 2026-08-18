import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signOut } from 'aws-amplify/auth'
import { Cloud, LogOut, User, ChevronDown, Loader } from 'lucide-react'

export default function Navbar({ userEmail }) {
  const navigate = useNavigate()
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogout = async () => {
    setLoading(true)
    try {
      await signOut()
      navigate('/login')
    } catch (err) {
      console.error('Logout error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between shadow-sm">

      {/* Left - Logo */}
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-2 rounded-xl">
          <Cloud className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold text-gray-800">CloudStore</span>
      </div>

      {/* Right - User Menu */}
      <div className="relative">
        <button
          onClick={() => setDropdownOpen(!dropdownOpen)}
          className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 px-3 py-2 rounded-xl transition duration-200"
        >
          <div className="bg-indigo-600 p-1 rounded-full">
            <User className="text-white w-4 h-4" />
          </div>
          <span className="text-sm font-medium text-gray-700 max-w-[150px] truncate">
            {userEmail || 'User'}
          </span>
          <ChevronDown className="text-gray-500 w-4 h-4" />
        </button>

        {/* Dropdown */}
        {dropdownOpen && (
          <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadow-lg z-50">
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-xs text-gray-400">Signed in as</p>
              <p className="text-sm font-medium text-gray-700 truncate">
                {userEmail || 'User'}
              </p>
            </div>
            <button
              onClick={handleLogout}
              disabled={loading}
              className="w-full flex items-center gap-2 px-4 py-3 text-sm text-red-600 hover:bg-red-50 transition duration-200 rounded-b-xl"
            >
              {loading
                ? <Loader className="w-4 h-4 animate-spin" />
                : <LogOut className="w-4 h-4" />
              }
              {loading ? 'Signing out...' : 'Sign Out'}
            </button>
          </div>
        )}
      </div>

    </nav>
  )
}