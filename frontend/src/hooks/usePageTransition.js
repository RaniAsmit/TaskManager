import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

export function usePageTransition() {
  const [isEntering, setIsEntering] = useState(true)
  const location = useLocation()

  useEffect(() => {
    setIsEntering(true)
  }, [location])

  return {
    isEntering,
    setIsEntering,
  }
}
