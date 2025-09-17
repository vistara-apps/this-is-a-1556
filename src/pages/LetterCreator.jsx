import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDocuments } from '../contexts/DocumentContext'
import { useAuth } from '../contexts/AuthContext'
import { Download, Send } from 'lucide-react'
import { format } from 'date-fns'

const letterTemplates = {
  'thank-you': {
    name: 'Thank You Letter',
    content: `Dear {recipientName},

I hope this letter finds you well. I wanted to take a moment to express my sincere gratitude for your recent business and the trust you have placed in our services.

Your partnership means a great deal to us, and we are committed to continuing to provide you with the highest level of service and quality. We truly appreciate the opportunity to work with you and look forward to our continued collaboration.

Thank you once again for choosing us. If you have any questions or need assistance with anything, please don't hesitate to reach out.

Warm regards,

{senderName}
{companyName}`
  },
  'proposal': {
    name: 'Business Proposal',
    content: `Dear {recipientName},

I hope this letter finds you in good health and high spirits. I am writing to present a business proposal that I believe could be mutually beneficial for both our organizations.

After careful consideration and analysis of your business needs, I would like to propose a partnership that could help streamline your operations and increase efficiency. Our solution offers:

• Comprehensive service delivery
• Cost-effective implementation
• Ongoing support and maintenance
• Measurable results and ROI

I would welcome the opportunity to discuss this proposal in more detail at your convenience. Please let me know when you might be available for a meeting or call.

I look forward to hearing from you soon.

Best regards,

{senderName}
{companyName}`
  },
  'follow-up': {
    name: 'Follow-up Letter',
    content: `Dear {recipientName},

I hope this message finds you well. I wanted to follow up on our recent conversation regarding {subject}.

As discussed, I believe our services could provide significant value to your organization. I wanted to ensure that you have all the information you need to make an informed decision.

If you have any additional questions or would like to discuss next steps, please feel free to contact me at your convenience. I am happy to provide any additional information or clarification that might be helpful.

I appreciate your time and consideration, and I look forward to the possibility of working together.

Best regards,

{senderName}
{companyName}`
  },
  'custom': {
    name: 'Custom Letter',
    content: `Dear {recipientName},

{customContent}

Sincerely,

{senderName}
{companyName}`
  }
}

