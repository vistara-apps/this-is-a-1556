import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Building, Upload, Palette, User, Mail, Lock } from 'lucide-react'

export default function Settings() {
  const { user, updateUser } = useAuth()
  const [activeTab, setActiveTab] = useState('profile')
  const [loading, setLoading] = useState(false)

  const [profileData, setProfileData] = useState({
    companyName: user?.companyName || '',
    email: user?.email || '',
    phone: '',
    address: '',
    website: ''
  })

  const [brandingData, setBrandingData] = useState({
    logoUrl: user?.logoUrl || '',
    primaryColor: '#3B82F6',
    accentColor: '#10B981',
    fontFamily: 'Inter'
  })

  const handleProfileSave = async () => {
    setLoading(true)
    try {
      updateUser(profileData)
      alert('Profile updated successfully!')
    } catch (error) {
      console.error('Failed to update profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleBrandingSave = async () => {
    setLoading(true)
    try {
      updateUser({ logoUrl: brandingData.logoUrl })
      alert('Branding updated successfully!')
    } catch (error) {
      console.error('Failed to update branding:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogoUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setBrandingData(prev => ({ ...prev, logoUrl: e.target.result }))
      }
      reader.readAsDataURL(file)
    }
  }

  const tabs = [
    { id: 'profile', name: 'Profile', icon: User },
    { id: 'branding', name: 'Branding', icon: Palette },
    { id: 'subscription', name: 'Subscription', icon: Building },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text">Settings</h1>
        <p className="text-muted mt-2">
          Manage your account and customize your document templates
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Navigation */}
        <div className="lg:w-64">
          <nav className="card-default">
            <ul className="space-y-1">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'bg-primary text-white'
                        : 'text-muted hover:text-text hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="card-default">
              <div className="flex items-center space-x-3 mb-6">
                <User className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-semibold text-text">Profile Information</h2>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleProfileSave(); }} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      value={profileData.companyName}
                      onChange={(e) => setProfileData(prev => ({ ...prev, companyName: e.target.value }))}
                      className="input-default w-full"
                      placeholder="Your company name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                      className="input-default w-full"
                      placeholder="your@email.com"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={profileData.phone}
                      onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      className="input-default w-full"
                      placeholder="+1 (555) 123-4567"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Website
                    </label>
                    <input
                      type="url"
                      value={profileData.website}
                      onChange={(e) => setProfileData(prev => ({ ...prev, website: e.target.value }))}
                      className="input-default w-full"
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Business Address
                  </label>
                  <textarea
                    value={profileData.address}
                    onChange={(e) => setProfileData(prev => ({ ...prev, address: e.target.value }))}
                    className="input-default w-full h-24"
                    placeholder="Your business address"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                  >
                    {loading ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'branding' && (
            <div className="card-default">
              <div className="flex items-center space-x-3 mb-6">
                <Palette className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-semibold text-text">Branding & Templates</h2>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleBrandingSave(); }} className="space-y-6">
                {/* Logo Upload */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Company Logo
                  </label>
                  <div className="flex items-center space-x-4">
                    {brandingData.logoUrl ? (
                      <img
                        src={brandingData.logoUrl}
                        alt="Company Logo"
                        className="w-16 h-16 object-cover rounded-md border border-gray-200"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-gray-100 rounded-md border border-gray-200 flex items-center justify-center">
                        <Building className="w-8 h-8 text-muted" />
                      </div>
                    )}
                    
                    <div>
                      <label className="btn-outline cursor-pointer">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Logo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleLogoUpload}
                          className="hidden"
                        />
                      </label>
                      <p className="text-xs text-muted mt-1">PNG, JPG up to 2MB</p>
                    </div>
                  </div>
                </div>

                {/* Color Scheme */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Primary Color
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={brandingData.primaryColor}
                        onChange={(e) => setBrandingData(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="w-12 h-10 rounded-md border border-gray-300"
                      />
                      <input
                        type="text"
                        value={brandingData.primaryColor}
                        onChange={(e) => setBrandingData(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="input-default flex-1"
                        placeholder="#3B82F6"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Accent Color
                    </label>
                    <div className="flex items-center space-x-3">
                      <input
                        type="color"
                        value={brandingData.accentColor}
                        onChange={(e) => setBrandingData(prev => ({ ...prev, accentColor: e.target.value }))}
                        className="w-12 h-10 rounded-md border border-gray-300"
                      />
                      <input
                        type="text"
                        value={brandingData.accentColor}
                        onChange={(e) => setBrandingData(prev => ({ ...prev, accentColor: e.target.value }))}
                        className="input-default flex-1"
                        placeholder="#10B981"
                      />
                    </div>
                  </div>
                </div>

                {/* Font Selection */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Font Family
                  </label>
                  <select
                    value={brandingData.fontFamily}
                    onChange={(e) => setBrandingData(prev => ({ ...prev, fontFamily: e.target.value }))}
                    className="input-default w-full"
                  >
                    <option value="Inter">Inter (Modern)</option>
                    <option value="Times New Roman">Times New Roman (Classic)</option>
                    <option value="Arial">Arial (Clean)</option>
                    <option value="Georgia">Georgia (Elegant)</option>
                  </select>
                </div>

                {/* Preview */}
                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Preview
                  </label>
                  <div className="border border-gray-200 rounded-md p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      {brandingData.logoUrl ? (
                        <img
                          src={brandingData.logoUrl}
                          alt="Logo"
                          className="w-8 h-8 object-cover rounded"
                        />
                      ) : (
                        <div className="w-8 h-8 bg-gray-200 rounded"></div>
                      )}
                      <h3 style={{ color: brandingData.primaryColor, fontFamily: brandingData.fontFamily }}>
                        {profileData.companyName || 'Your Company Name'}
                      </h3>
                    </div>
                    <div className="text-sm text-muted" style={{ fontFamily: brandingData.fontFamily }}>
                      Sample invoice with your branding applied
                    </div>
                    <div className="mt-2">
                      <span 
                        className="px-2 py-1 rounded text-white text-xs"
                        style={{ backgroundColor: brandingData.accentColor }}
                      >
                        $1,234.56
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary"
                  >
                    {loading ? 'Saving...' : 'Save Branding'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'subscription' && (
            <div className="card-default">
              <div className="flex items-center space-x-3 mb-6">
                <Building className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-semibold text-text">Subscription Plan</h2>
              </div>

              <div className="space-y-6">
                {/* Current Plan */}
                <div className="border border-accent rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-text">Pro Plan</h3>
                      <p className="text-muted">Perfect for growing businesses</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent">$19</div>
                      <div className="text-sm text-muted">per month</div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      <span>Unlimited invoices, receipts, and letters</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      <span>Custom branding and templates</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      <span>Email delivery and tracking</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3"></div>
                      <span>Advanced document archive</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted">Next billing date:</span>
                      <span className="text-text">{format(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), 'MMM dd, yyyy')}</span>
                    </div>
                  </div>
                </div>

                {/* Plan Comparison */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-text mb-2">Free</h4>
                    <div className="text-2xl font-bold text-muted mb-3">$0</div>
                    <ul className="text-sm space-y-1">
                      <li className="text-muted">• 5 documents per month</li>
                      <li className="text-muted">• Basic templates</li>
                      <li className="text-muted">• Email support</li>
                    </ul>
                  </div>
                  
                  <div className="border-2 border-accent rounded-lg p-4 relative">
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                        Current Plan
                      </span>
                    </div>
                    <h4 className="font-semibold text-text mb-2">Pro</h4>
                    <div className="text-2xl font-bold text-accent mb-3">$19</div>
                    <ul className="text-sm space-y-1">
                      <li className="text-text">• Unlimited documents</li>
                      <li className="text-text">• Custom branding</li>
                      <li className="text-text">• Priority support</li>
                    </ul>
                  </div>
                  
                  <div className="border border-gray-200 rounded-lg p-4">
                    <h4 className="font-semibold text-text mb-2">Business</h4>
                    <div className="text-2xl font-bold text-muted mb-3">$49</div>
                    <ul className="text-sm space-y-1">
                      <li className="text-muted">• Everything in Pro</li>
                      <li className="text-muted">• Team collaboration</li>
                      <li className="text-muted">• API access</li>
                    </ul>
                  </div>
                </div>

                {/* Billing Actions */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button className="btn-outline">
                    Change Plan
                  </button>
                  <button className="btn-outline">
                    Billing History
                  </button>
                  <button className="btn-outline text-red-600 border-red-200 hover:bg-red-50">
                    Cancel Subscription
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}