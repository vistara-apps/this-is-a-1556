import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Bell, Search, User } from 'lucide-react'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-surface border-b border-gray-200 px-4 md:px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h1 className="text-2xl font-semibold text-text hidden md:block">
            Welcome back, {user?.companyName || 'User'}
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
            <input
              type="text"
              placeholder="Search documents..."
              className="input-default pl-10 w-64"
            />
          </div>
          
          <button className="p-2 text-muted hover:text-text transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          
          <div className="relative group">
            <button className="flex items-center space-x-2 p-2 rounded-md hover:bg-gray-100 transition-colors">
              <User className="w-5 h-5 text-muted" />
              <span className="text-sm text-text hidden md:block">{user?.email}</span>
            </button>
            
            <div className="absolute right-0 mt-2 w-48 bg-surface rounded-md shadow-card border hidden group-hover:block">
              <div className="py-1">
                <button
                  onClick={logout}
                  className="block w-full text-left px-4 py-2 text-sm text-text hover:bg-gray-100"
                >
                  Sign out
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}