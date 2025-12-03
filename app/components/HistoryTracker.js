'use client'

import { useState, useEffect } from 'react'

export default function HistoryTracker({ currentData, onLoadHistory }) {
  const [history, setHistory] = useState([])
  const [showHistory, setShowHistory] = useState(false)

  useEffect(() => {
    // Load history from localStorage
    const savedHistory = localStorage.getItem('brandVisibilityHistory')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch (e) {
        console.error('Error loading history:', e)
      }
    }
  }, [])

  useEffect(() => {
    // Save current analysis to history
    if (currentData && currentData.brandName) {
      const newEntry = {
        ...currentData,
        timestamp: new Date().toISOString(),
        id: Date.now(),
      }
      
      const savedHistory = localStorage.getItem('brandVisibilityHistory')
      let historyArray = []
      
      if (savedHistory) {
        try {
          historyArray = JSON.parse(savedHistory)
        } catch (e) {
          console.error('Error parsing history:', e)
        }
      }
      
      // Add new entry at the beginning
      historyArray.unshift(newEntry)
      
      // Keep only last 10 analyses
      if (historyArray.length > 10) {
        historyArray = historyArray.slice(0, 10)
      }
      
      localStorage.setItem('brandVisibilityHistory', JSON.stringify(historyArray))
      setHistory(historyArray)
    }
  }, [currentData])

  const deleteHistory = (id) => {
    const updatedHistory = history.filter(item => item.id !== id)
    setHistory(updatedHistory)
    localStorage.setItem('brandVisibilityHistory', JSON.stringify(updatedHistory))
  }

  const clearAllHistory = () => {
    if (confirm('Are you sure you want to clear all history?')) {
      setHistory([])
      localStorage.removeItem('brandVisibilityHistory')
    }
  }

  // Always show if there's history or if user wants to see it
  if (history.length === 0 && !showHistory) {
    return null
  }

  return (
    <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-6 relative z-10">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-github-text">Analysis History</h3>
          <span className="px-2 py-0.5 bg-github-bg-tertiary text-github-text-secondary rounded text-xs font-semibold border border-github-border">
            {history.length}
          </span>
        </div>
        <button
          onClick={() => setShowHistory(!showHistory)}
          className="px-3 py-1.5 bg-github-bg-secondary border border-github-border text-github-text rounded-md hover:border-github-accent hover:text-github-accent transition-all text-xs font-medium"
        >
          {showHistory ? 'Hide' : 'Show'} History
        </button>
      </div>

      {showHistory && (
        <div className="space-y-2">
          {history.length === 0 ? (
            <p className="text-sm text-github-text-muted text-center py-6">No previous analyses found</p>
          ) : (
            <>
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-github-bg rounded-md border border-github-border hover:border-github-accent transition-all"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1.5">
                        <h4 className="text-sm font-semibold text-github-text">{item.brandName}</h4>
                        <span className="px-2 py-0.5 bg-github-accent text-white rounded text-xs font-semibold">
                          {item.overallScore}/100
                        </span>
                      </div>
                      <p className="text-xs text-github-text mb-1 opacity-80">{item.industry}</p>
                      <p className="text-xs text-github-text mb-2 opacity-60">
                        {new Date(item.timestamp).toLocaleString()}
                      </p>
                      <div className="flex gap-3 text-xs text-github-text opacity-70">
                        <span>ChatGPT: {item.chatgpt?.mentions || 0}</span>
                        <span>Gemini: {item.gemini?.mentions || 0}</span>
                      </div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => onLoadHistory(item)}
                        className="px-2.5 py-1 bg-github-accent text-white rounded-md hover:bg-github-accent-hover transition-all text-xs font-medium"
                      >
                        View
                      </button>
                      <button
                        onClick={() => deleteHistory(item.id)}
                        className="px-2.5 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 transition-all text-xs font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={clearAllHistory}
                className="w-full px-3 py-2 bg-red-900/20 text-red-400 rounded-md hover:bg-red-900/30 transition-all text-xs font-medium border border-red-800/50 mt-3"
              >
                Clear All History
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

