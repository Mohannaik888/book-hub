import {Navigate, useLocation} from 'react-router-dom'
import Cookies from 'js-cookie'
import './index.css'

const ProtectedRoute = ({children}) => {
  const location = useLocation()
  const jwtToken = Cookies.get('jwt_token')

  if (jwtToken === undefined) {
    return <Navigate to="/login" state={{from: location}} replace />
  }

  return children
}

export default ProtectedRoute
