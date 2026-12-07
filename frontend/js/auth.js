const statusMessage = document.getElementById('status-message')
const signinForm = document.getElementById('signin-form')

const notify = (message, isError = false) => {
  statusMessage.textContent = message
  statusMessage.classList.toggle('has-error', isError)
}

const handleSignin = async (event) => {
  event.preventDefault()

  const formData = new FormData(signinForm)
  const email = formData.get('email')
  const password = formData.get('password')

  try {
    const response = await fetch('/api/auth/signin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    })

    const body = await response.json()
    if (!response.ok) {
      notify(body.message || 'Authentication failed', true)
      return
    }

    notify('Signed in successfully. Redirecting…')
    window.location.href = '/dashboard.html'
  } catch (err) {
    notify('Unable to connect to the backend', true)
  }
}

signinForm.addEventListener('submit', handleSignin)
