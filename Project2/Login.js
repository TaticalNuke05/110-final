const toggleLink = document.getElementById('toggle-link')
const formTitle = document.getElementById('form-title')
const signupExtra = document.getElementById('signup-extra')
const authForm = document.getElementById('auth-form')

let isLogin = true

toggleLink.addEventListener('click', () => {
  isLogin = !isLogin

  formTitle.textContent = isLogin ? 'Login' : 'Sign Up'
  toggleLink.textContent = isLogin
    ? "Don't have an account? Sign up"
    : "Already have an account? Login"

  signupExtra.classList.toggle('hidden')
})

authForm.addEventListener('submit', (e) => {
  e.preventDefault()

  const username = document.getElementById('username').value.trim()
  const password = document.getElementById('password').value.trim()

  if (isLogin) {
    const storedUser = JSON.parse(localStorage.getItem(username))

    if (storedUser && storedUser.password === password) {
      alert(`Welcome back, ${username}!`)
      window.location.href = 'rob.html'
    } else {
      alert('Invalid username or password.')
    }

  } else {
    const email = document.getElementById('email').value.trim()
    const existingUser = localStorage.getItem(username)

    if (existingUser) {
      alert('Username already exists. Please choose another.')
    } else {
      const newUser = { username, password, email }
      localStorage.setItem(username, JSON.stringify(newUser))

      alert(`Account created for ${username}. Please log in.`)

      isLogin = true
      formTitle.textContent = 'Login'
      toggleLink.textContent = "Don't have an account? Sign up"
      signupExtra.classList.add('hidden')
    }
  }

  authForm.reset()
})