import React from 'react'

export function OtpInput({ otp, onChange, error }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
        Enter OTP
      </label>
      <input
        type="text"
        value={otp}
        onChange={(e) => onChange(e.target.value)}
        placeholder="6-digit OTP"
        maxLength="6"
        className="input-field"
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}
