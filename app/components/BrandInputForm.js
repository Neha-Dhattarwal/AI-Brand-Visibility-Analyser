'use client'

import { useState } from 'react'

export default function BrandInputForm({ onAnalyze }) {
  const [brandName, setBrandName] = useState('')
  const [industry, setIndustry] = useState('')
  const [competitors, setCompetitors] = useState([''])

  const handleSubmit = (e) => {
    e.preventDefault()
    const competitorList = competitors.filter(c => c.trim() !== '')
    
    if (!brandName.trim() || !industry.trim()) {
      // Better UX: show inline error instead of alert
      return
    }

    onAnalyze({
      brandName: brandName.trim(),
      industry: industry.trim(),
      competitors: competitorList,
    })
  }

  const addCompetitor = () => {
    setCompetitors([...competitors, ''])
  }

  const updateCompetitor = (index, value) => {
    const updated = [...competitors]
    updated[index] = value
    setCompetitors(updated)
  }

  const removeCompetitor = (index) => {
    if (competitors.length > 1) {
      setCompetitors(competitors.filter((_, i) => i !== index))
    }
  }

  return (
    <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-8 md:p-10 relative z-10">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-github-text mb-2">Start Your Analysis</h2>
        <p className="text-github-text text-sm opacity-90">Enter your brand details to analyze visibility across AI platforms</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="brandName" className="block text-sm font-semibold text-github-text mb-2">
            Brand Name <span className="text-github-danger">*</span>
          </label>
          <input
            type="text"
            id="brandName"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            placeholder="e.g., PolicyBazaar"
            className="w-full px-4 py-3 border border-github-border rounded-md focus:ring-2 focus:ring-github-accent focus:border-github-accent transition-all bg-github-bg text-github-text placeholder:text-github-text-muted text-sm"
            required
          />
        </div>

        <div>
          <label htmlFor="industry" className="block text-sm font-semibold text-github-text mb-2">
            Industry <span className="text-github-danger">*</span>
          </label>
          <input
            type="text"
            id="industry"
            value={industry}
            onChange={(e) => setIndustry(e.target.value)}
            placeholder="e.g., Insurance comparison platform"
            className="w-full px-4 py-3 border border-github-border rounded-md focus:ring-2 focus:ring-github-accent focus:border-github-accent transition-all bg-github-bg text-github-text placeholder:text-github-text-muted text-sm"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-github-text mb-2">
            Competitors <span className="text-xs font-normal text-github-text-muted ml-1">(Optional)</span>
          </label>
          <div className="space-y-2">
            {competitors.map((competitor, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={competitor}
                  onChange={(e) => updateCompetitor(index, e.target.value)}
                  placeholder={`Competitor ${index + 1}`}
                  className="flex-1 px-4 py-3 border border-github-border rounded-md focus:ring-2 focus:ring-github-accent focus:border-github-accent transition-all bg-github-bg text-github-text placeholder:text-github-text-muted text-sm"
                />
                {competitors.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeCompetitor(index)}
                    className="px-4 py-3 text-github-text-secondary hover:text-github-danger hover:bg-github-bg-tertiary rounded-md transition-all text-sm font-medium"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addCompetitor}
              className="w-full px-4 py-2.5 text-github-accent border border-github-border rounded-md hover:bg-github-bg-tertiary hover:border-github-accent transition-all text-sm font-medium"
            >
              + Add Competitor
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-github-accent text-white py-3.5 rounded-md font-semibold hover:bg-github-accent-hover transition-all text-sm"
        >
          Analyze Brand Visibility
        </button>
      </form>
    </div>
  )
}

