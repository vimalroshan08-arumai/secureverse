const statusMessage = document.getElementById('status-message')
const signupForm = document.getElementById('signup-form')

const notify = (message, isError = false) => {
  statusMessage.textContent = message
  statusMessage.classList.toggle('has-error', isError)
}

const handleSignup = async (event) => {
  event.preventDefault()

  const formData = new FormData(signupForm)
  const email = formData.get('email')
  const password = formData.get('password')

  try {
    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    })
    const body = await response.json()
    if (!response.ok) {
      notify(body.message || 'Registration failed', true)
      return
    }
    notify('Account created. Redirecting to dashboard…')
    window.location.href = '/dashboard.html'
  } catch (err) {
    notify('Unable to connect to the backend', true)
  }
}

signupForm.addEventListener('submit', handleSignup)
