import React from 'react'
import LandingBanner from './components/LandingBanner'
import ContactForm from './components/ContactForm'
import QuotesSection from './components/QuotesSection'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <LandingBanner />
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <ContactForm />
          <QuotesSection />
        </div>
      </div>
    </div>
  )
}

export default App

