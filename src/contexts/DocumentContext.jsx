import React, { createContext, useContext, useState, useEffect } from 'react'

const DocumentContext = createContext()

export function useDocuments() {
  const context = useContext(DocumentContext)
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentProvider')
  }
  return context
}

export function DocumentProvider({ children }) {
  const [documents, setDocuments] = useState({
    invoices: [],
    receipts: [],
    letters: []
  })

  useEffect(() => {
    // Load documents from localStorage
    const storedDocs = localStorage.getItem('docugenius_documents')
    if (storedDocs) {
      setDocuments(JSON.parse(storedDocs))
    }
  }, [])

  const saveDocument = (type, document) => {
    const newDocument = {
      ...document,
      id: Date.now().toString(),
      dateGenerated: new Date().toISOString()
    }

    const updatedDocs = {
      ...documents,
      [type]: [...documents[type], newDocument]
    }

    setDocuments(updatedDocs)
    localStorage.setItem('docugenius_documents', JSON.stringify(updatedDocs))
    return newDocument
  }

  const deleteDocument = (type, id) => {
    const updatedDocs = {
      ...documents,
      [type]: documents[type].filter(doc => doc.id !== id)
    }

    setDocuments(updatedDocs)
    localStorage.setItem('docugenius_documents', JSON.stringify(updatedDocs))
  }

  const value = {
    documents,
    saveDocument,
    deleteDocument
  }

  return (
    <DocumentContext.Provider value={value}>
      {children}
    </DocumentContext.Provider>
  )
}