'use client'

import { useState } from 'react'
import BrandInputForm from './components/BrandInputForm'
import ResultsDashboard from './components/ResultsDashboard'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorDisplay from './components/ErrorDisplay'
import HistoryTracker from './components/HistoryTracker'
import Animated3DBackground from './components/Animated3DBackground'

export default function Home() {
  const [analysisData, setAnalysisData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showHistory, setShowHistory] = useState(false)

  const handleAnalyze = async (brandData) => {
    setLoading(true)
    setError(null)
    setAnalysisData(null)

    try {
      const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:3001'
      const response = await fetch(`${backendUrl}/api/analyze`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(brandData),
      })

      if (!response.ok) {
        throw new Error('Analysis failed. Please try again.')
      }

      const data = await response.json()
      setAnalysisData(data)
    } catch (err) {
      setError(err.message || 'An error occurred during analysis')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-github-bg relative overflow-hidden">
      {/* 3D Animated Background */}
      <Animated3DBackground />
      
      {/* GitHub-style grid overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(48,54,61,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(48,54,61,0.1)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" style={{ zIndex: 1 }}></div>
      
      {/* Dark overlay to ensure text readability */}
      <div className="fixed inset-0 bg-github-bg/50 pointer-events-none" style={{ zIndex: 2 }}></div>
      
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="text-center mb-8 animate-fadeIn">
          {/* Logo/Icon */}
          <div className="inline-flex items-center justify-center w-20 h-20 mb-8">
            <div className="w-20 h-20 rounded-2xl bg-github-bg-secondary border border-github-border shadow-large flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <svg className="w-10 h-10 text-accent-500 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          
          {/* Title */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-github-text mb-6 leading-tight tracking-tight drop-shadow-lg">
            AI Brand Visibility
            <br />
            <span className="text-github-text">Analyzer</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-github-text max-w-2xl mx-auto font-normal leading-relaxed mb-6 opacity-95">
            Monitor your brand visibility across major AI platforms and get actionable insights to improve your presence
          </p>
          
          {/* Feature badges - GitHub style */}
          <div className="flex flex-wrap justify-center gap-3">
            <div className="px-4 py-2 bg-github-bg-secondary/80 backdrop-blur-sm border border-github-border rounded-md hover:border-github-accent transition-colors shadow-lg">
              <span className="text-sm font-medium text-github-text">AI-Powered</span>
            </div>
            <div className="px-4 py-2 bg-github-bg-secondary/80 backdrop-blur-sm border border-github-border rounded-md hover:border-github-accent transition-colors shadow-lg">
              <span className="text-sm font-medium text-github-text">Real-time Analysis</span>
            </div>
            <div className="px-4 py-2 bg-github-bg-secondary/80 backdrop-blur-sm border border-github-border rounded-md hover:border-github-accent transition-colors shadow-lg">
              <span className="text-sm font-medium text-github-text">Actionable Insights</span>
            </div>
          </div>
        </div>

        {!analysisData ? (
          <div className="max-w-4xl mx-auto space-y-6">
            <BrandInputForm onAnalyze={handleAnalyze} />
            {loading && <LoadingSpinner />}
            {error && (
              <ErrorDisplay error={error} onRetry={() => setError(null)} />
            )}
            <HistoryTracker 
              currentData={null}
              onLoadHistory={(historyItem) => {
                setAnalysisData(historyItem)
                setShowHistory(false)
              }}
            />
          </div>
        ) : (
          <>
            <ResultsDashboard 
              data={analysisData} 
              onNewAnalysis={() => {
                setAnalysisData(null)
                setShowHistory(false)
              }} 
            />
            <HistoryTracker 
              currentData={analysisData}
              onLoadHistory={(historyItem) => {
                setAnalysisData(historyItem)
                setShowHistory(false)
              }}
            />
          </>
        )}
      </div>
      
      {/* Footer */}
      <footer className="relative z-20 mt-24 py-12 border-t border-github-border">
        <div className="text-center">
          <p className="text-sm text-github-text font-medium mb-2">AI Brand Visibility Analyzer</p>
          <p className="text-xs text-github-text opacity-80">
            Monitor your brand across ChatGPT, Gemini, Perplexity, and Copilot
          </p>
        </div>
      </footer>
    </main>
  )
}

