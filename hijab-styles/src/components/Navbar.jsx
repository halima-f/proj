import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { currentUser } = useAuth()
  
  return (
    <nav className="border-b border-gray-200 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-light tracking-tight">
          HIJAB STYLES
        </Link>
        <div className="flex items-center space-x-4">
          {currentUser ? (
            <span className="text-sm">{currentUser.email}</span>
          ) : (
            <Link 
              to="/login" 
              className="px-4 py-2 border border-black text-sm hover:bg-black hover:text-white transition"
            >
              LOGIN
            </Link>
          )}
        </div>
      </div>
    </nav>
  )
}