import {Link} from 'react-router-dom'
import {BsFillStarFill} from 'react-icons/bs'
import './index.css'

const PLACEHOLDER_COVER = '/images/book-cover-placeholder.svg'

const BookCard = ({book}) => {
  const {id, title, authorName, coverPic, rating, readStatus} = book

  return (
    <li className="book-card-item" data-testid="bookItem">
      <Link className="book-card-link" to={`/books/${id}`}>
        <img
          className="book-card-image"
          src={coverPic || PLACEHOLDER_COVER}
          alt={title}
          onError={event => {
            event.target.onerror = null
            event.target.src = PLACEHOLDER_COVER
          }}
        />
        <div className="book-card-content">
          <h3 className="book-card-title">{title}</h3>
          <p className="book-card-author">{authorName}</p>
          <p className="book-card-rating">
            Avg Rating <BsFillStarFill className="star-icon" aria-hidden="true" /> {rating}
          </p>
          <p className="book-card-status">
            Status: <span>{readStatus}</span>
          </p>
        </div>
      </Link>
    </li>
  )
}

export default BookCard
