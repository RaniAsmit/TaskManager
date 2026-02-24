export function generateCaptcha() {
  const a = Math.floor(Math.random() * 9) + 1
  const b = Math.floor(Math.random() * 9) + 1
  const useMultiply = Math.random() > 0.5
  const question = useMultiply ? `${a} × ${b}` : `${a} + ${b}`
  const answer = useMultiply ? a * b : a + b
  return { question, answer }
}
