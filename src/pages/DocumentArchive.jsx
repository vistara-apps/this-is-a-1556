import React, { useState } from 'react'
import { useDocuments } from '../contexts/DocumentContext'
import { FileText, Receipt, Mail, Search, Filter, Download, Trash2, Calendar } from 'lucide-react'
import { format } from 'date-fns'

export default function DocumentArchive() {
  const { documents, deleteDocument } = useDocuments()
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState('all')
  const [sortBy, setSortBy] = useState('date')

  // Combine all documents with type info
  const allDocuments = [
    ...documents.invoices.map(doc => ({ ...doc, type: 'invoice', icon: FileText, color: 'text-blue-600' })),
    ...documents.receipts.map(doc => ({ ...doc, type: 'receipt', icon: Receipt, color: 'text-green-600' })),
    ...documents.letters.map(doc => ({ ...doc, type: 'letter', icon: Mail, color: 'text-purple-600' }))
  ]

  // Filter and sort documents
  const filteredDocuments = allDocuments
    .filter(doc => {
      const matchesSearch = 
        doc.customerName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.recipientName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.invoiceNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.receiptNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.letterNumber?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.subject?.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesFilter = filterType === 'all' || doc.type === filterType

      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(b.dateGenerated) - new Date(a.dateGenerated)
        case 'name':
          const nameA = a.customerName || a.recipientName || ''
          const nameB = b.customerName || b.recipientName || ''
          return nameA.localeCompare(nameB)
        case 'amount':
          const amountA = parseFloat(a.totalAmount || a.amount || 0)
          const amountB = parseFloat(b.totalAmount || b.amount || 0)
          return amountB - amountA
        default:
          return 0
      }
    })

  const handleDelete = (type, id) => {
    if (confirm('Are you sure you want to delete this document?')) {
      const documentType = type === 'invoice' ? 'invoices' : type === 'receipt' ? 'receipts' : 'letters'
      deleteDocument(documentType, id)
    }
  }

  const downloadDocument = (doc) => {
    let content = ''
    
    if (doc.type === 'invoice') {
      content = `
INVOICE

Invoice #: ${doc.invoiceNumber}
Date: ${doc.issueDate}
Due Date: ${doc.dueDate}

Bill To:
${doc.customerName}
${doc.customerAddress}

Items:
${doc.items?.map(item => 
  `${item.description} - Qty: ${item.quantity} - Rate: $${item.rate} - Amount: $${item.amount?.toFixed(2)}`
).join('\n') || ''}

Subtotal: $${doc.subtotal}
Tax: $${doc.tax}
Total: $${doc.totalAmount}

Notes: ${doc.notes}
      `
    } else if (doc.type === 'receipt') {
      content = `
RECEIPT

Receipt #: ${doc.receiptNumber}
Date: ${doc.date}

Customer: ${doc.customerName}
Amount: $${doc.amount}
Payment Method: ${doc.paymentMethod}
Description: ${doc.description}

Notes: ${doc.notes}

Thank you for your business!
      `
    } else if (doc.type === 'letter') {
      content = `
${doc.companyName}
Date: ${doc.date}

${doc.recipientName}
${doc.recipientAddress}

Subject: ${doc.subject}

${doc.content}
      `
    }

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${doc.type}-${doc.invoiceNumber || doc.receiptNumber || doc.letterNumber}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text">Document Archive</h1>
        <p className="text-muted mt-2">
          View and manage all your generated documents
        </p>
      </div>

      {/* Search and Filter Bar */}
      <div className="card-default">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted w-4 h-4" />
              <input
                type="text"
                placeholder="Search documents..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-default w-full pl-10"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-muted" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="input-default"
              >
                <option value="all">All Documents</option>
                <option value="invoice">Invoices</option>
                <option value="receipt">Receipts</option>
                <option value="letter">Letters</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-muted" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-default"
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="amount">Sort by Amount</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Documents List */}
      {filteredDocuments.length > 0 ? (
        <div className="card-default">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-text">Document</th>
                  <th className="text-left py-3 px-4 font-semibold text-text">Customer/Recipient</th>
                  <th className="text-left py-3 px-4 font-semibold text-text">Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-text">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-text">Status</th>
                  <th className="text-right py-3 px-4 font-semibold text-text">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredDocuments.map((doc) => (
                  <tr key={`${doc.type}-${doc.id}`} className="hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-gray-100 rounded-lg">
                          <doc.icon className={`w-4 h-4 ${doc.color}`} />
                        </div>
                        <div>
                          <div className="font-medium text-text">
                            {doc.type.charAt(0).toUpperCase() + doc.type.slice(1)}
                          </div>
                          <div className="text-sm text-muted">
                            #{doc.invoiceNumber || doc.receiptNumber || doc.letterNumber}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-text">
                        {doc.customerName || doc.recipientName || 'N/A'}
                      </div>
                      {doc.customerEmail && (
                        <div className="text-sm text-muted">{doc.customerEmail}</div>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <div className="text-text">
                        {format(new Date(doc.dateGenerated), 'MMM dd, yyyy')}
                      </div>
                      <div className="text-sm text-muted">
                        {format(new Date(doc.dateGenerated), 'h:mm a')}
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      {(doc.totalAmount || doc.amount) ? (
                        <div className="font-medium text-text">
                          ${parseFloat(doc.totalAmount || doc.amount).toFixed(2)}
                        </div>
                      ) : (
                        <span className="text-muted">N/A</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        doc.status === 'paid' 
                          ? 'bg-green-100 text-green-800' 
                          : doc.status === 'sent'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {doc.status || 'completed'}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => downloadDocument(doc)}
                          className="p-2 text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(doc.type, doc.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="card-default text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-8 h-8 text-muted" />
          </div>
          <h3 className="text-lg font-medium text-text mb-2">
            {searchTerm || filterType !== 'all' ? 'No documents found' : 'No documents yet'}
          </h3>
          <p className="text-muted mb-6">
            {searchTerm || filterType !== 'all' 
              ? 'Try adjusting your search or filter criteria' 
              : 'Start by creating your first document'
            }
          </p>
          {!searchTerm && filterType === 'all' && (
            <button 
              onClick={() => window.location.href = '/invoices/create'}
              className="btn-primary"
            >
              Create Your First Document
            </button>
          )}
        </div>
      )}

      {/* Summary Stats */}
      {allDocuments.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="card-default text-center">
            <div className="text-2xl font-bold text-blue-600">{documents.invoices.length}</div>
            <div className="text-sm text-muted">Total Invoices</div>
          </div>
          <div className="card-default text-center">
            <div className="text-2xl font-bold text-green-600">{documents.receipts.length}</div>
            <div className="text-sm text-muted">Total Receipts</div>
          </div>
          <div className="card-default text-center">
            <div className="text-2xl font-bold text-purple-600">{documents.letters.length}</div>
            <div className="text-sm text-muted">Total Letters</div>
          </div>
          <div className="card-default text-center">
            <div className="text-2xl font-bold text-accent">
              ${documents.invoices.reduce((sum, inv) => sum + parseFloat(inv.totalAmount || 0), 0).toFixed(2)}
            </div>
            <div className="text-sm text-muted">Total Invoice Value</div>
          </div>
        </div>
      )}
    </div>
  )
}