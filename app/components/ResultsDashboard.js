'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import ExportReport from './ExportReport'
import ActionPlan from './ActionPlan'
import ShareResults from './ShareResults'
import DetailedAnalytics from './DetailedAnalytics'
import Animated3DBackground from './Animated3DBackground'

const COLORS = ['#1f6feb', '#388bfd', '#238636', '#f59e0b', '#da3633']

export default function ResultsDashboard({ data, onNewAnalysis }) {
  const platformData = [
    { name: 'ChatGPT', mentions: data.chatgpt?.mentions || 0, avgRank: data.chatgpt?.avgRank || 0 },
    { name: 'Gemini', mentions: data.gemini?.mentions || 0, avgRank: data.gemini?.avgRank || 0 },
    { name: 'Perplexity', mentions: data.perplexity?.mentions || 0, avgRank: data.perplexity?.avgRank || 0 },
    { name: 'Copilot', mentions: data.copilot?.mentions || 0, avgRank: data.copilot?.avgRank || 0 },
  ]

  const competitorData = Object.entries(data.competitorAnalysis || {}).map(([name, value]) => {
    // Ensure we have valid data
    const mentions = value?.mentions || value?.totalMentions || 0
    return {
      name,
      mentions: Math.max(0, mentions), // Ensure non-negative
    }
  }).filter(item => item.name && item.name.trim() !== '') // Filter out empty names

  const pieData = platformData.map(p => ({
    name: p.name,
    value: p.mentions,
  }))

  const getScoreColor = (score) => {
    if (score >= 80) return 'bg-emerald-500'
    if (score >= 60) return 'bg-accent-500'
    if (score >= 40) return 'bg-amber-500'
    return 'bg-red-500'
  }

  const getScoreLabel = (score) => {
    if (score >= 80) return 'Excellent'
    if (score >= 60) return 'Good'
    if (score >= 40) return 'Fair'
    return 'Needs Improvement'
  }

  return (
    <div id="results-dashboard" className="space-y-8 animate-fadeIn relative min-h-screen">
      {/* 3D Animated Background for Dashboard */}
      <div className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
        <Animated3DBackground />
      </div>
      
      {/* GitHub-style grid overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,rgba(48,54,61,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(48,54,61,0.15)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" style={{ zIndex: 1 }}></div>
      
      <div className="relative z-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 pb-6 border-b border-github-border">
        <div>
          <h2 className="text-3xl font-bold text-github-text mb-2">
            Analysis Results
          </h2>
          <p className="text-sm text-github-text">
            Brand: <span className="font-semibold text-github-text">{data.brandName}</span> • Industry: <span className="font-medium text-github-text">{data.industry}</span>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ExportReport data={data} />
          <button
            onClick={onNewAnalysis}
            className="px-4 py-2 bg-github-bg-secondary border border-github-border text-github-text rounded-md hover:border-github-accent hover:text-github-accent transition-all text-sm font-medium"
          >
            New Analysis
          </button>
        </div>
      </div>
      
      {/* Share Results */}
      <ShareResults data={data} />

      {/* Overall Score */}
      <div className={`relative ${getScoreColor(data.overallScore || 0)} rounded-lg border border-github-border shadow-large p-8 text-white`}>
        <div className="text-center">
          <p className="text-sm font-medium mb-4 opacity-90">Overall Visibility Score</p>
          <div className="flex items-baseline justify-center gap-2 mb-6">
            <p className="text-6xl font-bold">
              {data.overallScore || 0}
            </p>
            <span className="text-2xl opacity-75">/100</span>
          </div>
          <div className="mb-4">
            <span className="px-3 py-1 bg-white/20 rounded-full text-xs font-medium">
              {getScoreLabel(data.overallScore || 0)}
            </span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-white h-2 rounded-full transition-all duration-1500 ease-out"
              style={{ width: `${data.overallScore || 0}%` }}
            ></div>
          </div>
          <p className="mt-4 text-xs opacity-75">Based on analysis across 4 AI platforms</p>
        </div>
      </div>

      {/* Generated Prompts */}
      <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-github-text">Generated Prompts</h3>
          <span className="px-3 py-1 bg-github-bg-tertiary text-github-text rounded-md text-xs font-semibold border border-github-border">
            {data.prompts?.length || 0}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {data.prompts?.map((prompt, index) => (
            <div key={index} className="p-3 bg-github-bg rounded-md border border-github-border hover:border-github-accent transition-all">
              <div className="flex items-start gap-2">
                <span className="text-github-text-muted font-medium text-xs mt-0.5">{index + 1}.</span>
                <p className="text-sm text-github-text leading-relaxed">{prompt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Platform Analysis */}
      <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-6">
        <h3 className="text-xl font-bold text-github-text mb-6">Platform Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {platformData.map((platform, index) => {
            const mentionRate = ((platform.mentions / (data.prompts?.length || 10)) * 100).toFixed(0)
            const platformColors = ['#1f6feb', '#388bfd', '#f59e0b', '#238636']
            return (
              <div key={index} className="p-5 bg-github-bg rounded-md border border-github-border hover:border-github-accent transition-all">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-lg font-semibold text-github-text">{platform.name}</h4>
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: platformColors[index] }}></div>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-github-text">Mentions:</span>
                    <span className="font-semibold text-github-text">{platform.mentions}/{data.prompts?.length || 10}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-github-text">Avg Rank:</span>
                    <span className="font-semibold text-github-text">
                      {platform.avgRank > 0 ? `#${platform.avgRank}` : 'N/A'}
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="w-full bg-github-bg-tertiary rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full transition-all"
                        style={{ width: `${mentionRate}%`, backgroundColor: platformColors[index] }}
                      ></div>
                    </div>
                    <p className="text-xs text-github-text mt-1.5 text-right">{mentionRate}% mention rate</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="mt-6 bg-github-bg rounded-md p-6 border border-github-border">
          <h4 className="text-sm font-semibold text-github-text mb-4">Platform Mentions Distribution</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={platformData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 12 }}
                axisLine={{ stroke: '#30363d' }}
              />
              <YAxis 
                tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 12 }}
                axisLine={{ stroke: '#30363d' }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#161b22', 
                  border: '1px solid #30363d',
                  borderRadius: '6px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                  fontSize: '12px',
                  color: '#e6edf3'
                }}
              />
              <Bar 
                dataKey="mentions" 
                radius={[4, 4, 0, 0]}
              >
                {platformData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Competitor Analysis */}
      {competitorData && competitorData.length > 0 && (
        <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-6">
          <h3 className="text-xl font-bold text-github-text mb-6">Competitor Analysis</h3>
          <div className="mb-6 bg-github-bg rounded-md p-6 border border-github-border">
            {competitorData.length > 0 ? (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={competitorData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                  <XAxis 
                    dataKey="name" 
                    tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 12 }}
                    axisLine={{ stroke: '#30363d' }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                  />
                  <YAxis 
                    tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 12 }}
                    axisLine={{ stroke: '#30363d' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#161b22', 
                      border: '1px solid #30363d',
                      borderRadius: '6px',
                      boxShadow: '0 8px 24px rgba(0,0,0,0.3)',
                      fontSize: '12px',
                      color: '#e6edf3'
                    }}
                    formatter={(value) => [`${value} mentions`, 'Mentions']}
                  />
                  <Bar 
                    dataKey="mentions" 
                    radius={[4, 4, 0, 0]}
                  >
                    {competitorData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-[300px] text-github-text-muted">
                <p className="text-sm">No competitor data available</p>
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {competitorData.map((competitor, index) => {
              const competitorInfo = data.competitorAnalysis[competitor.name]
              return (
                <div key={index} className="p-4 bg-github-bg rounded-md border border-github-border hover:border-github-accent transition-all">
                  <h4 className="font-semibold text-github-text mb-2">{competitor.name}</h4>
                  <div className="space-y-1.5">
                    <p className="text-sm text-github-text">
                      <span className="font-medium">Avg Mentions:</span> {competitor.mentions}/{data.prompts?.length || 10}
                    </p>
                    {competitorInfo?.totalMentions && (
                      <p className="text-xs text-github-text bg-github-bg-secondary px-2 py-1 rounded border border-github-border inline-block">
                        Total: {competitorInfo.totalMentions}
                      </p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Detailed Analytics */}
      <DetailedAnalytics data={data} />

      {/* Action Plan */}
      <ActionPlan data={data} />

      {/* Insights */}
      {data.insights && (
        <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-6">
          <h3 className="text-xl font-bold text-github-text mb-6">Actionable Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {data.insights.map((insight, index) => (
              <div key={index} className="p-4 bg-github-bg rounded-md border border-github-border hover:border-github-accent transition-all">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-github-accent rounded-full flex items-center justify-center text-white text-xs font-semibold">
                    {index + 1}
                  </div>
                  <p className="text-sm text-github-text leading-relaxed">{insight}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      
      </div>
    </div>
  )
}

