import React, { useState } from 'react'
import { Modal } from './Modal'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../api/auth'
import { OtpInput } from './OtpInput'

export function ProfileModal({ isOpen, onClose, logout }) {
  const { auth, updateUserInfo } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [editName, setEditName] = useState(auth?.name || '')
  const [newRole, setNewRole] = useState(auth?.role || 'USER')
  const [showOtpFlow, setShowOtpFlow] = useState(false)
  const [otp, setOtp] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSaveName = async () => {
    try {
      setLoading(true)
      setError('')
      await authAPI.updateUser(auth.userid, editName)
      updateUserInfo({ name: editName })
      setIsEditing(false)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update name')
    } finally {
      setLoading(false)
    }
  }

  const handleRoleChange = async () => {
    try {
      setLoading(true)
      setError('')
      await authAPI.updateRole(auth.userid, newRole)
      updateUserInfo({ role: newRole })
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update role')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPassword = async () => {
    try {
      setLoading(true)
      setError('')
      await authAPI.forgotPassword(auth.email)
      // OTP will be printed in terminal
      alert('OTP has been generated. Check your terminal/console.')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate OTP')
    } finally {
      setLoading(false)
    }
  }

  const handleResetPassword = async () => {
    try {
      setLoading(true)
      setError('')
      await authAPI.resetPassword({
        email: auth.email,
        otp,
        newPassword
      })
      alert('Password reset successful!')
      setShowOtpFlow(false)
      setOtp('')
      setNewPassword('')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to reset password')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Profile" size="md">
      <div className="space-y-4">
        {error && (
          <div className="p-3 bg-red-50 dark:bg-red-900 border border-red-200 dark:border-red-700 rounded-lg text-red-700 dark:text-red-200 text-sm">
            {error}
          </div>
        )}

        {!showOtpFlow ? (
          <>
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Name
              </label>
              {isEditing ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="input-field flex-1"
                  />
                  <button
                    onClick={handleSaveName}
                    disabled={loading}
                    className="btn-primary disabled:opacity-50"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setIsEditing(false)
                      setEditName(auth?.name || '')
                    }}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900 dark:from-opacity-20 dark:to-purple-900 dark:to-opacity-20 rounded-lg border border-indigo-100 dark:border-indigo-800">
                  <span className="font-medium text-gray-800 dark:text-gray-200">{auth?.name}</span>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition"
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Email
              </label>
              <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-gray-200 font-medium">
                {auth?.email}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Role
              </label>
              <select
                value={newRole}
                onChange={(e) => {
                  setNewRole(e.target.value)
                  handleRoleChange()
                }}
                className="input-field"
              >
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
              </select>
            </div>

            <button
              onClick={() => {
                handleForgotPassword()
                setShowOtpFlow(true)
              }}
              className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition font-medium dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
            >
              Reset Password
            </button>

            <button
              onClick={() => {
                logout()
                onClose()
              }}
              className="w-full px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-medium dark:bg-red-900 dark:bg-opacity-40 dark:text-red-300 dark:hover:bg-red-800"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              An OTP has been sent. Enter it below along with your new password.
            </p>

            <OtpInput otp={otp} onChange={setOtp} error="" />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="input-field"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleResetPassword}
                disabled={loading || !otp || !newPassword}
                className="flex-1 btn-primary disabled:opacity-50"
              >
                Confirm Reset
              </button>
              <button
                onClick={() => setShowOtpFlow(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}
