import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDocuments } from '../contexts/DocumentContext'
import { useAuth } from '../contexts/AuthContext'
import { Download, Send } from 'lucide-react'
import { format } from 'date-fns'

export default function ReceiptCreator() {
  const navigate = useNavigate()
  const { saveDocument } = useDocuments()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const [receipt, setReceipt] = useState({
    receiptNumber: `REC-${Date.now().toString().slice(-6)}`,
    date: format(new Date(), 'yyyy-MM-dd'),
    customerName: '',
    customerEmail: '',
    amount: '',
    paymentMethod: 'cash',
    description: '',
    notes: ''
  })

  const handleSave = async () => {
    setLoading(true)
    try {
      const receiptData = {
        ...receipt,
        userId: user.userId,
        amount: parseFloat(receipt.amount) || 0
      }
      
      saveDocument('receipts', receiptData)
      navigate('/archive')
    } catch (error) {
      console.error('Failed to save receipt:', error)
    } finally {
      setLoading(false)
    }
  }

  const generatePDF = () => {
    const receiptContent = `
RECEIPT

Receipt #: ${receipt.receiptNumber}
Date: ${receipt.date}

Customer: ${receipt.customerName}
Amount: $${receipt.amount}
Payment Method: ${receipt.paymentMethod}
Description: ${receipt.description}

Notes: ${receipt.notes}

Thank you for your business!
    `

    const blob = new Blob([receiptContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `receipt-${receipt.receiptNumber}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Create Receipt</h1>
          <p className="text-muted mt-2">Issue branded receipts for customer transactions</p>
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
            <span>{loading ? 'Saving...' : 'Save Receipt'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Receipt Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Receipt Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Receipt Number
                </label>
                <input
                  type="text"
                  value={receipt.receiptNumber}
                  onChange={(e) => setReceipt(prev => ({ ...prev, receiptNumber: e.target.value }))}
                  className="input-default w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={receipt.date}
                  onChange={(e) => setReceipt(prev => ({ ...prev, date: e.target.value }))}
                  className="input-default w-full"
                />
              </div>
            </div>
          </div>

          {/* Customer Info */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Customer Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Customer Name
                </label>
                <input
                  type="text"
                  value={receipt.customerName}
                  onChange={(e) => setReceipt(prev => ({ ...prev, customerName: e.target.value }))}
                  className="input-default w-full"
                  placeholder="Customer or Company Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  value={receipt.customerEmail}
                  onChange={(e) => setReceipt(prev => ({ ...prev, customerEmail: e.target.value }))}
                  className="input-default w-full"
                  placeholder="customer@email.com"
                />
              </div>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Transaction Details</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Amount ($)
                  </label>
                  <input
                    type="number"
                    value={receipt.amount}
                    onChange={(e) => setReceipt(prev => ({ ...prev, amount: e.target.value }))}
                    className="input-default w-full"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Payment Method
                  </label>
                  <select
                    value={receipt.paymentMethod}
                    onChange={(e) => setReceipt(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className="input-default w-full"
                  >
                    <option value="cash">Cash</option>
                    <option value="credit">Credit Card</option>
                    <option value="debit">Debit Card</option>
                    <option value="check">Check</option>
                    <option value="bank_transfer">Bank Transfer</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Description
                </label>
                <input
                  type="text"
                  value={receipt.description}
                  onChange={(e) => setReceipt(prev => ({ ...prev, description: e.target.value }))}
                  className="input-default w-full"
                  placeholder="What was this payment for?"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  value={receipt.notes}
                  onChange={(e) => setReceipt(prev => ({ ...prev, notes: e.target.value }))}
                  className="input-default w-full h-20"
                  placeholder="Additional notes..."
                />
              </div>
            </div>
          </div>
        </div>

        {/* Receipt Preview */}
        <div className="lg:col-span-1">
          <div className="card-default sticky top-4">
            <h2 className="text-lg font-semibold text-text mb-4">Receipt Preview</h2>
            
            <div className="space-y-4 text-sm border-2 border-dashed border-gray-300 p-4 rounded-md">
              <div className="text-center border-b pb-3">
                <h3 className="text-lg font-bold text-text">{user?.companyName || 'Your Company'}</h3>
                <p className="text-xs text-muted">RECEIPT</p>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted">Receipt #:</span>
                  <span className="text-text">{receipt.receiptNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Date:</span>
                  <span className="text-text">{receipt.date}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Customer:</span>
                  <span className="text-text">{receipt.customerName || 'Customer Name'}</span>
                </div>
              </div>
              
              <div className="border-t pt-3 space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted">Description:</span>
                  <span className="text-text text-right">{receipt.description || 'Service/Product'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Payment Method:</span>
                  <span className="text-text capitalize">{receipt.paymentMethod}</span>
                </div>
              </div>
              
              <div className="border-t pt-3">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-text">Amount Paid:</span>
                  <span className="font-bold text-lg text-accent">
                    ${receipt.amount || '0.00'}
                  </span>
                </div>
              </div>
              
              {receipt.notes && (
                <div className="border-t pt-3">
                  <p className="text-xs text-muted">{receipt.notes}</p>
                </div>
              )}
              
              <div className="text-center border-t pt-3">
                <p className="text-xs text-muted">Thank you for your business!</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}