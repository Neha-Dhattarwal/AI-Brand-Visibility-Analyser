export default function LoadingSpinner() {
  return (
    <div className="mt-8 bg-github-bg-secondary rounded-lg border border-github-border shadow-large p-12 relative z-10">
      <div className="flex flex-col items-center justify-center">
        <div className="relative mb-8">
          <div className="animate-spin rounded-full h-12 w-12 border-2 border-github-border border-t-github-accent"></div>
        </div>
        
        <div className="text-center mb-6">
          <p className="text-github-text text-lg font-semibold mb-2">
            Analyzing Brand Visibility
          </p>
          <p className="text-github-text-secondary text-sm">
            Scanning across AI platforms
          </p>
        </div>
        
        {/* Platform indicators */}
        <div className="flex gap-4">
          {['ChatGPT', 'Gemini', 'Perplexity', 'Copilot'].map((platform, index) => (
            <div key={platform} className="flex flex-col items-center gap-1.5">
              <div className="w-2 h-2 bg-github-accent rounded-full animate-pulse" style={{ animationDelay: `${index * 0.15}s` }}></div>
              <span className="text-xs font-medium text-github-text-secondary">{platform}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

