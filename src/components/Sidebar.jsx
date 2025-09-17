import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  Home, 
  FileText, 
  Receipt, 
  Mail, 
  Archive, 
  Settings,
  Zap
} from 'lucide-react'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Create Invoice', href: '/invoices/create', icon: FileText },
  { name: 'Create Receipt', href: '/receipts/create', icon: Receipt },
  { name: 'Create Letter', href: '/letters/create', icon: Mail },
  { name: 'Document Archive', href: '/archive', icon: Archive },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-surface border-r border-gray-200 flex flex-col">
      <div className="p-6">
        <div className="flex items-center space-x-2">
          <Zap className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-bold text-text">DocuGenius</h1>
        </div>
        <p className="text-sm text-muted mt-2">Document Management Made Easy</p>
      </div>
      
      <nav className="flex-1 px-4">
        <ul className="space-y-1">
          {navigation.map((item) => (
            <li key={item.name}>
              <NavLink
                to={item.href}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-muted hover:text-text hover:bg-gray-100'
                  }`
                }
              >
                <item.icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-200">
        <div className="bg-accent/10 rounded-md p-3">
          <p className="text-sm font-medium text-accent">Pro Plan</p>
          <p className="text-xs text-muted mt-1">Unlimited documents</p>
        </div>
      </div>
    </div>
  )
}