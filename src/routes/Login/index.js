import {useState} from 'react'
import {Navigate, useNavigate, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const LOGO_URL = '/images/book-hub-logo.svg'
const LOGIN_IMAGE_URL = '/images/login-hero.svg'

const Login = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken !== undefined) {
    return <Navigate to="/" replace />
  }

  const onSubmit = async event => {
    event.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')

    const options = {
      method: 'POST',
      body: JSON.stringify({username, password}),
    }

    try {
      const response = await fetch('https://apis.ccbp.in/login', options)
      const data = await response.json()

      if (response.ok) {
        Cookies.set('jwt_token', data.jwt_token, {expires: 30, path: '/'})
        const redirectPath = location.state?.from?.pathname || '/'
        navigate(redirectPath, {replace: true})
      } else {
        setErrorMessage(data.error_msg || 'Invalid login credentials')
      }
    } catch (error) {
      setErrorMessage('Unable to login. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-visual-panel">
        <img className="login-website-logo" src={LOGO_URL} alt="login website logo" />
        <img className="login-hero-image" src={LOGIN_IMAGE_URL} alt="website login" />
      </section>
      <section className="login-form-panel">
        <form className="login-form" onSubmit={onSubmit}>
          <img className="login-form-logo" src={LOGO_URL} alt="login website logo" />
          <label className="input-label" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            className="login-input"
            type="text"
            value={username}
            onChange={event => setUsername(event.target.value)}
            placeholder="Enter username"
            autoComplete="username"
          />
          <label className="input-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="login-input"
            type="password"
            value={password}
            onChange={event => setPassword(event.target.value)}
            placeholder="Enter password"
            autoComplete="current-password"
          />
          {errorMessage !== '' && <p className="login-error">*{errorMessage}</p>}
          <button className="login-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </section>
    </main>
  )
}

export default Login
