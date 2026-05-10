import './index.css'

const FAILURE_IMAGE = '/images/failure-img.svg'

const FailureView = ({onRetry, message = 'Something went wrong. Please try again'}) => (
  <div className="failure-view">
    <img className="failure-image" src={FAILURE_IMAGE} alt="failure view" />
    <p className="failure-message">{message}</p>
    <button className="primary-button" type="button" onClick={onRetry}>
      Try Again
    </button>
  </div>
)

export default FailureView
