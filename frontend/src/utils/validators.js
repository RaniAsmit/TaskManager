export function validateEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePassword(password) {
  return password.length >= 6
}

export function validateName(name) {
  return name.trim().length >= 2
}

export function validateCaptcha(answer, correctAnswer) {
  return parseInt(answer) === correctAnswer
}

export function validatePasswords(password, confirmPassword) {
  return password === confirmPassword && validatePassword(password)
}
