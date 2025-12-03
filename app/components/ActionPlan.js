'use client'

export default function ActionPlan({ data }) {
  const generateActionPlan = () => {
    const plan = []
    const score = data.overallScore || 0
    
    // Score-based actions
    if (score < 40) {
      plan.push({
        priority: 'HIGH',
        title: 'Immediate Brand Visibility Boost',
        actions: [
          'Create comprehensive content about your brand on major platforms',
          'Optimize your website for AI search algorithms',
          'Build backlinks from authoritative sources',
          'Create thought leadership content',
        ],
      })
    } else if (score < 60) {
      plan.push({
        priority: 'MEDIUM',
        title: 'Improve Brand Positioning',
        actions: [
          'Focus on platforms with lower mention rates',
          'Create comparison content highlighting your advantages',
          'Engage with industry communities',
          'Publish case studies and success stories',
        ],
      })
    } else {
      plan.push({
        priority: 'LOW',
        title: 'Maintain and Optimize',
        actions: [
          'Continue creating quality content',
          'Monitor competitor activities',
          'Stay updated with AI platform changes',
          'Regularly analyze visibility trends',
        ],
      })
    }
    
    // Platform-specific actions
    const platforms = [
      { name: 'ChatGPT', data: data.chatgpt },
      { name: 'Gemini', data: data.gemini },
      { name: 'Perplexity', data: data.perplexity },
      { name: 'Copilot', data: data.copilot },
    ]
    
    platforms.forEach(platform => {
      if (platform.data && platform.data.mentions < (data.prompts?.length || 10) * 0.5) {
        plan.push({
          priority: 'MEDIUM',
          title: `Improve ${platform.name} Visibility`,
          actions: [
            `Create content optimized for ${platform.name} search`,
            `Focus on answering common ${platform.name} queries`,
            `Build domain authority for better ${platform.name} rankings`,
          ],
        })
      }
    })
    
    // Competitor-based actions
    if (data.competitorAnalysis && Object.keys(data.competitorAnalysis).length > 0) {
      plan.push({
        priority: 'HIGH',
        title: 'Competitive Strategy',
        actions: [
          'Analyze competitor content strategies',
          'Identify gaps in competitor offerings',
          'Create unique value propositions',
          'Target keywords where competitors rank higher',
        ],
      })
    }
    
    return plan
  }

  const actionPlan = generateActionPlan()

  return (
    <div className="bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-6">
      <h3 className="text-xl font-bold text-github-text mb-6">30-Day Action Plan</h3>
      
      <div className="space-y-4">
        {actionPlan.map((item, index) => (
          <div key={index} className="p-5 bg-github-bg rounded-md border border-github-border hover:border-github-accent transition-all">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-base font-semibold text-github-text">{item.title}</h4>
              <span className={`px-2.5 py-1 rounded text-xs font-semibold ${
                item.priority === 'HIGH' ? 'bg-red-900/30 text-red-400 border border-red-800' :
                item.priority === 'MEDIUM' ? 'bg-amber-900/30 text-amber-400 border border-amber-800' :
                'bg-emerald-900/30 text-emerald-400 border border-emerald-800'
              }`}>
                {item.priority}
              </span>
            </div>
            <ul className="space-y-2">
              {item.actions.map((action, actionIndex) => (
                <li key={actionIndex} className="flex items-start gap-2.5 text-github-text">
                  <span className="text-github-text opacity-60 mt-0.5">•</span>
                  <span className="text-sm leading-relaxed">{action}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-github-bg-tertiary rounded-md border border-github-border">
        <p className="text-xs text-github-text text-center opacity-90">
          <strong>Tip:</strong> Review this plan weekly and track your progress. Re-analyze in 30 days to measure improvements.
        </p>
      </div>
    </div>
  )
}

