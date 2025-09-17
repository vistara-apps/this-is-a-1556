import React, { useState, useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { DocumentProvider } from './contexts/DocumentContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import InvoiceCreator from './pages/InvoiceCreator'
import ReceiptCreator from './pages/ReceiptCreator'
import LetterCreator from './pages/LetterCreator'
import DocumentArchive from './pages/DocumentArchive'
import Settings from './pages/Settings'
import Login from './pages/Login'

function App() {
  return (
    <div className="min-h-screen bg-bg">
      <AuthProvider>
        <DocumentProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="invoices/create" element={<InvoiceCreator />} />
              <Route path="receipts/create" element={<ReceiptCreator />} />
              <Route path="letters/create" element={<LetterCreator />} />
              <Route path="archive" element={<DocumentArchive />} />
              <Route path="settings" element={<Settings />} />
            </Route>
          </Routes>
        </DocumentProvider>
      </AuthProvider>
    </div>
  )
}

export default App