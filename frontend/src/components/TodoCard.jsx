import React from 'react'
import { Modal } from './Modal'

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
  IN_PROGRESS: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
  DONE: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
}

const priorityColors = {
  LOW: 'text-gray-600 dark:text-gray-400',
  MEDIUM: 'text-yellow-600 dark:text-yellow-400',
  HIGH: 'text-red-600 dark:text-red-400'
}

export function TodoCard({ todo, onClick }) {
  return (
    <button
      onClick={onClick}
      className="card text-left hover:shadow-xl hover:scale-105 transition-all duration-200 cursor-pointer border border-gray-100 dark:border-gray-700 group overflow-hidden relative"
    >
      {/* Background gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 to-transparent dark:from-indigo-900 dark:from-opacity-20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      <div className="relative space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
              {todo.task_name}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mt-1">
              {todo.description || 'No description'}
            </p>
          </div>
          <span className={`text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap ${statusColors[todo.status]}`}>
            {todo.status}
          </span>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold ${priorityColors[todo.priority]}`}>
              ●
            </span>
            <span className={`text-xs font-medium ${priorityColors[todo.priority]}`}>
              {todo.priority}
            </span>
          </div>
          {todo.due_date && (
            <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">
              {new Date(todo.due_date).toLocaleDateString()}
            </span>
          )}
        </div>
      </div>
    </button>
  )
}
