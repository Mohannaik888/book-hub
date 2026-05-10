import {ThreeDots} from 'react-loader-spinner'
import './index.css'

const LoaderView = () => (
  <div className="loader-view" data-testid="loader">
    <ThreeDots color="#0284c7" height={56} width={56} ariaLabel="loading" />
  </div>
)

export default LoaderView
