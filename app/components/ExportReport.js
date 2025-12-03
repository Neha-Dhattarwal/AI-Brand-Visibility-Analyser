'use client'

import { useState } from 'react'

export default function ExportReport({ data }) {
  const [exporting, setExporting] = useState(false)

  const exportToCSV = () => {
    setExporting(true)
    try {
      const csvRows = []
      
      // Header
      csvRows.push('AI Brand Visibility Analysis Report')
      csvRows.push(`Brand: ${data.brandName}`)
      csvRows.push(`Industry: ${data.industry}`)
      csvRows.push(`Date: ${new Date().toLocaleDateString()}`)
      csvRows.push('')
      
      // Overall Score
      csvRows.push('Overall Visibility Score')
      csvRows.push(`Score,${data.overallScore}/100`)
      csvRows.push('')
      
      // Platform Analysis
      csvRows.push('Platform Analysis')
      csvRows.push('Platform,Mentions,Average Rank,Total Prompts')
      csvRows.push(`ChatGPT,${data.chatgpt?.mentions || 0},${data.chatgpt?.avgRank || 0},${data.prompts?.length || 0}`)
      csvRows.push(`Gemini,${data.gemini?.mentions || 0},${data.gemini?.avgRank || 0},${data.prompts?.length || 0}`)
      csvRows.push(`Perplexity,${data.perplexity?.mentions || 0},${data.perplexity?.avgRank || 0},${data.prompts?.length || 0}`)
      csvRows.push(`Copilot,${data.copilot?.mentions || 0},${data.copilot?.avgRank || 0},${data.prompts?.length || 0}`)
      csvRows.push('')
      
      // Competitors
      if (data.competitorAnalysis && Object.keys(data.competitorAnalysis).length > 0) {
        csvRows.push('Competitor Analysis')
        csvRows.push('Competitor,Average Mentions')
        Object.entries(data.competitorAnalysis).forEach(([name, value]) => {
          csvRows.push(`${name},${value.mentions || value.totalMentions || 0}`)
        })
        csvRows.push('')
      }
      
      // Insights
      if (data.insights && data.insights.length > 0) {
        csvRows.push('Actionable Insights')
        data.insights.forEach((insight, index) => {
          csvRows.push(`${index + 1},${insight}`)
        })
      }
      
      const csvContent = csvRows.join('\n')
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = `${data.brandName}_visibility_report_${Date.now()}.csv`
      link.click()
    } catch (error) {
      console.error('Export error:', error)
      alert('Failed to export CSV')
    } finally {
      setExporting(false)
    }
  }

  const exportToPDF = async () => {
    setExporting(true)
    try {
      // Dynamic import for jspdf
      const { jsPDF } = await import('jspdf')
      const html2canvas = (await import('html2canvas')).default
      
      const pdf = new jsPDF('p', 'mm', 'a4')
      const element = document.getElementById('results-dashboard')
      
      if (element) {
        const canvas = await html2canvas(element, { scale: 2 })
        const imgData = canvas.toDataURL('image/png')
        const imgWidth = 210
        const pageHeight = 297
        const imgHeight = (canvas.height * imgWidth) / canvas.width
        let heightLeft = imgHeight
        
        let position = 0
        
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
        heightLeft -= pageHeight
        
        while (heightLeft >= 0) {
          position = heightLeft - imgHeight
          pdf.addPage()
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
          heightLeft -= pageHeight
        }
        
        pdf.save(`${data.brandName}_visibility_report_${Date.now()}.pdf`)
      }
    } catch (error) {
      console.error('PDF export error:', error)
      alert('PDF export requires additional setup. Please use CSV export.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="flex gap-2">
      <button
        onClick={exportToCSV}
        disabled={exporting}
        className="px-4 py-2 bg-github-bg-secondary border border-github-border text-github-text rounded-md hover:border-github-accent hover:text-github-accent transition-all text-sm font-medium disabled:opacity-50"
      >
        {exporting ? 'Exporting...' : 'Export CSV'}
      </button>
      <button
        onClick={exportToPDF}
        disabled={exporting}
        className="px-4 py-2 bg-github-bg-secondary border border-github-border text-github-text rounded-md hover:border-github-accent hover:text-github-accent transition-all text-sm font-medium disabled:opacity-50"
      >
        {exporting ? 'Exporting...' : 'Export PDF'}
      </button>
    </div>
  )
}

