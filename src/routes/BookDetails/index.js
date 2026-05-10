import {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import Cookies from 'js-cookie'
import {BsFillStarFill} from 'react-icons/bs'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import LoaderView from '../../components/LoaderView'
import FailureView from '../../components/FailureView'
import TopRatedBookCard from '../../components/TopRatedBookCard'
import './index.css'

const apiStatus = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

const formatBookDetails = book => ({
  id: book.id,
  title: book.title,
  authorName: book.author_name,
  coverPic: book.cover_pic,
  rating: book.rating,
  readStatus: book.read_status,
  aboutAuthor: book.about_author,
  aboutBook: book.about_book,
  similarBooks: Array.isArray(book.similar_books)
    ? book.similar_books.map(eachBook => ({
        id: eachBook.id,
        title: eachBook.title,
        authorName: eachBook.author_name,
        coverPic: eachBook.cover_pic,
      }))
    : [],
})

const BookDetails = () => {
  const [status, setStatus] = useState(apiStatus.initial)
  const [bookDetails, setBookDetails] = useState(null)
  const {id} = useParams()

  const getBookDetails = async () => {
    setStatus(apiStatus.loading)
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(`https://apis.ccbp.in/book-hub/books/${id}`, options)
      const data = await response.json()

      if (response.ok) {
        setBookDetails(formatBookDetails(data.book_details))
        setStatus(apiStatus.success)
      } else {
        setStatus(apiStatus.failure)
      }
    } catch (error) {
      setStatus(apiStatus.failure)
    }
  }

  useEffect(() => {
    getBookDetails()
  }, [id])

  const PLACEHOLDER_COVER = '/images/book-cover-placeholder.svg'

const renderSuccessView = () => (
    <article className="book-details-card">
      <section className="book-details-hero">
        <img
          className="book-details-image"
          src={bookDetails.coverPic || PLACEHOLDER_COVER}
          alt={bookDetails.title}
          onError={event => {
            event.target.onerror = null
            event.target.src = PLACEHOLDER_COVER
          }}
        />
        <div className="book-details-summary">
          <h1 className="book-details-title">{bookDetails.title}</h1>
          <p className="book-details-author">{bookDetails.authorName}</p>
          <p className="book-details-rating">
            Avg Rating <BsFillStarFill className="details-star-icon" aria-hidden="true" /> {bookDetails.rating}
          </p>
          <p className="book-details-status">
            Status: <span>{bookDetails.readStatus}</span>
          </p>
        </div>
      </section>
      <hr className="details-divider" />
      <section className="details-copy-section">
        <h2>About Author</h2>
        <p>{bookDetails.aboutAuthor}</p>
      </section>
      <section className="details-copy-section">
        <h2>About Book</h2>
        <p>{bookDetails.aboutBook}</p>
      </section>
      {bookDetails.similarBooks.length > 0 && (
        <section className="similar-books-section">
          <h2>Similar Books</h2>
          <div className="similar-books-grid">
            {bookDetails.similarBooks.map(book => (
              <TopRatedBookCard key={book.id} book={book} />
            ))}
          </div>
        </section>
      )}
    </article>
  )

  const renderContent = () => {
    switch (status) {
      case apiStatus.loading:
        return <LoaderView />
      case apiStatus.success:
        return renderSuccessView()
      case apiStatus.failure:
        return <FailureView onRetry={getBookDetails} />
      default:
        return null
    }
  }

  return (
    <div className="app-page">
      <Header />
      <main className="page-main">
        <div className="content-shell">{renderContent()}</div>
      </main>
      <Footer />
    </div>
  )
}

export default BookDetails
