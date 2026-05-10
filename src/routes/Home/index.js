import {useEffect, useState} from 'react'
import {useNavigate} from 'react-router-dom'
import Cookies from 'js-cookie'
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

const formatBook = book => ({
  id: book.id,
  title: book.title,
  authorName: book.author_name,
  coverPic: book.cover_pic,
})

const Home = () => {
  const [status, setStatus] = useState(apiStatus.initial)
  const [books, setBooks] = useState([])
  const navigate = useNavigate()

  const getTopRatedBooks = async () => {
    setStatus(apiStatus.loading)
    const jwtToken = Cookies.get('jwt_token')
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch('https://apis.ccbp.in/book-hub/top-rated-books', options)
      const data = await response.json()

      if (response.ok) {
        setBooks(data.books.map(formatBook))
        setStatus(apiStatus.success)
      } else {
        setStatus(apiStatus.failure)
      }
    } catch (error) {
      setStatus(apiStatus.failure)
    }
  }

  useEffect(() => {
    getTopRatedBooks()
  }, [])

  const renderTopRatedContent = () => {
    switch (status) {
      case apiStatus.loading:
        return <LoaderView />
      case apiStatus.success:
        if (books.length === 0) {
          return (
            <div className="empty-books-view">
              <h3 className="empty-books-title">No Top Rated Books Available</h3>
              <p className="muted-text">Please try again later.</p>
            </div>
          )
        }
        return (
          <div className="top-rated-list">
            {books.map(book => (
              <TopRatedBookCard key={book.id} book={book} />
            ))}
          </div>
        )
      case apiStatus.failure:
        return <FailureView onRetry={getTopRatedBooks} />
      default:
        return null
    }
  }

  return (
    <div className="app-page">
      <Header />
      <main className="page-main">
        <div className="content-shell">
          <section className="home-intro">
            <div>
              <h1 className="home-title">Find Your Next Favorite Book?</h1>
              <p className="home-description">
                You are in the right place. Tell us what titles or genres you have enjoyed
                before, and we will give you surprisingly insightful recommendations.
              </p>
            </div>
            <button className="primary-button find-books-desktop" type="button" onClick={() => navigate('/shelf')}>
              Find Books
            </button>
          </section>
          <section className="top-rated-section">
            <div className="top-rated-header">
              <h2 className="section-title">Top Rated Books</h2>
              <button className="primary-button find-books-mobile" type="button" onClick={() => navigate('/shelf')}>
                Find Books
              </button>
            </div>
            <div className="slider-card">{renderTopRatedContent()}</div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Home
