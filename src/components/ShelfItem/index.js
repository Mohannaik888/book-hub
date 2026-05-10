import './index.css'

const ShelfItem = ({shelf, isActive, onSelect}) => (
  <li className="shelf-list-item">
    <button
      className={isActive ? 'shelf-button active-shelf-button' : 'shelf-button'}
      type="button"
      onClick={() => onSelect(shelf.id)}
    >
      {shelf.label}
    </button>
  </li>
)

export default ShelfItem
