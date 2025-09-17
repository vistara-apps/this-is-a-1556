import React from 'react'
import { Link } from 'react-router-dom'
import { useDocuments } from '../contexts/DocumentContext'
import { FileText, Receipt, Mail, Archive, Plus, TrendingUp } from 'lucide-react'

export default function Dashboard() {
  const { documents } = useDocuments()

  const stats = [
    {
      name: 'Total Invoices',
      value: documents.invoices.length,
      icon: FileText,
      color: 'text-blue-600',
      bg: 'bg-blue-100',
      href: '/invoices/create'
    },
    {
      name: 'Total Receipts',
      value: documents.receipts.length,
      icon: Receipt,
      color: 'text-green-600',
      bg: 'bg-green-100',
      href: '/receipts/create'
    },
    {
      name: 'Total Letters',
      value: documents.letters.length,
      icon: Mail,
      color: 'text-purple-600',
      bg: 'bg-purple-100',
      href: '/letters/create'
    },
    {
      name: 'Total Documents',
      value: documents.invoices.length + documents.receipts.length + documents.letters.length,
      icon: Archive,
      color: 'text-gray-600',
      bg: 'bg-gray-100',
      href: '/archive'
    }
  ]

  const quickActions = [
    {
      name: 'Create Invoice',
      description: 'Generate professional invoices quickly',
      icon: FileText,
      href: '/invoices/create',
      color: 'bg-blue-500'
    },
    {
      name: 'Create Receipt',
      description: 'Issue branded receipts for transactions',
      icon: Receipt,
      href: '/receipts/create',
      color: 'bg-green-500'
    },
    {
      name: 'Create Letter',
      description: 'Draft business correspondence',
      icon: Mail,
      href: '/letters/create',
      color: 'bg-purple-500'
    }
  ]

  const recentDocuments = [
    ...documents.invoices.slice(-3).map(doc => ({ ...doc, type: 'Invoice' })),
    ...documents.receipts.slice(-3).map(doc => ({ ...doc, type: 'Receipt' })),
    ...documents.letters.slice(-3).map(doc => ({ ...doc, type: 'Letter' }))
  ].sort((a, b) => new Date(b.dateGenerated) - new Date(a.dateGenerated)).slice(0, 5)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text">Dashboard</h1>
        <p className="text-muted mt-2">
          Manage your business documents efficiently
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Link
            key={stat.name}
            to={stat.href}
            className="card-default hover:shadow-lg transition-shadow group"
          >
            <div className="flex items-center">
              <div className={`p-3 rounded-lg ${stat.bg} group-hover:scale-110 transition-transform`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm text-muted">{stat.name}</p>
                <p className="text-2xl font-semibold text-text">{stat.value}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-xl font-semibold text-text mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {quickActions.map((action) => (
            <Link
              key={action.name}
              to={action.href}
              className="card-default hover:shadow-lg transition-all group hover:-translate-y-1"
            >
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${action.color} text-white group-hover:scale-110 transition-transform`}>
                  <action.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-text">{action.name}</h3>
                  <p className="text-sm text-muted mt-1">{action.description}</p>
                  <div className="mt-3">
                    <span className="text-primary text-sm font-medium flex items-center">
                      Get started <Plus className="w-4 h-4 ml-1" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Documents */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-text">Recent Documents</h2>
          <Link to="/archive" className="text-primary hover:text-primary/80 text-sm font-medium">
            View all →
          </Link>
        </div>
        
        {recentDocuments.length > 0 ? (
          <div className="card-default">
            <div className="divide-y divide-gray-200">
              {recentDocuments.map((doc, index) => (
                <div key={`${doc.type}-${doc.id}-${index}`} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        {doc.type === 'Invoice' && <FileText className="w-4 h-4 text-blue-600" />}
                        {doc.type === 'Receipt' && <Receipt className="w-4 h-4 text-green-600" />}
                        {doc.type === 'Letter' && <Mail className="w-4 h-4 text-purple-600" />}
                      </div>
                      <div>
                        <p className="font-medium text-text">
                          {doc.type} {doc.invoiceNumber || doc.customerName || doc.recipientName}
                        </p>
                        <p className="text-sm text-muted">
                          {new Date(doc.dateGenerated).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      {doc.totalAmount && (
                        <p className="font-medium text-text">${doc.totalAmount}</p>
                      )}
                      <p className="text-sm text-muted capitalize">{doc.status || 'completed'}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="card-default text-center py-8">
            <Archive className="w-12 h-12 text-muted mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text mb-2">No documents yet</h3>
            <p className="text-muted mb-4">Start by creating your first document</p>
            <Link to="/invoices/create" className="btn-primary">
              Create Invoice
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}