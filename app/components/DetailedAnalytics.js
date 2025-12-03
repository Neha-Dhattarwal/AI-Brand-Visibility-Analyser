'use client'

import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

export default function DetailedAnalytics({ data }) {
  const platformData = [
    { 
      name: 'ChatGPT', 
      mentions: data.chatgpt?.mentions || 0, 
      avgRank: data.chatgpt?.avgRank || 0,
      mentionRate: ((data.chatgpt?.mentions || 0) / (data.prompts?.length || 10) * 100).toFixed(1),
      totalPrompts: data.prompts?.length || 10
    },
    { 
      name: 'Gemini', 
      mentions: data.gemini?.mentions || 0, 
      avgRank: data.gemini?.avgRank || 0,
      mentionRate: ((data.gemini?.mentions || 0) / (data.prompts?.length || 10) * 100).toFixed(1),
      totalPrompts: data.prompts?.length || 10
    },
    { 
      name: 'Perplexity', 
      mentions: data.perplexity?.mentions || 0, 
      avgRank: data.perplexity?.avgRank || 0,
      mentionRate: ((data.perplexity?.mentions || 0) / (data.prompts?.length || 10) * 100).toFixed(1),
      totalPrompts: data.prompts?.length || 10
    },
    { 
      name: 'Copilot', 
      mentions: data.copilot?.mentions || 0, 
      avgRank: data.copilot?.avgRank || 0,
      mentionRate: ((data.copilot?.mentions || 0) / (data.prompts?.length || 10) * 100).toFixed(1),
      totalPrompts: data.prompts?.length || 10
    },
  ]

  const mentionRateData = platformData.map(p => ({
    name: p.name,
    rate: parseFloat(p.mentionRate),
  }))

  const rankingData = platformData.filter(p => p.avgRank > 0).map(p => ({
    name: p.name,
    rank: p.avgRank,
  }))

  const calculateMetrics = () => {
    const totalMentions = platformData.reduce((sum, p) => sum + p.mentions, 0)
    const avgMentionRate = platformData.reduce((sum, p) => sum + parseFloat(p.mentionRate), 0) / platformData.length
    const avgRank = platformData.filter(p => p.avgRank > 0).reduce((sum, p) => sum + p.avgRank, 0) / platformData.filter(p => p.avgRank > 0).length
    const bestPlatform = platformData.reduce((best, current) => 
      current.mentions > best.mentions ? current : best
    )
    
    return { totalMentions, avgMentionRate, avgRank, bestPlatform }
  }

  const metrics = calculateMetrics()

  return (
    <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-6">
      <h3 className="text-xl font-bold text-github-text mb-6">Detailed Analytics</h3>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <div className="p-4 bg-github-bg rounded-md border border-github-border">
          <p className="text-xs font-medium text-github-text opacity-80 mb-1">Total Mentions</p>
          <p className="text-2xl font-bold text-github-text">{metrics.totalMentions}</p>
        </div>
        <div className="p-4 bg-github-bg rounded-md border border-github-border">
          <p className="text-xs font-medium text-github-text opacity-80 mb-1">Avg Mention Rate</p>
          <p className="text-2xl font-bold text-github-text">{metrics.avgMentionRate.toFixed(1)}%</p>
        </div>
        <div className="p-4 bg-github-bg rounded-md border border-github-border">
          <p className="text-xs font-medium text-github-text opacity-80 mb-1">Avg Rank</p>
          <p className="text-2xl font-bold text-github-text">#{metrics.avgRank.toFixed(1)}</p>
        </div>
        <div className="p-4 bg-github-bg rounded-md border border-github-border">
          <p className="text-xs font-medium text-github-text opacity-80 mb-1">Best Platform</p>
          <p className="text-lg font-semibold text-github-text">{metrics.bestPlatform.name}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {/* Mention Rate Chart */}
        <div className="bg-github-bg rounded-md p-4 border border-github-border">
          <h4 className="text-sm font-semibold text-github-text mb-4">Mention Rate by Platform</h4>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mentionRateData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
              <XAxis dataKey="name" tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 11 }} />
              <YAxis tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 11 }} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#161b22', 
                  border: '1px solid #30363d',
                  borderRadius: '6px',
                  fontSize: '11px',
                  color: '#e6edf3'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="rate" 
                stroke="#1f6feb" 
                fill="#1f6feb" 
                fillOpacity={0.3}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Ranking Chart */}
        {rankingData.length > 0 && (
          <div className="bg-github-bg rounded-md p-4 border border-github-border">
            <h4 className="text-sm font-semibold text-github-text mb-4">Average Ranking by Platform</h4>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={rankingData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" />
                <XAxis dataKey="name" tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 11 }} />
                <YAxis reversed tick={{ fill: '#8b949e', fontWeight: 500, fontSize: 11 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#161b22', 
                    border: '1px solid #30363d',
                    borderRadius: '6px',
                    fontSize: '11px',
                    color: '#e6edf3'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="rank" 
                  stroke="#388bfd" 
                  strokeWidth={2}
                  dot={{ fill: '#388bfd', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Platform Details Table */}
      <div className="bg-github-bg rounded-md p-4 border border-github-border">
        <h4 className="text-sm font-semibold text-github-text mb-4">Platform Performance Details</h4>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-github-border">
                <th className="text-left py-2.5 px-3 text-xs font-semibold text-github-text">Platform</th>
                <th className="text-center py-2.5 px-3 text-xs font-semibold text-github-text">Mentions</th>
                <th className="text-center py-2.5 px-3 text-xs font-semibold text-github-text">Mention Rate</th>
                <th className="text-center py-2.5 px-3 text-xs font-semibold text-github-text">Avg Rank</th>
                <th className="text-center py-2.5 px-3 text-xs font-semibold text-github-text">Status</th>
              </tr>
            </thead>
            <tbody>
              {platformData.map((platform, index) => (
                <tr key={index} className="border-b border-github-border hover:bg-github-bg-secondary transition-colors">
                  <td className="py-2.5 px-3 text-sm font-medium text-github-text">{platform.name}</td>
                  <td className="py-2.5 px-3 text-center text-sm text-github-text">
                    {platform.mentions}/{platform.totalPrompts}
                  </td>
                  <td className="py-2.5 px-3 text-center text-sm text-github-text">
                    {platform.mentionRate}%
                  </td>
                  <td className="py-2.5 px-3 text-center text-sm text-github-text">
                    {platform.avgRank > 0 ? `#${platform.avgRank.toFixed(1)}` : 'N/A'}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                      parseFloat(platform.mentionRate) >= 60 ? 'bg-emerald-900/30 text-emerald-400 border border-emerald-800' :
                      parseFloat(platform.mentionRate) >= 40 ? 'bg-amber-900/30 text-amber-400 border border-amber-800' :
                      'bg-red-900/30 text-red-400 border border-red-800'
                    }`}>
                      {parseFloat(platform.mentionRate) >= 60 ? 'Excellent' :
                       parseFloat(platform.mentionRate) >= 40 ? 'Good' : 'Needs Improvement'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

