import React from 'react'

export function CaptchaBox({ question, answer, onChange, error }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
        <span className="flex items-center gap-2">
          <span className="flex-shrink-0 w-5 h-5 flex items-center justify-center bg-indigo-600 text-white text-xs rounded-full font-bold">✓</span>
          Verification: What is {question}?
        </span>
      </label>
      <input
        type="number"
        value={answer}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Your answer"
        className="input-field"
      />
      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 font-medium flex items-center gap-2">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L9 16.586 4.313 11.899a1 1 0 00-1.414 1.414l5.5 5.5a1 1 0 001.414 0l8.586-8.586z" clipRule="evenodd" />
          </svg>
          {error}
        </p>
      )}
    </div>
  )
}
