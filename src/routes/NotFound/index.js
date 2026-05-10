import {useNavigate} from 'react-router-dom'
import './index.css'

const NOT_FOUND_IMAGE = '/images/not-found-img.svg'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <main className="not-found-page">
      <img className="not-found-image" src={NOT_FOUND_IMAGE} alt="not found" />
      <h1 className="not-found-title">Page Not Found</h1>
      <p className="not-found-text">We could not find the page you are looking for.</p>
      <button className="primary-button" type="button" onClick={() => navigate('/')}>
        Go Back to Home
      </button>
    </main>
  )
}

export default NotFound
