import {Link} from 'react-router-dom'
import './index.css'

const PLACEHOLDER_COVER = '/images/book-cover-placeholder.svg'

const TopRatedBookCard = ({book}) => (
  <div className="top-book-slide">
    <Link className="top-book-card" to={`/books/${book.id}`}>
      <img
        className="top-book-image"
        src={book.coverPic || PLACEHOLDER_COVER}
        alt={book.title}
        onError={event => {
          event.target.onerror = null
          event.target.src = PLACEHOLDER_COVER
        }}
      />
      <h3 className="top-book-title">{book.title}</h3>
      <p className="top-book-author">{book.authorName}</p>
    </Link>
  </div>
)

export default TopRatedBookCard