export default function LetterCreator() {
  const navigate = useNavigate()
  const { saveDocument } = useDocuments()
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  const [letter, setLetter] = useState({
    letterNumber: `LTR-${Date.now().toString().slice(-6)}`,
    type: 'thank-you',
    date: format(new Date(), 'yyyy-MM-dd'),
    recipientName: '',
    recipientEmail: '',
    recipientAddress: '',
    subject: '',
    content: letterTemplates['thank-you'].content,
    senderName: user?.companyName || 'Your Name',
    companyName: user?.companyName || 'Your Company'
  })

  const handleTemplateChange = (templateType) => {
    setLetter(prev => ({
      ...prev,
      type: templateType,
      content: letterTemplates[templateType].content
    }))
  }

  const replaceTokens = (content) => {
    return content
      .replace(/{recipientName}/g, letter.recipientName || '[Recipient Name]')
      .replace(/{senderName}/g, letter.senderName || '[Your Name]')
      .replace(/{companyName}/g, letter.companyName || '[Your Company]')
      .replace(/{subject}/g, letter.subject || '[Subject]')
      .replace(/{customContent}/g, letter.customContent || '[Your message here]')
  }

  const handleSave = async () => {
    setLoading(true)
    try {
      const letterData = {
        ...letter,
        userId: user.userId,
        content: replaceTokens(letter.content)
      }
      
      saveDocument('letters', letterData)
      navigate('/archive')
    } catch (error) {
      console.error('Failed to save letter:', error)
    } finally {
      setLoading(false)
    }
  }

  const generatePDF = () => {
    const letterContent = `
${letter.companyName}
Date: ${letter.date}

${letter.recipientName}
${letter.recipientAddress}

Subject: ${letter.subject}

${replaceTokens(letter.content)}
    `

    const blob = new Blob([letterContent], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `letter-${letter.letterNumber}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Create Business Letter</h1>
          <p className="text-muted mt-2">Draft professional business correspondence</p>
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
            <span>{loading ? 'Saving...' : 'Save Letter'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Letter Form */}
        <div className="space-y-6">
          {/* Template Selection */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Letter Template</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {Object.entries(letterTemplates).map(([key, template]) => (
                <button
                  key={key}
                  onClick={() => handleTemplateChange(key)}
                  className={`p-3 text-left border rounded-md transition-colors ${
                    letter.type === key
                      ? 'border-primary bg-primary/5 text-primary'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-medium">{template.name}</div>
                  <div className="text-sm text-muted mt-1">
                    {key === 'thank-you' && 'Express gratitude to clients'}
                    {key === 'proposal' && 'Present business opportunities'}
                    {key === 'follow-up' && 'Follow up on conversations'}
                    {key === 'custom' && 'Create your own letter'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Basic Info */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Letter Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Letter Number
                </label>
                <input
                  type="text"
                  value={letter.letterNumber}
                  onChange={(e) => setLetter(prev => ({ ...prev, letterNumber: e.target.value }))}
                  className="input-default w-full"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={letter.date}
                  onChange={(e) => setLetter(prev => ({ ...prev, date: e.target.value }))}
                  className="input-default w-full"
                />
              </div>
            </div>
          </div>

          {/* Recipient Info */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Recipient Information</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Recipient Name
                  </label>
                  <input
                    type="text"
                    value={letter.recipientName}
                    onChange={(e) => setLetter(prev => ({ ...prev, recipientName: e.target.value }))}
                    className="input-default w-full"
                    placeholder="Recipient or Company Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={letter.recipientEmail}
                    onChange={(e) => setLetter(prev => ({ ...prev, recipientEmail: e.target.value }))}
                    className="input-default w-full"
                    placeholder="recipient@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Address
                </label>
                <textarea
                  value={letter.recipientAddress}
                  onChange={(e) => setLetter(prev => ({ ...prev, recipientAddress: e.target.value }))}
                  className="input-default w-full h-20"
                  placeholder="Recipient address"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  value={letter.subject}
                  onChange={(e) => setLetter(prev => ({ ...prev, subject: e.target.value }))}
                  className="input-default w-full"
                  placeholder="Letter subject"
                />
              </div>
            </div>
          </div>

          {/* Sender Info */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Sender Information</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  value={letter.senderName}
                  onChange={(e) => setLetter(prev => ({ ...prev, senderName: e.target.value }))}
                  className="input-default w-full"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-2">
                  Company Name
                </label>
                <input
                  type="text"
                  value={letter.companyName}
                  onChange={(e) => setLetter(prev => ({ ...prev, companyName: e.target.value }))}
                  className="input-default w-full"
                  placeholder="Your company"
                />
              </div>
            </div>
          </div>

          {/* Custom Content for Custom Template */}
          {letter.type === 'custom' && (
            <div className="card-default">
              <h2 className="text-lg font-semibold text-text mb-4">Custom Content</h2>
              <textarea
                value={letter.customContent || ''}
                onChange={(e) => setLetter(prev => ({ ...prev, customContent: e.target.value }))}
                className="input-default w-full h-32"
                placeholder="Write your custom letter content here..."
              />
            </div>
          )}

          {/* Letter Content Editor */}
          <div className="card-default">
            <h2 className="text-lg font-semibold text-text mb-4">Letter Content</h2>
            <textarea
              value={letter.content}
              onChange={(e) => setLetter(prev => ({ ...prev, content: e.target.value }))}
              className="input-default w-full h-64 font-mono text-sm"
              placeholder="Letter content..."
            />
            <div className="mt-2 text-xs text-muted">
              Use {'{recipientName}'}, {'{senderName}'}, {'{companyName}'}, {'{subject}'} as placeholders
            </div>
          </div>
        </div>

        {/* Letter Preview */}
        <div className="space-y-6">
          <div className="card-default sticky top-4">
            <h2 className="text-lg font-semibold text-text mb-4">Letter Preview</h2>
            
            <div className="bg-white border border-gray-300 p-6 rounded-md shadow-sm min-h-96 font-serif text-sm leading-relaxed">
              <div className="mb-6">
                <div className="font-semibold">{letter.companyName}</div>
                <div className="text-right text-muted">Date: {letter.date}</div>
              </div>
              
              <div className="mb-6">
                <div className="font-medium">{letter.recipientName || '[Recipient Name]'}</div>
                {letter.recipientAddress && (
                  <div className="text-muted whitespace-pre-line">{letter.recipientAddress}</div>
                )}
              </div>
              
              {letter.subject && (
                <div className="mb-4">
                  <strong>Subject: {letter.subject}</strong>
                </div>
              )}
              
              <div className="whitespace-pre-line leading-relaxed">
                {replaceTokens(letter.content)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}