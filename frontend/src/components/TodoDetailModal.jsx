import React, { useState, useEffect } from 'react'
import { Modal } from './Modal'
import { DeleteConfirmModal } from './DeleteConfirmModal'

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  IN_PROGRESS: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  DONE: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
}

export function TodoDetailModal({ isOpen, onClose, todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [formData, setFormData] = useState({
    task_name: '',
    description: '',
    due_date: '',
    status: 'PENDING',
    priority: 'MEDIUM'
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Sync formData when todo prop changes
  useEffect(() => {
    if (todo) {
      setFormData({
        task_name: todo.task_name || '',
        description: todo.description || '',
        due_date: todo.due_date || '',
        status: todo.status || 'PENDING',
        priority: todo.priority || 'MEDIUM'
      })
      setIsEditing(false)
      setError('')
    }
  }, [todo, isOpen])

  const handleStatusChange = async (newStatus) => {
    try {
      setError('')
      setLoading(true)
      await onUpdate({ ...formData, status: newStatus })
      // Close modal to refresh data from parent
      onClose()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status')
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async () => {
    try {
      setLoading(true)
      setError('')
      await onUpdate(formData)
      setIsEditing(false)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose} title="Task Details" size="lg">
        <div className="space-y-5">
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900 dark:bg-opacity-30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-200 text-sm font-medium">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                <span>{error}</span>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
              Status
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['PENDING', 'IN_PROGRESS', 'DONE'].map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusChange(status)}
                  className={`py-2 px-3 rounded-lg font-medium text-sm transition ${
                    formData.status === status
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {isEditing ? (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Task Name
                </label>
                <input
                  type="text"
                  value={formData.task_name}
                  onChange={(e) => setFormData({ ...formData, task_name: e.target.value })}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="input-field resize-none"
                  rows="3"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Due Date
                  </label>
                  <input
                    type="date"
                    value={formData.due_date}
                    onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                    className="input-field"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Priority
                  </label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="input-field"
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                  </select>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="bg-gray-50 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Task Name
                </label>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{formData.task_name}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  Description
                </label>
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                  {formData.description || 'No description'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                    Due Date
                  </label>
                  <p className="text-gray-900 dark:text-white font-medium">
                    {formData.due_date ? new Date(formData.due_date).toLocaleDateString() : 'None'}
                  </p>
                </div>

                <div className="bg-gray-50 dark:bg-gray-900 dark:bg-opacity-50 rounded-lg p-3 border border-gray-200 dark:border-gray-700">
                  <label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                    Priority
                  </label>
                  <p className="text-gray-900 dark:text-white font-medium">{formData.priority}</p>
                </div>
              </div>
            </>
          )}

          <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
            {isEditing ? (
              <>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 py-2 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all disabled:opacity-50 shadow-lg hover:shadow-xl"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setFormData({
                      task_name: todo?.task_name || '',
                      description: todo?.description || '',
                      due_date: todo?.due_date || '',
                      status: todo?.status || 'PENDING',
                      priority: todo?.priority || 'MEDIUM'
                    })
                  }}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex-1 py-2 px-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg transition-all shadow-lg hover:shadow-xl"
                >
                  Edit
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="flex-1 py-2 px-4 bg-red-100 text-red-700 hover:bg-red-200 font-semibold rounded-lg transition-all dark:bg-red-900 dark:bg-opacity-40 dark:text-red-300 dark:hover:bg-red-800"
                >
                  Delete
                </button>
              </>
            )}
          </div>
        </div>
      </Modal>

      <DeleteConfirmModal
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={async () => {
          await onDelete()
          setShowDeleteConfirm(false)
          onClose()
        }}
      />
    </>
  )
}
