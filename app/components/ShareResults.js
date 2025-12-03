'use client'

import { useState } from 'react'

export default function ShareResults({ data }) {
  const [copied, setCopied] = useState(false)

  const shareToTwitter = () => {
    const text = `My brand ${data.brandName} has a visibility score of ${data.overallScore}/100 across AI platforms! Check your brand visibility:`
    const url = window.location.href
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`, '_blank')
  }

  const shareToLinkedIn = () => {
    const text = `My brand ${data.brandName} visibility analysis: ${data.overallScore}/100 score across AI platforms`
    const url = window.location.href
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
  }

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const generateShareText = () => {
    return `🎯 Brand Visibility Analysis Results\n\n` +
           `Brand: ${data.brandName}\n` +
           `Industry: ${data.industry}\n` +
           `Overall Score: ${data.overallScore}/100\n\n` +
           `Platform Breakdown:\n` +
           `• ChatGPT: ${data.chatgpt?.mentions || 0} mentions\n` +
           `• Gemini: ${data.gemini?.mentions || 0} mentions\n` +
           `• Perplexity: ${data.perplexity?.mentions || 0} mentions\n` +
           `• Copilot: ${data.copilot?.mentions || 0} mentions\n\n` +
           `Check your brand visibility at: ${window.location.href}`
  }

  const copyResults = () => {
    navigator.clipboard.writeText(generateShareText())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-github-bg-secondary rounded-md border border-github-border shadow-large p-4 mb-6">
      <h4 className="text-sm font-semibold text-github-text mb-3">Share Results</h4>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={shareToTwitter}
          className="px-3 py-1.5 bg-[#1DA1F2] text-white rounded-md hover:bg-[#1a8cd8] transition-all text-xs font-medium"
        >
          Twitter
        </button>
        <button
          onClick={shareToLinkedIn}
          className="px-3 py-1.5 bg-[#0077b5] text-white rounded-md hover:bg-[#006399] transition-all text-xs font-medium"
        >
          LinkedIn
        </button>
        <button
          onClick={copyLink}
          className="px-3 py-1.5 bg-github-bg-tertiary text-github-text rounded-md hover:bg-github-border transition-all text-xs font-medium border border-github-border"
        >
          {copied ? 'Copied!' : 'Copy Link'}
        </button>
        <button
          onClick={copyResults}
          className="px-3 py-1.5 bg-github-accent text-white rounded-md hover:bg-github-accent-hover transition-all text-xs font-medium"
        >
          {copied ? 'Copied!' : 'Copy Results'}
        </button>
      </div>
    </div>
  )
}

