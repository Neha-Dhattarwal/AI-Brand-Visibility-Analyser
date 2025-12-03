'use client'

export default function ErrorDisplay({ error, onRetry }) {
  return (
    <div className="mt-6 p-5 bg-red-900/20 border border-red-800/50 rounded-md flex items-start gap-3 animate-fadeIn relative z-10">
      <div className="flex-shrink-0 w-5 h-5 mt-0.5">
        <svg className="w-5 h-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-sm text-red-400 mb-1">Error Occurred</h3>
        <p className="text-sm text-red-300 mb-3">{error}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-3 py-1.5 bg-red-600 text-white rounded-md hover:bg-red-700 transition-all text-xs font-medium"
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  )
}

