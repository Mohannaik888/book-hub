import {useEffect, useMemo, useState} from 'react'
import {useSearchParams} from 'react-router-dom'
import {FiSearch} from 'react-icons/fi'
import Cookies from 'js-cookie'
import Header from '../../components/Header'
import Footer from '../../components/Footer'
import LoaderView from '../../components/LoaderView'
import FailureView from '../../components/FailureView'
import BookCard from '../../components/BookCard'
import ShelfItem from '../../components/ShelfItem'
import './index.css'

const NO_BOOKS_IMAGE = '/images/no-books-img.svg'

const shelfOptions = [
  {id: 'ALL', label: 'All'},
  {id: 'READ', label: 'Read'},
  {id: 'CURRENTLY_READING', label: 'Currently Reading'},
  {id: 'WANT_TO_READ', label: 'Want to Read'},
]

const shelfHeadings = {
  ALL: 'All Books',
  READ: 'Read Books',
  CURRENTLY_READING: 'Currently Reading Books',
  WANT_TO_READ: 'Want to Read Books',
}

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
  rating: book.rating,
  readStatus: book.read_status,
})

const BookShelves = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const shelfParam = searchParams.get('shelf') || 'ALL'
  const searchParam = searchParams.get('search') || ''
  const activeShelf = shelfOptions.some(shelf => shelf.id === shelfParam) ? shelfParam : 'ALL'
  const [searchInput, setSearchInput] = useState(searchParam)
  const [status, setStatus] = useState(apiStatus.initial)
  const [books, setBooks] = useState([])

  const heading = useMemo(() => shelfHeadings[activeShelf] || 'All Books', [activeShelf])

  const updateQuery = (nextShelf, nextSearch) => {
    const params = {}
    if (nextShelf !== 'ALL') {
      params.shelf = nextShelf
    }
    if (nextSearch.trim() !== '') {
      params.search = nextSearch.trim()
    }
    setSearchParams(params)
  }

  const getBooks = async () => {
    setStatus(apiStatus.loading)
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books?shelf=${activeShelf}&search=${encodeURIComponent(
      searchParam,
    )}`
    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    try {
      const response = await fetch(url, options)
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
    setSearchInput(searchParam)
    getBooks()
  }, [activeShelf, searchParam])

  const onSelectShelf = shelfId => {
    updateQuery(shelfId, searchInput)
  }

  const onSearch = event => {
    event.preventDefault()
    updateQuery(activeShelf, searchInput)
  }

  const renderBooksContent = () => {
    if (status === apiStatus.loading) {
      return <LoaderView />
    }

    if (status === apiStatus.failure) {
      return <FailureView onRetry={getBooks} />
    }

    if (status === apiStatus.success && books.length === 0) {
      return (
        <div className="empty-books-view">
          <img className="no-books-image" src={NO_BOOKS_IMAGE} alt="no books" />
          <h3 className="empty-books-title">No Books Found</h3>
          <p className="muted-text">Try a different shelf or search term.</p>
        </div>
      )
    }

    if (status === apiStatus.success) {
      return (
        <ul className="books-grid">
          {books.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </ul>
      )
    }

    return null
  }

  return (
    <div className="app-page">
      <Header />
      <main className="page-main">
        <div className="content-shell shelves-layout">
          <aside className="shelves-sidebar">
            <h2 className="shelves-sidebar-title">Bookshelves</h2>
            <ul className="shelf-options-list">
              {shelfOptions.map(shelf => (
                <ShelfItem
                  key={shelf.id}
                  shelf={shelf}
                  isActive={activeShelf === shelf.id}
                  onSelect={onSelectShelf}
                />
              ))}
            </ul>
          </aside>
          <section className="shelves-content">
            <div className="shelves-toolbar">
              <h1 className="section-title">{heading}</h1>
              <form className="search-form" onSubmit={onSearch}>
                <input
                  className="search-input"
                  type="search"
                  value={searchInput}
                  onChange={event => setSearchInput(event.target.value)}
                  placeholder="Search"
                  aria-label="Search books"
                />
                <button className="search-button" type="submit" data-testid="searchButton" aria-label="Search">
                  <FiSearch aria-hidden="true" />
                </button>
              </form>
            </div>
            {renderBooksContent()}
          </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default BookShelves
