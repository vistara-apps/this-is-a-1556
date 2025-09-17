import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDocuments } from '../contexts/DocumentContext'
import { useAuth } from '../contexts/AuthContext'
import { Plus, Trash2, Download, Send } from 'lucide-react'
import { format } from 'date-fns'

export default function InvoiceCreator() {
  const navigate = useNavigate()
  const { saveDocument } = useDocuments()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const [invoice, setInvoice] = useState({
    invoiceNumber: `INV-${Date.now().toString().slice(-6)}`,
    issueDate: format(new Date(), 'yyyy-MM-dd'),
    dueDate: format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'yyyy-MM-dd'),
    customerName: '',
    customerEmail: '',
    customerAddress: '',
    items: [
      { description: '', quantity: 1, rate: 0, amount: 0 }
    ],
    notes: '',
    status: 'draft'
  })

  const addItem = () => {
    setInvoice(prev => ({
      ...prev,
      items: [...prev.items, { description: '', quantity: 1, rate: 0, amount: 0 }]
    }))
  }

  const removeItem = (index) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }))
  }

  const updateItem = (index, field, value) => {
    setInvoice(prev => {
      const newItems = [...prev.items]
      newItems[index] = { ...newItems[index], [field]: value }
      
      if (field === 'quantity' || field === 'rate') {
        newItems[index].amount = newItems[index].quantity * newItems[index].rate
      }
      
      return { ...prev, items: newItems }
    })
  }

  const subtotal = invoice.items.reduce((sum, item) => sum + item.amount, 0)
  const tax = subtotal * 0.1 // 10% tax
  const total = subtotal + tax

  const handleSave = async () => {
    setLoading(true)
    try {
      const invoiceData = {
        ...invoice,
        userId: user.userId,
        totalAmount: total.toFixed(2),
        subtotal: subtotal.toFixed(2),
        tax: tax.toFixed(2)
      }
      
      saveDocument('invoices', invoiceData)
      navigate('/archive')
    } catch (error) {
      console.error('Failed to save invoice:', error)
    } finally {
      setLoading(false)
    }
  }

  const generatePDF = () => {
    // In a real app, this would use a PDF library
    const invoiceContent = `
INVOICE

Invoice #: ${invoice.invoiceNumber}
Date: ${invoice.issueDate}
Due Date: ${invoice.dueDate}

Bill To:
${invoice.customerName}
${invoice.customerAddress}

Items:
${invoice.items.map(item => 
  `${item.description} - Qty: ${item.quantity} - Rate: $${item.rate} - Amount: $${item.amount.toFixed(2)}`
).join('\n')}

Subtotal: $${subtotal.toFixed(2)}
Tax (10%): $${tax.toFixed(2)}
Total: $${total.toFixed(2)}

Notes: ${invoice.notes}
    `

    const blob = new Blob([invoiceContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `invoice-${invoice.invoiceNumber}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Create Invoice</h1>
          <p className="text-muted mt-2">Generate professional invoices for your clients</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={generatePDF}
            className="btn-outline flex items-center space-x-2"
          >
            <Download className="w-4 h-4" />
            <span>Download</span>
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="btn-primary flex items-center space-x-2"
          >
            <Send className="w-4 h-4" />
            <span>{loading ? 'Saving...' : 'Save & Send'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Invoice Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Invoice Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Invoice Number
                </label>
                <input
                  type="text"
                  value={invoice.invoiceNumber}
                  onChange={(e) => setInvoice(prev => ({ ...prev, invoiceNumber: e.target.value }))}
                  className="input-default w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Issue Date
                </label>
                <input
                  type="date"
                  value={invoice.issueDate}
                  onChange={(e) => setInvoice(prev => ({ ...prev, issueDate: e.target.value }))}
                  className="input-default w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Due Date
                </label>
                <input
                  type="date"
                  value={invoice.dueDate}
                  onChange={(e) => setInvoice(prev => ({ ...prev, dueDate: e.target.value }))}
                  className="input-default w-full"
                />
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Bill To</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={invoice.customerName}
                  onChange={(e) => setInvoice(prev => ({ ...prev, customerName: e.target.value }))}
                  className="input-default w-full"
                  placeholder="Customer or Company Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={invoice.customerEmail}
                  onChange={(e) => setInvoice(prev => ({ ...prev, customerEmail: e.target.value }))}
                  className="input-default w-full"
                  placeholder="customer@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Address
                </label>
                <textarea
                  value={invoice.customerAddress}
                  onChange={(e) => setInvoice(prev => ({ ...prev, customerAddress: e.target.value }))}
                  className="input-default w-full h-20"
                  placeholder="Customer address"
                />
              </div>
            </div>
          </div>

          {/* Items */}
          <div className="card-default">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text">Items</h2>
              <button
                onClick={addItem}
                className="btn-outline flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add Item</span>
              </button>
            </div>
            
            <div className="space-y-4">
              {invoice.items.map((item, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 border border-gray-200 rounded-md">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-text mb-2">
                      Description
                    </label>
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) => updateItem(index, 'description', e.target.value)}
                      className="input-default w-full"
                      placeholder="Item description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateItem(index, 'quantity', parseFloat(e.target.value) || 0)}
                      className="input-default w-full"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Rate ($)
                    </label>
                    <input
                      type="number"
                      value={item.rate}
                      onChange={(e) => updateItem(index, 'rate', parseFloat(e.target.value) || 0)}
                      className="input-default w-full"
                      min="0"
                      step="0.01"
                    />
                  </div>
                  <div className="flex items-end space-x-2">
                    <div className="flex-1">
                      <label className="block text-sm font-medium text-text mb-2">
                        Amount ($)
                      </label>
                      <input
                        type="text"
                        value={item.amount.toFixed(2)}
                        readOnly
                        className="input-default w-full bg-gray-50"
                      />
                    </div>
                    {invoice.items.length > 1 && (
                      <button
                        onClick={() => removeItem(index)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Notes */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Notes</h2>
            <textarea
              value={invoice.notes}
              onChange={(e) => setInvoice(prev => ({ ...prev, notes: e.target.value }))}
              className="input-default w-full h-24"
              placeholder="Additional notes or payment terms..."
            />
          </div>
        </div>

        {/* Invoice Preview */}
        <div className="lg:col-span-1">
          <div className="card-default sticky top-4">
            <h2 className="text-lg font-semibold text-text mb-4">Invoice Preview</h2>
            
            <div className="space-y-4 text-sm">
              <div className="text-center border-b pb-4">
                <h3 className="text-lg font-bold text-text">INVOICE</h3>
                <p className="text-muted">{invoice.invoiceNumber}</p>
              </div>
              
              <div>
                <p className="font-medium text-text">{user?.companyName || 'Your Company'}</p>
                <p className="text-muted text-xs mt-1">Invoice Date: {invoice.issueDate}</p>
                <p className="text-muted text-xs">Due Date: {invoice.dueDate}</p>
              </div>
              
              <div className="border-t pt-4">
                <p className="font-medium text-text mb-1">Bill To:</p>
                <p className="text-muted">{invoice.customerName || 'Customer Name'}</p>
                {invoice.customerAddress && (
                  <p className="text-muted text-xs">{invoice.customerAddress}</p>
                )}
              </div>
              
              <div className="border-t pt-4">
                <p className="font-medium text-text mb-2">Items:</p>
                {invoice.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-xs mb-1">
                    <span className="text-muted truncate flex-1 mr-2">
                      {item.description || 'Item description'}
                    </span>
                    <span className="text-text">${item.amount.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              
              <div className="border-t pt-4 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Subtotal:</span>
                  <span className="text-text">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Tax (10%):</span>
                  <span className="text-text">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span className="text-text">Total:</span>
                  <span className="text-text">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}